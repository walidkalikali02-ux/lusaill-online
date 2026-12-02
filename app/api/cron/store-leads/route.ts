import {timingSafeEqual} from "node:crypto";
import {intakeKey} from "@/lib/store-server";
import {supabaseRequest} from "@/lib/order-storage";
export async function GET(request:Request){
 const key=process.env.CRON_SECRET;const authorization=request.headers.get("authorization")??"";
 if(!key||Buffer.byteLength(authorization)!==Buffer.byteLength(`Bearer ${key}`)||!timingSafeEqual(Buffer.from(authorization),Buffer.from(`Bearer ${key}`)))return new Response(null,{status:401});
 try{const response=await supabaseRequest("/rest/v1/rpc/purge_expired_store_leads",{method:"POST",body:JSON.stringify({intake_key:intakeKey()})});if(!response.ok)return Response.json({ok:false},{status:503});return Response.json({ok:true,deleted:await response.json()});}catch{return Response.json({ok:false},{status:503});}
}
