import "server-only";
import {createHmac} from "node:crypto";
import {supabaseRequest} from "./order-storage";

export {sameOrigin} from "./request-origin";
export function clientIp(request:Request){
 return request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ?? (process.env.STORE_TRUSTED_PROXY==="cloudflare"?request.headers.get("cf-connecting-ip"):null) ?? "unknown";
}
export function intakeKey(){const key=process.env.LUSAIL_ORDER_INTAKE_KEY;if(!key)throw new Error("intake unavailable");return key;}
export function sourceHash(request:Request){return createHmac("sha256",intakeKey()).update(clientIp(request)).digest("hex");}
const localQuota=new Map<string,{count:number;expires:number}>();
export async function allowStoreChat(request:Request){
 const now=Date.now();for(const [key,value] of localQuota)if(value.expires<=now)localQuota.delete(key);
 const key=clientIp(request);if(!localQuota.has(key)&&localQuota.size>=1000)return {allowed:false,canUseModel:false};
 const entry=localQuota.get(key)??{count:0,expires:now+600000};if(entry.count>=30)return {allowed:false,canUseModel:false};entry.count++;localQuota.set(key,entry);
 if(process.env.LUSAIL_ORDER_INTAKE_KEY&&process.env.NEXT_PUBLIC_SUPABASE_URL){
  try{const response=await supabaseRequest("/rest/v1/rpc/consume_store_chat_quota",{method:"POST",signal:AbortSignal.timeout(2000),body:JSON.stringify({intake_key:intakeKey(),client_hash:sourceHash(request)})});
   if(response.ok){const allowed=(await response.json())===true;return {allowed,canUseModel:allowed};}
  }catch{/* The local limiter still applies; a storage outage never consumes model tokens. */}
  return {allowed:true,canUseModel:false};
 }
 return {allowed:true,canUseModel:process.env.NODE_ENV!=="production"};
}
export async function verifyTurnstile(token:string,request:Request,id:string){
 const secret=process.env.TURNSTILE_SECRET_KEY;if(!secret)return false;
 const result=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret,response:token,idempotency_key:id,...(clientIp(request)!=="unknown"?{remoteip:clientIp(request)}:{})}),signal:AbortSignal.timeout(5000),cache:"no-store"});
 if(!result.ok)return false;const data=await result.json();
 const host=new URL(request.url).hostname;
 const allowed=new Set([host,"www.lusaill.online","lusaill.online"]);
 const isLocal=process.env.NODE_ENV!=="production"&&["127.0.0.1","localhost"].includes(host);
 return data.success===true&&(isLocal||(data.action==="store-lead"&&allowed.has(data.hostname)));
}
export async function readJsonBody(request:Request,max:number):Promise<unknown>{
 if(!request.headers.get("content-type")?.startsWith("application/json")||Number(request.headers.get("content-length"))>max)throw new Error("body");
 const reader=request.body?.getReader();if(!reader)throw new Error("body");let size=0;const chunks:Uint8Array[]=[];
 while(true){const part=await reader.read();if(part.done)break;size+=part.value.length;if(size>max){await reader.cancel();throw new Error("body");}chunks.push(part.value);}
 return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
