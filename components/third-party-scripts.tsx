"use client";
import Script from "next/script";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {SiteAnalytics} from "./site-analytics";
import {GoogleAnalytics} from "./google-analytics";
export function ThirdPartyScripts({measurementId}:{measurementId?:string}){
 const pathname=usePathname();const [interacted,setInteracted]=useState(false);
 const stores=pathname==="/services/stores";const enabled=!stores||interacted;
 useEffect(()=>{if(enabled)return;const activate=()=>setInteracted(true);const events=["pointerdown","keydown","touchstart","scroll"] as const;for(const event of events)window.addEventListener(event,activate,{once:true,passive:true});return()=>{for(const event of events)window.removeEventListener(event,activate);};},[enabled]);
 if(!enabled||pathname.startsWith("/admin"))return null;
 return <><Script id="gtm-container" src="https://www.googletagmanager.com/gtm.js?id=GTM-NRKFXNZ9" strategy="afterInteractive"/><SiteAnalytics/>{measurementId&&/^G-[A-Z0-9]+$/.test(measurementId)&&<GoogleAnalytics measurementId={measurementId}/>}</>;
}
