"use client";
import {activeStoreMarket} from "@/config/store-markets";

type StoreEvent = "chat_start" | "chat_step" | "chat_review" | "lead_submit" | "chat_restart" | "cta_click" | "calculator_change" | "faq_open";
const keys = new Set(["source","step","field","package","project_type","location","sales","rate","question"]);
export function trackStore(event: StoreEvent, data: Record<string,string|number> = {}) {
  if (typeof window === "undefined" || navigator.doNotTrack === "1") return;
  const safe=Object.fromEntries(Object.entries(data).filter(([key,value])=>keys.has(key) && (typeof value==="number" || /^[a-z0-9_/-]{1,80}$/i.test(value))));
  const w=window as Window & {dataLayer?: Record<string,unknown>[]};
  (w.dataLayer??=[]).push({event,market:activeStoreMarket.id,...safe});
}
