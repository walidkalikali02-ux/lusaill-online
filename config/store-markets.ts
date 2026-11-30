export const storeMarketIds = ["qa", "ae", "sa", "kw"] as const;
export type StoreMarketId = typeof storeMarketIds[number];
export type PaymentMethod = "cards" | "apple_pay" | "cod" | "knet";
type Market = {
 id: StoreMarketId; name: string; countryCode: string; enabled: boolean;
 locale: string; timeZone: string; phoneExample: string;
 currency: {code: string; label: string; decimals: number};
 paymentMethods: readonly {value: PaymentMethod; label: string}[];
 deliveryCoverage: string;
};
const commonPayments = [
 {value:"cards",label:"Visa / Mastercard"},
 {value:"apple_pay",label:"Apple Pay"},
 {value:"cod",label:"عند الاستلام"},
] as const;

// A market is a service territory, independent of the customer's phone country.
// Future entries are configuration only: no selector or sales promises until launch.
export const storeMarkets: Record<StoreMarketId,Market> = {
 qa:{id:"qa",name:"قطر",countryCode:"QA",enabled:true,locale:"ar-QA",timeZone:"Asia/Qatar",phoneExample:"+97455123456",currency:{code:"QAR",label:"ريال قطري",decimals:2},paymentMethods:commonPayments,deliveryCoverage:"مناطق قطر"},
 ae:{id:"ae",name:"الإمارات",countryCode:"AE",enabled:false,locale:"ar-AE",timeZone:"Asia/Dubai",phoneExample:"+971501234567",currency:{code:"AED",label:"درهم إماراتي",decimals:2},paymentMethods:commonPayments,deliveryCoverage:"الإمارات ومناطق التوصيل المتفق عليها"},
 sa:{id:"sa",name:"السعودية",countryCode:"SA",enabled:false,locale:"ar-SA",timeZone:"Asia/Riyadh",phoneExample:"+966501234567",currency:{code:"SAR",label:"ريال سعودي",decimals:2},paymentMethods:commonPayments,deliveryCoverage:"المدن والمناطق المتفق عليها في السعودية"},
 kw:{id:"kw",name:"الكويت",countryCode:"KW",enabled:false,locale:"ar-KW",timeZone:"Asia/Kuwait",phoneExample:"+96590000000",currency:{code:"KWD",label:"دينار كويتي",decimals:3},paymentMethods:[...commonPayments,{value:"knet",label:"KNET"}],deliveryCoverage:"مناطق الكويت"},
};
export const defaultStoreMarket: StoreMarketId = "qa";
export const activeStoreMarket = storeMarkets[defaultStoreMarket];
export function isStoreMarketId(value: unknown): value is StoreMarketId {
 return typeof value==="string" && (storeMarketIds as readonly string[]).includes(value);
}
export function marketPaymentMethods(market: StoreMarketId) {
 return storeMarkets[market].paymentMethods.map(method=>method.value);
}
export function enabledStoreMarkets() {return storeMarketIds.filter(id=>storeMarkets[id].enabled);}
