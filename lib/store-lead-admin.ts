import "server-only";
import {NextResponse,type NextRequest} from "next/server";
import {z} from "zod";
import {isOrderAdmin,supabaseRequest} from "./order-storage";
import {isStoreMarketId} from "@/config/store-markets";
import {storeStatuses} from "./store-model";
const fail=(status:number,error:string)=>NextResponse.json({error},{status,headers:{"Cache-Control":"no-store"}});
export async function listStoreLeads(request:NextRequest,token:string){
 try{
  if(!await isOrderAdmin(token))return fail(401,"سجّل الدخول بحساب الإدارة.");
  const f=request.nextUrl.searchParams;const page=Number(f.get("page")??0);const status=f.get("status")??"";const pack=f.get("package")??"";const market=f.get("market")??"";
  if((market&&!isStoreMarketId(market))||!Number.isSafeInteger(page)||page<0||page>10000||(status&&!Object.hasOwn(storeStatuses,status))||(pack&&!["launch","identity","custom","help"].includes(pack)))return fail(400,"خيارات البحث غير صالحة.");
  const params=new URLSearchParams({select:"id,created_at,updated_at,market,currency_code,project_type,package,contact_name,whatsapp,summary,status,notes,utm_source",order:"created_at.desc,id.desc",limit:"26",offset:String(page*25)});
  if(market)params.set("market","eq."+market);
  if(status)params.set("status","eq."+status);if(pack)params.set("package","eq."+pack);
  const detail=f.get("id");if(detail){if(!z.uuid().safeParse(detail).success)return fail(400,"معرّف الطلب غير صالح.");params.set("id","eq."+detail);params.set("select","*");}
  const response=await supabaseRequest(`/rest/v1/leads?${params}`,{headers:{Prefer:"count=exact"}},token);
  if(!response.ok)return fail(503,"تعذّر الوصول إلى طلبات المتاجر الآن.");
  const rows=await response.json();return NextResponse.json({leads:rows.slice(0,25),hasNext:rows.length>25,total:Number(response.headers.get("content-range")?.split("/")[1])||0},{headers:{"Cache-Control":"no-store"}});
 }catch{return fail(503,"تعذّر الوصول إلى طلبات المتاجر الآن.");}
}
const updateSchema=z.object({kind:z.literal("stores"),id:z.uuid(),status:z.enum(["new","contacted","quoted","won","lost"]),notes:z.string().max(5000),updated_at:z.iso.datetime({offset:true})}).strict();
export async function updateStoreLead(payload:unknown,token:string){
 const parsed=updateSchema.safeParse(payload);if(!parsed.success)return fail(422,"بيانات التحديث غير صالحة.");
 try{
  if(!await isOrderAdmin(token))return fail(401,"سجّل الدخول بحساب الإدارة.");
  const {id,status,notes,updated_at}=parsed.data;
  const params=new URLSearchParams({id:"eq."+id,updated_at:"eq."+updated_at,select:"id,status,notes,updated_at"});
  const response=await supabaseRequest(`/rest/v1/leads?${params}`,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({status,notes})},token);
  if(!response.ok)return fail(503,"تعذّر حفظ التحديث.");
  const rows=await response.json();if(!rows.length)return fail(409,"تغير الطلب منذ فتحه. حدّث القائمة ثم أعد المحاولة.");
  return NextResponse.json(rows[0],{headers:{"Cache-Control":"no-store"}});
 }catch{return fail(503,"تعذّر حفظ التحديث.");}
}
