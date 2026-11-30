"use client";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {storeStatuses,type StoreMessage,type StoreStatus} from "@/lib/store-model";
import {storeMarkets,type StoreMarketId} from "@/config/store-markets";
import {pricing} from "@/config/pricing";
import s from "../../services/orders.module.css";
import local from "./leads.module.css";
type Lead={market:StoreMarketId;currency_code:string;id:string;created_at:string;updated_at:string;project_type:string;package:string;contact_name:string;whatsapp:string;summary:string;status:StoreStatus;notes:string;transcript?:StoreMessage[];utm_source:string|null};
type Filters={status:string;package:string;market:string};
const endpoint="/api/admin/service-orders";
const dates=new Intl.DateTimeFormat("ar-QA",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Qatar"});
function packageName(value:string){return pricing.packages[value as keyof typeof pricing.packages]?.name??"مساعدة في الاختيار";}
export function LeadsPanel(){
 const [leads,setLeads]=useState<Lead[]|null>(null);const [loading,setLoading]=useState(true);const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [notice,setNotice]=useState("");const [total,setTotal]=useState(0);const [page,setPage]=useState(0);const [hasNext,setHasNext]=useState(false);const [filters,setFilters]=useState<Filters>({status:"",package:"",market:""});const active=useRef({page,filters,busy});
 useEffect(()=>{active.current={page,filters,busy};},[page,filters,busy]);
 async function load(index=0,values=filters,signal?:AbortSignal){
  try{const response=await fetch(`${endpoint}?${new URLSearchParams({kind:"stores",page:String(index),...values})}`,{cache:"no-store",signal});if(response.status===401){setLeads(null);return;}const data=await response.json();if(!response.ok)throw new Error(data.error);setLeads(data.leads);setHasNext(data.hasNext);setTotal(data.total);setPage(index);setFilters(values);}
  catch(err){if(!signal?.aborted)setError(err instanceof Error?err.message:"تعذّر تحميل الطلبات.");}finally{if(!signal?.aborted)setLoading(false);}
 }
 useEffect(()=>{const controller=new AbortController();void Promise.resolve().then(()=>load(0,{status:"",package:"",market:""},controller.signal));const timer=setInterval(()=>{if(document.visibilityState==="visible"&&!active.current.busy)void load(active.current.page,active.current.filters);},30000);return()=>{controller.abort();clearInterval(timer);};
 // Filters are read through active so background refresh uses the current page.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);
 async function login(event:FormEvent<HTMLFormElement>){event.preventDefault();const form=new FormData(event.currentTarget);setBusy(true);setError("");try{const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:form.get("email"),password:form.get("password")})});if(!response.ok)throw new Error((await response.json()).error);await load(0,{status:"",package:"",market:""});}catch(err){setError(err instanceof Error?err.message:"تعذّر الدخول.");}finally{setBusy(false);}}
 async function logout(){setBusy(true);try{const response=await fetch(endpoint,{method:"DELETE"});if(response.ok)setLeads(null);else setError("تعذّر تسجيل الخروج.");}finally{setBusy(false);}}
 async function save(lead:Lead,status:StoreStatus,notes:string){setBusy(true);setError("");setNotice("");try{const response=await fetch(endpoint,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"stores",id:lead.id,status,notes,updated_at:lead.updated_at})});const data=await response.json();if(!response.ok)throw new Error(data.error);setLeads(current=>current?.map(item=>item.id===lead.id?{...item,...data}:item)??null);setNotice("تم حفظ حالة الطلب وملاحظات العمل.");return data.updated_at as string;}catch(err){setError(err instanceof Error?err.message:"تعذّر الحفظ.");return null;}finally{setBusy(false);}}
 async function details(id:string){const response=await fetch(`${endpoint}?kind=stores&id=${encodeURIComponent(id)}`,{cache:"no-store"});const data=await response.json();if(!response.ok){setError(data.error);return;}setLeads(current=>current?.map(item=>item.id===id?{...item,transcript:data.leads[0]?.transcript??[]}:item)??null);}
 return <div className={local.panel}>
  {error&&<p className={s.error} role="alert">{error}</p>}<p role="status">{loading?"جارٍ تحميل الطلبات…":notice}</p>
  {!loading&&leads===null&&<form className={s.panel} onSubmit={login}><h2>دخول الإدارة</h2><p>استخدم حساب إدارة لوسيل الحالي.</p><label>البريد الإلكتروني<input name="email" type="email" autoComplete="username" required dir="ltr"/></label><label>كلمة المرور<input name="password" type="password" autoComplete="current-password" required dir="ltr"/></label><button type="submit" disabled={busy}>تسجيل الدخول</button></form>}
  {leads!==null&&<><div className={local.toolbar}><p>إجمالي الطلبات المطابقة: <strong>{total}</strong></p><button type="button" onClick={()=>{setError("");void load(page,filters);}} disabled={busy}>تحديث القائمة</button><button type="button" onClick={logout} disabled={busy}>تسجيل الخروج</button></div>
   <div className={local.filters}><label>السوق<select value={filters.market} disabled={busy} onChange={e=>void load(0,{...filters,market:e.target.value})}><option value="">كل الأسواق</option>{Object.values(storeMarkets).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label><label>الحالة<select value={filters.status} disabled={busy} onChange={e=>void load(0,{...filters,status:e.target.value})}><option value="">كل الحالات</option>{Object.entries(storeStatuses).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><label>الباقة<select value={filters.package} disabled={busy} onChange={e=>void load(0,{...filters,package:e.target.value})}><option value="">كل الباقات</option>{Object.entries(pricing.packages).map(([key,p])=><option key={key} value={key}>{p.name}</option>)}<option value="help">مساعدة في الاختيار</option></select></label></div>
   {!leads.length&&!loading&&<p className={s.panel}>لا توجد طلبات مطابقة حاليًا. ستظهر الطلبات الجديدة هنا بعد إرسالها من صفحة المتاجر.</p>}
   {leads.map(lead=><LeadCard key={lead.id} lead={lead} busy={busy} onSave={save} onDetails={details}/>)}
   <div className={local.toolbar}><button type="button" disabled={busy||page===0} onClick={()=>void load(page-1,filters)}>السابق</button><span>الصفحة {page+1}</span><button type="button" disabled={busy||!hasNext} onClick={()=>void load(page+1,filters)}>التالي</button></div>
  </>}
 </div>;
}
function LeadCard({lead,busy,onSave,onDetails}:{lead:Lead;busy:boolean;onSave:(lead:Lead,status:StoreStatus,notes:string)=>Promise<string|null>;onDetails:(id:string)=>Promise<void>}){
 const [version,setVersion]=useState(lead.updated_at);const [notes,setNotes]=useState(lead.notes);const [status,setStatus]=useState(lead.status);const [copied,setCopied]=useState(false);
 return <article className={`${s.panel} ${local.lead}`}><header><div><h2>{lead.contact_name}</h2><p>{dates.format(new Date(lead.created_at))} · {packageName(lead.package)} · {storeMarkets[lead.market]?.name??lead.market} ({lead.currency_code})</p></div><strong className={local.badge}>{storeStatuses[lead.status]}</strong></header><p><a href={`https://wa.me/${lead.whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noopener noreferrer">التواصل على واتساب <bdi>{lead.whatsapp}</bdi></a></p><p className={local.identifier}>رقم الطلب: <bdi>{lead.id}</bdi></p><pre className={local.summary}>{lead.summary}</pre>
 <div className={local.work}><label>حالة العمل<select value={status} onChange={e=>setStatus(e.target.value as StoreStatus)} disabled={busy}>{Object.entries(storeStatuses).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><label>ملاحظات الفريق<textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={3} maxLength={5000}/></label><button type="button" disabled={busy} onClick={async()=>{const saved=await onSave({...lead,updated_at:version},status,notes);if(saved)setVersion(saved);}}>حفظ المتابعة</button><button type="button" disabled={busy} onClick={()=>{setVersion(lead.updated_at);setNotes(lead.notes);setStatus(lead.status);}}>استعادة آخر نسخة محفوظة</button></div>
 <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(`${lead.contact_name}\n${lead.whatsapp}\n${lead.summary}\n${notes}`);setCopied(true);}catch{setCopied(false);}}}>{copied?"تم نسخ الملخص":"نسخ ملخص التنفيذ"}</button>
 <details onToggle={e=>{if(e.currentTarget.open&&!lead.transcript)void onDetails(lead.id);}}><summary>المحادثة الكاملة</summary>{lead.transcript?lead.transcript.map((m,i)=><p key={i} className={local.transcript}><strong>{m.role==="user"?"العميل":"مساعد لوسيل"}</strong><span>{m.text}</span></p>):<p>جارٍ تحميل المحادثة…</p>}</details>
 </article>;
}
