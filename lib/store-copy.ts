import source from "@/content/landing.ar.json";
import {activeStoreMarket,storeMarkets,type StoreMarketId} from "@/config/store-markets";

// Country-sensitive copy is resolved on the server, then passed to the islands.
// Adding a market changes configuration and copy, not the landing components.
export function getStoreCopy(id: StoreMarketId = activeStoreMarket.id): typeof source {
 const market=storeMarkets[id];
 const values:Record<string,string>={marketName:market.name,currency:market.currency.label,deliveryCoverage:market.deliveryCoverage,phoneExample:market.phoneExample};
 const badges=[...market.paymentMethods.map(method=>method.label),"حسب بوابة الدفع"];
 for(let i=0;i<4;i++)values[`paymentBadge${i+1}`]=badges[i]??"حسب بوابة الدفع";
 function visit(value:unknown):unknown {
  if(typeof value==="string")return value.replace(/\{\{(\w+)\}\}/g,(whole,key:string)=>values[key]??whole);
  if(Array.isArray(value))return value.map(visit);
  if(value&&typeof value==="object")return Object.fromEntries(Object.entries(value).map(([key,v])=>[key,visit(v)]));
  return value;
 }
 const copy=visit(source) as typeof source;
 const payment=copy.chat.fields.find(field=>field.key==="payment_methods")!;
 payment.options=[...market.paymentMethods.map(method=>({...method})),{value:"all",label:"كل ما سبق"}];
 return copy;
}
