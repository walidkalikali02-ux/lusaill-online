"use client";
import Script from "next/script";
import {SiteAnalytics} from "./site-analytics";
import {GoogleAnalytics} from "./google-analytics";

export default function ActiveAnalytics({measurementId}:{measurementId?:string}){
 return <><Script id="gtm-container" src="https://www.googletagmanager.com/gtm.js?id=GTM-NRKFXNZ9" strategy="afterInteractive"/><SiteAnalytics/>{measurementId&&/^G-[A-Z0-9]+$/.test(measurementId)&&<GoogleAnalytics measurementId={measurementId}/>}</>;
}
