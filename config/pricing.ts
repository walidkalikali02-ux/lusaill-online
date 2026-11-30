export const pricing = {
  currency: "ريال",
  paymentSplit: { upfront: 0.6, onDelivery: 0.4 },
  packages: {
    launch: { name: "انطلاق", audience: "المشاريع الصغيرة", annualPrice: 3000, renewalPrice: 3000, deliveryDays: 7 },
    identity: { name: "هوية", audience: "الشركات المتوسطة", annualPrice: null, renewalPrice: null, deliveryDays: 10 },
    custom: { name: "مخصص", audience: "الشركات الكبرى", annualPrice: null, renewalPrice: null, deliveryDays: null },
  },
  supportHours: null as string | null,
} as const;

export function formatMoney(amount: number) {
  return `${amount.toLocaleString("en-US")} ${pricing.currency}`;
}

export function calculateSavings(sales: number, rate: number, annualPrice: number = pricing.packages.launch.annualPrice) {
  const yearlyCommission = Math.round(sales * rate / 100 * 12);
  return { yearlyCommission, firstYearSaving: Math.max(0, yearlyCommission - annualPrice) };
}

export function pricingValues() {
  const pack = pricing.packages.launch;
  const n = (v: number) => v.toLocaleString("en-US");
  return {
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

export function pricingFacts() {
  return {
    ...pricing, commission: "0% عمولة للمنصة، ورسوم بوابة الدفع منفصلة حسب عقد التاجر معها.",
    includes: "السنة الأولى تشمل البناء والاستضافة والصيانة دون رسوم تأسيس منفصلة، ولا تشمل سعر الدومين أو رسوم بوابة الدفع.",
    start: "المدة تبدأ بعد اكتمال المحتوى واعتماد المتطلبات. اعتماد بوابة الدفع يخضع للمزود.",
    quote: "للباقات ذات السعر الخاص يرسل الفريق عرض السعر خلال يوم عمل. بقية المزايا والإضافات يوضحها الفريق في العرض.",
  };
}
