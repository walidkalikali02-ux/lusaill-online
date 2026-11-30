"use client";
import dynamic from "next/dynamic";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
const ActiveAnalytics=dynamic(()=>import("./active-analytics"));
export function ThirdPartyScripts({measurementId}:{measurementId?:string}){
 const pathname=usePathname();const [interacted,setInteracted]=useState(false);
 const stores=pathname==="/services/stores";const enabled=!stores||interacted;
 useEffect(()=>{if(enabled)return;const activate=()=>setInteracted(true);const events=["pointerdown","keydown","touchstart","scroll"] as const;for(const event of events)window.addEventListener(event,activate,{once:true,passive:true});return()=>{for(const event of events)window.removeEventListener(event,activate);};},[enabled]);
 if(!enabled||pathname?.startsWith("/admin"))return null;
 return <ActiveAnalytics measurementId={measurementId}/>;
}
