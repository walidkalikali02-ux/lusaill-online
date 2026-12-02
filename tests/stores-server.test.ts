import {test,beforeEach,afterEach,mock} from "node:test";
import assert from "node:assert/strict";
import {NextRequest} from "next/server";
import {POST as submitLead} from "../app/api/leads/route";
import {POST as chat} from "../app/api/chat/route";
import {GET as listLeads,PATCH as updateLead,POST as login} from "../app/api/admin/service-orders/route";
import {isOrderAdmin} from "../lib/order-storage";

// HTTP boundary fixtures, not a hosted Supabase/Turnstile end-to-end test.
const names=["NEXT_PUBLIC_SUPABASE_URL","NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY","LUSAIL_ORDER_INTAKE_KEY","TURNSTILE_SECRET_KEY","LUSAIL_OPENROUTER_API_KEY"] as const;
const original=Object.fromEntries(names.map(key=>[key,process.env[key]]));
beforeEach(()=>{process.env.NEXT_PUBLIC_SUPABASE_URL="https://supabase.test";process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="fixture-public";process.env.LUSAIL_ORDER_INTAKE_KEY="1".repeat(64);process.env.TURNSTILE_SECRET_KEY="fixture-secret";});
afterEach(()=>{mock.restoreAll();for(const key of names){if(original[key]===undefined)delete process.env[key];else process.env[key]=original[key];}});
const json=(value:unknown,status=200,headers:HeadersInit={})=>Response.json(value,{status,headers});
function request(path:string,body?:unknown,session=false,method=body?"POST":"GET"){
 return new NextRequest(`https://www.lusaill.online${path}`,{method,headers:{host:"www.lusaill.online",origin:"https://www.lusaill.online",...(body?{"Content-Type":"application/json"}:{}),...(session?{cookie:"lusail-orders-session=fixture-session"}:{})},...(body?{body:JSON.stringify(body)}:{})});
}
function lead(){return {id:crypto.randomUUID(),market:"qa",answers:{project_type:"restaurant",current_channel:"instagram",product_count:"lt_50",payment_methods:["cards"],delivery_method:"delivery_company",branding_status:"ready",package:"launch",launch_timeline:"2_weeks"},contact:{name:"اختبار عدم التواصل",whatsapp:"+12025550123"},summary:"ملخص العميل غير موثوق",transcript:[{role:"user",text:"password: private-value"}],turnstileToken:"fixture-token",consent:true,website:""};}

