"use client";
import {useEffect,useRef} from "react";
declare global {interface Window {turnstile?:{render:(element:HTMLElement,options:Record<string,unknown>)=>string;remove:(id:string)=>void}}}
let scriptReady:Promise<void>|undefined;
export function Turnstile({siteKey,onToken}:{siteKey:string;onToken:(value:string)=>void}) {
 const box=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let disposed=false;let id:string|undefined;
  if(!scriptReady)scriptReady=new Promise<void>((resolve,reject)=>{if(window.turnstile){resolve();return;}const script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;script.onload=()=>resolve();script.onerror=()=>{scriptReady=undefined;reject(new Error("unavailable"));};document.head.append(script);});
  scriptReady.then(()=>{if(disposed||!box.current||!window.turnstile)return;id=window.turnstile.render(box.current,{sitekey:siteKey,action:"store-lead",theme:"light",size:"flexible",callback:(value:string)=>onToken(value),"expired-callback":()=>onToken(""),"error-callback":()=>onToken("")});}).catch(()=>onToken(""));
  return()=>{disposed=true;if(id)window.turnstile?.remove(id);};
 },[siteKey,onToken]);
 return <div ref={box}/>;
}
