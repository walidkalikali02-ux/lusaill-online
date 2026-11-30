"use client";
import {lazy,Suspense,useEffect,useState} from "react";

const ActiveAnalytics=lazy(()=>import("@/components/active-analytics"));

export function StoreTracking({measurementId}:{measurementId?:string}){
 const [interacted,setInteracted]=useState(false);
 useEffect(()=>{
  const activate=()=>setInteracted(true);
  const events=["pointerdown","keydown","touchstart","scroll"] as const;
  for(const event of events)window.addEventListener(event,activate,{once:true,passive:true});
  return()=>{for(const event of events)window.removeEventListener(event,activate);};
 },[]);
 return interacted?<Suspense fallback={null}><ActiveAnalytics measurementId={measurementId}/></Suspense>:null;
}
