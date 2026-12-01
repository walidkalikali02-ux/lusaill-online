"use client";
import {lazy,Suspense,useEffect,useRef,useState,type FormEvent} from "react";
import {marketPaymentMethods,type StoreMarketId} from "@/config/store-markets";
import type content from "@/content/landing.ar.json";
import {allowedAnswers,answerLabel,completedFields,fieldOrder,firstMissingField,leadSummary,mergeUpdates,redactSensitive,sanitizeMarketAnswers,type FieldCopy,type StoreAnswers,type StoreContact,type StoreField,type StoreMessage} from "@/lib/store-model";
import {trackStore} from "@/lib/store-analytics";
import {StoreIcon} from "./store-icon";
import s from "./interactive.module.css";

const Turnstile=lazy(()=>import("./turnstile").then(module=>({default:module.Turnstile})));

type ChatCopy=typeof content.chat;
type Session={answers:StoreAnswers;contact:StoreContact|null;messages:StoreMessage[];id:string;receipt:string};

export function StoreChat({copy,siteKey,market}:{copy:ChatCopy;siteKey?:string;market:StoreMarketId}) {
 const sessionKey=`lusail-store-request-v2:${market}`;
 const paymentMethods=marketPaymentMethods(market);
 const fields=copy.fields as FieldCopy[];
 const initial:Session={answers:{},contact:null,messages:[{role:"assistant",text:fields[0].question}],id:"",receipt:""};
 const [state,setState]=useState<Session>(initial);const [ready,setReady]=useState(false);
 const [draft,setDraft]=useState("");const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [notice,setNotice]=useState("");
 const [editing,setEditing]=useState<StoreField|"contact"|null>(null);const [methods,setMethods]=useState<string[]>([]);const [consent,setConsent]=useState(false);const [token,setToken]=useState("");const [captchaVersion,setCaptchaVersion]=useState(0);
 const pane=useRef<HTMLDivElement>(null);const input=useRef<HTMLInputElement>(null);const reviewHeading=useRef<HTMLHeadingElement>(null);const flight=useRef<AbortController|null>(null);const reviewed=useRef(false);const started=useRef(false);const stateRef=useRef(state);
 useEffect(()=>{stateRef.current=state;},[state]);
 const missing=firstMissingField(state.answers);const active=editing??missing??(!state.contact?"contact":null);const field=fields.find(f=>f.key===active);
 const reviewing=!active&&!state.receipt;const completed=completedFields(state.answers,state.contact);
 useEffect(()=>{
  let disposed=false;
  Promise.resolve().then(async()=>{
   try{const saved=JSON.parse(sessionStorage.getItem(sessionKey)??"null");if(saved){const answers=sanitizeMarketAnswers(saved.answers,market);const contact=saved.contact?(await import("@/lib/store-contact")).parseContact(`${saved.contact.name}, ${saved.contact.whatsapp}`):null;if(disposed)return;const messages=Array.isArray(saved.messages)?saved.messages.filter((m:StoreMessage)=>["assistant","user"].includes(m.role)&&typeof m.text==="string"&&m.text.length<=1000).slice(-100):initial.messages;setState(current=>({answers:{...answers,...current.answers},contact,messages:messages.length?messages:initial.messages,id:typeof saved.id==="string"?saved.id:"",receipt:typeof saved.receipt==="string"?saved.receipt:""}));started.current=Object.keys(answers).length>0;}}
   catch{/* A blocked or corrupt browser store never prevents a new conversation. */}if(!disposed)setReady(true);
  });
  return()=>{disposed=true;};
 // The initial welcome is stable for this mounted, server-provided copy.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);
 useEffect(()=>{if(ready)try{sessionStorage.setItem(sessionKey,JSON.stringify(state));}catch{/* Storage may be unavailable in private sessions. */}},[ready,state,sessionKey]);
 useEffect(()=>{if(pane.current)pane.current.scrollTop=pane.current.scrollHeight;},[state.messages,busy]);
 useEffect(()=>{if(reviewing&&!reviewed.current){reviewed.current=true;trackStore("chat_review",{package:state.answers.package??"help"});}if(!reviewing)reviewed.current=false;},[reviewing,state.answers.package]);
 useEffect(()=>{
  function select(event:Event){const value=(event as CustomEvent<string>).detail;if(!(allowedAnswers.package as readonly string[]).includes(value))return;flight.current?.abort();flight.current=null;setBusy(false);setEditing(null);setError("");setState(current=>({...current,answers:{...current.answers,package:value}}));}
  window.addEventListener("lusail:package",select);return()=>{window.removeEventListener("lusail:package",select);flight.current?.abort();};
 },[]);
 function nextQuestion(answers:StoreAnswers,contact:StoreContact|null){const next=firstMissingField(answers);return next?fields.find(f=>f.key===next)!.question:contact?copy.reviewMessage:copy.contactQuestion;}
 function commit(updates:StoreAnswers,userText:string,contact:StoreContact|null=null,reply=""){
  const current=stateRef.current;const answers=mergeUpdates(current.answers,updates,editing&&editing!=="contact"?editing:undefined);const savedContact=contact??current.contact;
  if(!started.current){started.current=true;trackStore("chat_start",{source:field?.options.some(o=>o.label===userText)?"chip":"text"});}
  const keys=Object.keys(updates);for(const key of keys)trackStore("chat_step",{step:fieldOrder.indexOf(key as StoreField)+1,field:key});
  if(contact)trackStore("chat_step",{step:9,field:"contact"});
  const message=(reply?reply+" ":"")+nextQuestion(answers,savedContact);
  const messages:StoreMessage[]=[...current.messages,{role:"user",text:userText},{role:"assistant",text:message}];
  setState({...current,answers,contact:savedContact,messages:messages.slice(-100)});setEditing(null);setDraft("");setMethods([]);setError("");
  requestAnimationFrame(()=>firstMissingField(answers)||!savedContact?input.current?.focus({preventScroll:true}):reviewHeading.current?.focus({preventScroll:true}));
 }
 function choose(value:string){
  if(busy||!field)return;
  if(field.key==="payment_methods"){setMethods(current=>value==="all"?[...paymentMethods]:current.includes(value)?current.filter(v=>v!==value):[...current,value]);return;}
  commit({[field.key]:value},field.options.find(o=>o.value===value)!.label);
 }
 async function send(event:FormEvent){
  event.preventDefault();if(busy||flight.current||!draft.trim()||state.receipt)return;
  if(draft.trim().length>1000){setError(copy.lengthError);return;}
  if(active==="contact"){
   const controller=new AbortController();flight.current=controller;setBusy(true);
   try{const {parseContact}=await import("@/lib/store-contact");if(flight.current!==controller)return;const contact=parseContact(draft);if(!contact){setError(copy.contactError);return;}commit({},`${contact.name}، ${contact.whatsapp}`,contact);}
   catch{if(flight.current===controller)setError(copy.genericError);}finally{if(flight.current===controller){flight.current=null;setBusy(false);}}
   return;
  }
  const safe=redactSensitive(draft.trim());if(safe.redacted)setNotice(copy.redacted);else setNotice("");
  const controller=new AbortController();flight.current=controller;const timer=setTimeout(()=>controller.abort(),8000);setBusy(true);setError("");
  let updates:StoreAnswers={};let reply="";
  try{
   const {extractLocalAnswers}=await import("@/lib/store-text");
   if(controller.signal.aborted)throw new Error("timeout");
   updates=extractLocalAnswers(safe.text,market);
   const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({market,message:safe.text,answers:state.answers,...(editing&&editing!=="contact"?{edit:editing}:{})}),signal:controller.signal});
   if(!response.ok||!response.body)throw new Error("unavailable");
   const reader=response.body.getReader();const decoder=new TextDecoder();let buffer="";
   while(true){const chunk=await reader.read();if(chunk.done)break;buffer+=decoder.decode(chunk.value,{stream:true});let end;while((end=buffer.indexOf("\n\n"))>=0){const event=buffer.slice(0,end);buffer=buffer.slice(end+2);const data=event.split("\n").find(line=>line.startsWith("data: "))?.slice(6);if(event.startsWith("event: result")&&data){const result=JSON.parse(data);updates={...updates,...sanitizeMarketAnswers(result.updates,market)};reply=typeof result.reply==="string"?result.reply:"";}}}
  }catch{/* Fixed local questions and chips remain available after every AI failure. */}
  finally{clearTimeout(timer);if(flight.current===controller){flight.current=null;setBusy(false);commit(updates,safe.text,null,reply);}}
 }
 function edit(key:StoreField|"contact"){setEditing(key);setMethods(key==="payment_methods"?state.answers.payment_methods??[]:[]);setError("");setDraft(key==="contact"&&state.contact?`${state.contact.name}، ${state.contact.whatsapp}`:"");setState(current=>({...current,messages:[...current.messages,{role:"assistant",text:key==="contact"?copy.contactQuestion:fields.find(f=>f.key===key)!.question}]}));requestAnimationFrame(()=>input.current?.focus());}
 function restart(){flight.current?.abort();flight.current=null;setState(initial);setBusy(false);setDraft("");setEditing(null);setMethods([]);setToken("");setConsent(false);setError("");setNotice("");started.current=false;trackStore("chat_restart",{step:completed});try{sessionStorage.removeItem(sessionKey);}catch{}requestAnimationFrame(()=>input.current?.focus());}
 async function submit(){
  if(busy||!reviewing||!consent)return;if(!token){setError(copy.captchaError);return;}
  setBusy(true);setError("");const id=state.id||crypto.randomUUID();setState(current=>({...current,id}));
  try{
   const url=new URL(location.href);const origin=sessionStorage.getItem("lusail-store-source");const utm=origin?JSON.parse(origin):{source:url.searchParams.get("utm_source")??undefined,medium:url.searchParams.get("utm_medium")??undefined,campaign:url.searchParams.get("utm_campaign")??undefined,referrer:document.referrer?new URL(document.referrer).origin:undefined};
   const response=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,market,answers:state.answers,contact:state.contact,summary:leadSummary(state.answers,fields),transcript:state.messages,utm,turnstileToken:token,consent:true,website:""}),signal:AbortSignal.timeout(16000)});
   const data=await response.json();if(!response.ok)throw new Error(data.error??copy.genericError);
   setState(current=>({...current,receipt:data.id}));trackStore("lead_submit",{package:state.answers.package??"help",project_type:state.answers.project_type??"product_store"});
  }catch(error){setError(error instanceof Error?error.message:copy.genericError);setToken("");setCaptchaVersion(v=>v+1);}finally{setBusy(false);}
 }
 useEffect(()=>{try{if(!sessionStorage.getItem("lusail-store-source")){const u=new URL(location.href);const clean=(v:string|null)=>v?.slice(0,200)||undefined;sessionStorage.setItem("lusail-store-source",JSON.stringify({source:clean(u.searchParams.get("utm_source")),medium:clean(u.searchParams.get("utm_medium")),campaign:clean(u.searchParams.get("utm_campaign")),referrer:document.referrer?new URL(document.referrer).origin:undefined}));}}catch{}},[]);
 return <section id="chat" className={s.chat} aria-label={copy.title} data-testid="store-chat">
  <header className={s.chatHeader}><div className={s.chatIdentity}><span className={s.assistantIcon}><StoreIcon name="sparkles"/></span><span><strong>{copy.title}</strong><small>{copy.subtitle}</small></span></div><div className={s.chatProgress}><span>{completed} {copy.progressSeparator} 9</span>{state.messages.length>1&&<button type="button" onClick={restart} disabled={busy}>{copy.restart}</button>}</div></header>
  <div className={s.messages} ref={pane} role="log" aria-live="polite" aria-relevant="additions" aria-label={copy.subtitle}>{state.messages.map((message,i)=><div className={message.role==="user"?s.userBubble:s.botBubble} key={i}>{message.text}</div>)}{busy&&!reviewing&&<span className={s.typing} role="status">{copy.typing}</span>}</div>
  {active&&!state.receipt&&<div className={s.chatControls}>
   {field&&<div className={s.chips} aria-label={field.question}>{field.options.map(option=><button type="button" disabled={busy||!ready} aria-pressed={field.key==="payment_methods"?(option.value==="all"?methods.length===paymentMethods.length:methods.includes(option.value)):false} onClick={()=>choose(option.value)} key={option.value}>{option.label}</button>)}</div>}
   {active==="payment_methods"&&<div className={s.multiSelect}><small>{copy.multi}</small><button className={s.primary} type="button" disabled={!methods.length||busy} onClick={()=>commit({payment_methods:methods},answerLabel(field!,methods))}>{copy.next}</button></div>}
   <form onSubmit={send} className={s.messageForm}><label className={s.srOnly} htmlFor="store-message">{active==="contact"?copy.contactLabel:copy.messageLabel}</label><input id="store-message" ref={input} value={draft} onChange={event=>setDraft(event.target.value)} placeholder={active==="contact"?copy.contactPlaceholder:copy.placeholder} maxLength={1000} disabled={busy} autoComplete="off" aria-invalid={!!error} aria-describedby="store-chat-notice"/><button type="submit" className={s.send} aria-label={copy.send} disabled={busy||!draft.trim()}><StoreIcon name="send"/></button></form>
  </div>}
  {reviewing&&<div className={s.review}><h3 ref={reviewHeading} tabIndex={-1}>{copy.review}</h3><p>{copy.reviewHint}</p><dl>{fields.map(item=><div key={item.key}><dt>{item.label}</dt><dd><button type="button" onClick={()=>edit(item.key)} aria-label={`${copy.edit} ${item.label}`}>{answerLabel(item,state.answers[item.key])}</button></dd></div>)}<div><dt>{copy.contactLabel}</dt><dd><button type="button" onClick={()=>edit("contact")} aria-label={`${copy.edit} ${copy.contactLabel}`}>{state.contact?.name} <bdi>{state.contact?.whatsapp}</bdi></button></dd></div></dl><label className={s.consent}><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>{copy.consent}</label>{siteKey?<Suspense fallback={null}><Turnstile key={captchaVersion} siteKey={siteKey} onToken={setToken}/></Suspense>:<p role="status">{copy.captchaUnavailable}</p>}<button type="button" className={s.primary} disabled={busy||!consent||!token} onClick={submit}>{busy?copy.submitting:copy.submit}</button></div>}
  {state.receipt&&<div className={s.success} role="status"><h3>{copy.success}</h3><p>{copy.successBody}</p><p>{copy.receipt}: <bdi>{state.receipt}</bdi></p><button type="button" onClick={restart}>{copy.newRequest}</button></div>}
  <div id="store-chat-notice">{error&&<p className={s.error} role="alert">{error}</p>}{notice&&<p className={s.notice} role="status">{notice}</p>}</div>
  <p className={s.privacy}>{copy.privacy} <a href="/privacy">{copy.privacyLink}</a></p>
 </section>;
}