test("authorization distinguishes expired sessions, non-admins and backend outages",async()=>{
 const transport=mock.method(globalThis,"fetch",async()=>json({},503));
 await assert.rejects(()=>isOrderAdmin("fixture"),/unavailable/);
 transport.mock.mockImplementation(async()=>json({},401));assert.equal(await isOrderAdmin("fixture"),false);
 transport.mock.mockImplementation(async()=>json([]));assert.equal(await isOrderAdmin("fixture"),false);
 transport.mock.mockImplementation(async()=>json([{user_id:"fixture-admin"}]));assert.equal(await isOrderAdmin("fixture"),true);
});
test("lead submission verifies Turnstile, derives Qatar currency and trusts only the matching database receipt",async()=>{
 const payload=lead();let databaseCalls=0;
 mock.method(globalThis,"fetch",async(input:Parameters<typeof fetch>[0],init?:RequestInit)=>{
  const url=String(input);
  if(url.includes("challenges.cloudflare.com"))return json({success:true,action:"store-lead",hostname:"www.lusaill.online"});
  assert.equal(new URL(url).pathname,"/rest/v1/rpc/submit_store_lead");databaseCalls++;
  const sent=JSON.parse(String(init?.body));assert.equal(sent.lead_record.market,"qa");assert.equal(sent.lead_record.currency_code,"QAR");
  assert.match(sent.lead_record.summary,/السوق: قطر/);assert.doesNotMatch(sent.lead_record.summary,/غير موثوق/);
  assert.doesNotMatch(JSON.stringify(sent.lead_record.transcript),/private-value/);
  assert.equal(new Headers(init?.headers).get("apikey"),"fixture-public");
  return json(payload.id);
 });
 const response=await submitLead(request("/api/leads",payload));assert.equal(response.status,201);assert.deepEqual(await response.json(),{id:payload.id});assert.equal(databaseCalls,1);
});
test("a rejected challenge cannot reach storage and an unrelated receipt cannot show success",async()=>{
 const payload=lead();const transport=mock.method(globalThis,"fetch",async()=>json({success:false}));
 assert.equal((await submitLead(request("/api/leads",payload))).status,422);assert.equal(transport.mock.callCount(),1);
 transport.mock.mockImplementation(async input=>String(input).includes("challenges.cloudflare.com")?json({success:true,action:"store-lead",hostname:"www.lusaill.online"}):json(crypto.randomUUID()));
 assert.equal((await submitLead(request("/api/leads",payload))).status,503);
});
test("admin lists use market/status/package filters and an administrator token",async()=>{
 mock.method(globalThis,"fetch",async(input:Parameters<typeof fetch>[0],init?:RequestInit)=>{
  const url=new URL(String(input));assert.equal(new Headers(init?.headers).get("Authorization"),"Bearer fixture-session");
  if(url.pathname.endsWith("cms_admins"))return json([{user_id:"fixture-admin"}]);
  assert.equal(url.pathname,"/rest/v1/leads");assert.equal(url.searchParams.get("market"),"eq.qa");assert.equal(url.searchParams.get("status"),"eq.new");assert.equal(url.searchParams.get("package"),"eq.launch");
  assert.match(url.searchParams.get("select")??"",/market,currency_code/);return json([{id:"fixture-order",market:"qa",currency_code:"QAR"}],200,{"content-range":"0-0/1"});
 });
 const response=await listLeads(request("/api/admin/service-orders?kind=stores&market=qa&status=new&package=launch",undefined,true));assert.equal(response.status,200);
 const data=await response.json();assert.equal(data.total,1);assert.equal(data.leads[0].market,"qa");
});
test("admin outage returns 503 and non-admin access cannot query private requests",async()=>{
 const transport=mock.method(globalThis,"fetch",async()=>json({},503));
 assert.equal((await listLeads(request("/api/admin/service-orders?kind=stores",undefined,true))).status,503);
 transport.mock.resetCalls();transport.mock.mockImplementation(async()=>json([]));
 assert.equal((await listLeads(request("/api/admin/service-orders?kind=stores",undefined,true))).status,401);assert.equal(transport.mock.callCount(),1);
});
test("follow-up updates use the saved version and only change status/notes; stale updates return 409",async()=>{
 const payload={kind:"stores",id:crypto.randomUUID(),updated_at:"2026-11-30T12:00:00.000Z",status:"contacted",notes:"متابعة اختبار"};let stale=false;
 mock.method(globalThis,"fetch",async(input:Parameters<typeof fetch>[0],init?:RequestInit)=>{
  const url=new URL(String(input));if(url.pathname.endsWith("cms_admins"))return json([{user_id:"fixture-admin"}]);
  assert.equal(init?.method,"PATCH");assert.equal(url.searchParams.get("updated_at"),"eq."+payload.updated_at);
  assert.deepEqual(JSON.parse(String(init?.body)),{status:payload.status,notes:payload.notes});
  return json(stale?[]:[{id:payload.id,status:payload.status,notes:payload.notes,updated_at:"2026-11-30T12:01:00Z"}]);
 });
 const response=await updateLead(request("/api/admin/service-orders",payload,true,"PATCH"));assert.equal(response.status,200);assert.equal((await response.json()).status,"contacted");
 stale=true;assert.equal((await updateLead(request("/api/admin/service-orders",payload,true,"PATCH"))).status,409);
});
test("admin sign-in keeps the token in the scoped HttpOnly cookie",async()=>{
 mock.method(globalThis,"fetch",async(input:Parameters<typeof fetch>[0])=>String(input).includes("/auth/v1/token")?json({access_token:"fixture-session",expires_in:7200}):json([{user_id:"fixture-admin"}]));
 const response=await login(request("/api/admin/service-orders",{email:"admin@example.test",password:"fixture-password"}));
 assert.equal(response.status,200);assert.deepEqual(await response.json(),{ok:true});
 const cookie=response.headers.get("set-cookie")??"";assert.match(cookie,/HttpOnly/i);assert.match(cookie,/SameSite=strict/i);assert.match(cookie,/Path=\/api\/admin\/service-orders/);assert.match(cookie,/Max-Age=3600/);
});
test("quota latency is included in the chat deadline and model timeout preserves explicit answers",async()=>{
 process.env.LUSAIL_OPENROUTER_API_KEY="fixture-model";
 let clock=Date.now();mock.method(Date,"now",()=>clock);
 let modelAborted=false;
 mock.method(globalThis,"fetch",async(input:Parameters<typeof fetch>[0],init?:RequestInit)=>{
  if(String(input).includes("consume_store_chat_quota")){clock+=6000;return json(true);}
  assert.match(String(input),/openrouter\.ai/);
  return new Promise<Response>((_resolve,reject)=>init?.signal?.addEventListener("abort",()=>{modelAborted=true;reject(new DOMException("Aborted","AbortError"));},{once:true}));
 });
 const start=performance.now();const response=await chat(request("/api/chat",{message:"عندي مطعم",answers:{}}));
 const events=await response.text();assert.equal(modelAborted,true);assert.match(events,/"project_type":"restaurant"/);assert.match(events,/"next_field":"current_channel"/);
 assert.ok(performance.now()-start<2000,"Model must use only the remaining half-second budget, not another 7.5 seconds");
});
