"use client";
import {useEffect,useState} from "react";
import {trackStore} from "@/lib/store-analytics";
import s from "./interactive.module.css";

export function focusStoreChat() {
 const chat=document.getElementById("chat");
 chat?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"center"});
 requestAnimationFrame(()=>document.getElementById("store-message")?.focus({preventScroll:true}));
}
export function LandingInteractions({label}:{label:string}) {
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const root=document.querySelector("[data-stores-landing]");const chat=document.getElementById("chat");
  function click(event:Event) {
   const anchor=(event.target as Element).closest<HTMLAnchorElement>("a[data-store-cta]");
   if(!anchor)return;event.preventDefault();
   trackStore("cta_click",{location:anchor.dataset.storeCta??"unknown",...(anchor.dataset.package?{package:anchor.dataset.package}:{})});
   if(anchor.dataset.package)window.dispatchEvent(new CustomEvent("lusail:package",{detail:anchor.dataset.package}));
   focusStoreChat();
  }
  function toggle(event:Event) {const detail=event.target as HTMLDetailsElement;if(detail.open&&detail.dataset.faqIndex)trackStore("faq_open",{question:Number(detail.dataset.faqIndex)+1});}
  root?.addEventListener("click",click);root?.addEventListener("toggle",toggle,true);
  const observer=new IntersectionObserver(entries=>{setVisible(!entries[0].isIntersecting&&entries[0].boundingClientRect.bottom<0);});
  if(chat)observer.observe(chat);
  return()=>{root?.removeEventListener("click",click);root?.removeEventListener("toggle",toggle,true);observer.disconnect();};
 },[]);
 return visible?<button className={s.stickyCta} type="button" onClick={()=>{trackStore("cta_click",{location:"mobile_sticky"});focusStoreChat();}}>{label}</button>:null;
}
