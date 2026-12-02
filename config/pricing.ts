import {activeStoreMarket,storeMarkets,type StoreMarketId} from "./store-markets";

// Prices are explicit per market; no exchange-rate conversion or inherited prices.
export const storeMarketPrices: Record<StoreMarketId,{annualPrice:number;renewalPrice:number;launchDays:number;identityDays:number}|null> = {qa:{annualPrice:3000,renewalPrice:3000,launchDays:7,identityDays:10},ae:null,sa:null,kw:null};
const currentPrices=storeMarketPrices[activeStoreMarket.id];
if(!activeStoreMarket.enabled||!currentPrices)throw new Error("Store market must be enabled and have approved pricing before launch");

export const pricing = {
  currency: activeStoreMarket.currency.label,
  currencyCode: activeStoreMarket.currency.code,
  market: activeStoreMarket.id,
  paymentSplit: { upfront: 0.6, onDelivery: 0.4 },
  packages: {
    launch: { name: "انطلاق", audience: "المشاريع الصغيرة", annualPrice: currentPrices.annualPrice, renewalPrice: currentPrices.renewalPrice, deliveryDays: currentPrices.launchDays },
    identity: { name: "هوية", audience: "الشركات المتوسطة", annualPrice: null, renewalPrice: null, deliveryDays: currentPrices.identityDays },
    custom: { name: "مخصص", audience: "الشركات الكبرى", annualPrice: null, renewalPrice: null, deliveryDays: null },
  },
  supportHours: null as string | null,
} as const;

export function getMarketPricing(id: StoreMarketId = activeStoreMarket.id) {
 const market=storeMarkets[id],prices=storeMarketPrices[id];
 return {...pricing,market:id,currency:market.currency.label,currencyCode:market.currency.code,packages:{...pricing.packages,launch:{...pricing.packages.launch,annualPrice:prices?.annualPrice??null,renewalPrice:prices?.renewalPrice??null,deliveryDays:prices?.launchDays??null},identity:{...pricing.packages.identity,deliveryDays:prices?.identityDays??null}}};
}

export function formatMoney(amount: number, id: StoreMarketId = activeStoreMarket.id) {
 const market=storeMarkets[id];
 return `${amount.toLocaleString("en-US",{maximumFractionDigits:market.currency.decimals})} ${market.currency.label}`;
}

export function calculateSavings(sales: number, rate: number, annualPrice: number = pricing.packages.launch.annualPrice) {
  const yearlyCommission = Math.round(sales * rate / 100 * 12);
  return { yearlyCommission, firstYearSaving: Math.max(0, yearlyCommission - annualPrice) };
}

export function pricingValues() {
  const pack = pricing.packages.launch;
  const n = (v: number) => v.toLocaleString("en-US");
  return {
    currency: pricing.currency, marketName: activeStoreMarket.name, deliveryCoverage: activeStoreMarket.deliveryCoverage,
    annualPrice: n(pack.annualPrice), renewalPrice: n(pack.renewalPrice),
    upfrontAmount: n(pack.annualPrice * pricing.paymentSplit.upfront), deliveryAmount: n(pack.annualPrice * pricing.paymentSplit.onDelivery),
    upfrontPercent: `${Math.round(pricing.paymentSplit.upfront * 100)}%`, deliveryPercent: `${Math.round(pricing.paymentSplit.onDelivery * 100)}%`,
    monthlyEquivalent: n(pack.annualPrice / 12), launchDays: n(pack.deliveryDays), identityDays: n(pricing.packages.identity.deliveryDays),
    quote: "سعر حسب العرض", supportHours: pricing.supportHours ?? "تُحدد الأيام والساعات في عقد الخدمة",
  };
}

export function interpolatePricing(value: string) {
  const values = pricingValues();
  return value.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key as keyof typeof values] ?? "");
}

export function pricingFacts(id: StoreMarketId = activeStoreMarket.id) {
  return {
    ...getMarketPricing(id), commission: "0% عمولة للمنصة، ورسوم بوابة الدفع منفصلة حسب عقد التاجر معها.",
    includes: "السنة الأولى تشمل البناء والاستضافة والصيانة دون رسوم تأسيس منفصلة، ولا تشمل سعر الدومين أو رسوم بوابة الدفع.",
    start: "المدة تبدأ بعد اكتمال المحتوى واعتماد المتطلبات. اعتماد بوابة الدفع يخضع للمزود.",
    quote: "للباقات ذات السعر الخاص يرسل الفريق عرض السعر خلال يوم عمل. بقية المزايا والإضافات يوضحها الفريق في العرض.",
  };
}
