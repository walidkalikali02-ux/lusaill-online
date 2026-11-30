import {leadSchema} from "@/lib/store-validation";
import {leadSummary,redactSensitive,type FieldCopy} from "@/lib/store-model";
import {intakeKey,readJsonBody,sameOrigin,sourceHash,verifyTurnstile} from "@/lib/store-server";
import {supabaseRequest} from "@/lib/order-storage";
import {getStoreCopy} from "@/lib/store-copy";
import {storeMarkets} from "@/config/store-markets";
const copy=getStoreCopy();

export const maxDuration=20;
const fail=(status:number,error:string,field?:string)=>Response.json({error,field},{status,headers:{"Cache-Control":"no-store"}});
export async function POST(request:Request){
 if(!sameOrigin(request))return fail(403,"تعذّر التحقق من مصدر الطلب.");
 let raw:unknown;try{raw=await readJsonBody(request,65536);}catch{return fail(422,"بيانات الطلب غير صالحة أو تتجاوز الحد المسموح.");}
 const parsed=leadSchema.safeParse(raw);
 if(!parsed.success)return fail(422,"تحقق من بيانات الطلب ورقم الواتساب قبل الإرسال.",parsed.error.issues[0]?.path.join("."));
 const value=parsed.data;
 if(!process.env.LUSAIL_ORDER_INTAKE_KEY||!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.TURNSTILE_SECRET_KEY)return fail(503,copy.chat.genericError);
 try{
  if(!await verifyTurnstile(value.turnstileToken,request,value.id))return fail(422,copy.chat.captchaError,"turnstileToken");
  const market=storeMarkets[value.market];
  const lead={id:value.id,market:market.id,currency_code:market.currency.code,...value.answers,contact_name:value.contact.name,whatsapp:value.contact.whatsapp,
   summary:`السوق: ${market.name}\nالعملة: ${market.currency.label} (${market.currency.code})\n${leadSummary(value.answers,getStoreCopy(market.id).chat.fields as FieldCopy[])}`,transcript:value.transcript.map(turn=>({...turn,text:redactSensitive(turn.text).text})),
   utm_source:value.utm?.source??null,utm_medium:value.utm?.medium??null,utm_campaign:value.utm?.campaign??null,
   referrer:value.utm?.referrer?new URL(value.utm.referrer).origin:null};
  const result=await supabaseRequest("/rest/v1/rpc/submit_store_lead",{method:"POST",body:JSON.stringify({intake_key:intakeKey(),lead_record:lead,client_hash:sourceHash(request)})});
  if(result.status===429)return fail(429,"وصلت إلى الحد المؤقت للطلبات. حاول لاحقًا.");
  if(result.status===409)return fail(409,"يوجد طلب مختلف بهذا المعرّف. ابدأ طلبًا جديدًا.");
  if(!result.ok)return fail(503,copy.chat.genericError);
  const id=await result.json();if(typeof id!=="string")return fail(503,copy.chat.genericError);
  return Response.json({id},{status:201,headers:{"Cache-Control":"no-store"}});
 }catch{return fail(503,copy.chat.genericError);}
}
