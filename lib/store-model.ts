import {activeStoreMarket,marketPaymentMethods,type StoreMarketId} from "@/config/store-markets";
import { parsePhoneNumberFromString } from "libphonenumber-js/min";

export const fieldOrder = ["project_type", "current_channel", "product_count", "payment_methods", "delivery_method", "branding_status", "package", "launch_timeline"] as const;
export type StoreField = typeof fieldOrder[number];
export const allowedAnswers = {
  project_type: ["product_store", "restaurant", "services", "migration"],
  current_channel: ["instagram", "delivery_apps", "platform", "none"],
  product_count: ["lt_50", "50_300", "gt_300"],
  payment_methods: ["cards", "apple_pay", "cod", "knet"],
  delivery_method: ["own_driver", "delivery_company", "pickup", "undecided"],
  branding_status: ["ready", "logo_only", "needs_branding"],
  package: ["launch", "identity", "custom", "help"],
  launch_timeline: ["2_weeks", "1_month", "planning"],
} as const;
export type StoreAnswers = Partial<Record<Exclude<StoreField,"payment_methods">, string>> & { payment_methods?: string[] };
export type StoreContact = { name: string; whatsapp: string };
export type StoreMessage = { role: "assistant" | "user"; text: string };
export type FieldCopy = { key: StoreField; question: string; label: string; options: { value: string; label: string }[] };
export const storeStatuses = { new: "جديد", contacted: "تم التواصل", quoted: "تم إرسال العرض", won: "تم التعاقد", lost: "مغلق دون تعاقد" } as const;
export type StoreStatus = keyof typeof storeStatuses;

export function sanitizeAnswers(value: unknown): StoreAnswers {
  const result: StoreAnswers = {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return result;
  const data = value as Record<string, unknown>;
  for (const key of fieldOrder) {
    if (key === "payment_methods") {
      if (Array.isArray(data[key])) {
        const methods = [...new Set(data[key].filter((v): v is string => typeof v === "string" && (allowedAnswers[key] as readonly string[]).includes(v)))];
        if (methods.length) result[key] = methods;
      }
    } else if (typeof data[key] === "string" && (allowedAnswers[key] as readonly string[]).includes(data[key])) result[key] = data[key];
  }
  return result;
}

export function sanitizeMarketAnswers(value: unknown, market: StoreMarketId): StoreAnswers {
 const result=sanitizeAnswers(value);
 if(result.payment_methods){
  result.payment_methods=result.payment_methods.filter(method=>(marketPaymentMethods(market) as readonly string[]).includes(method));
  if(!result.payment_methods.length)delete result.payment_methods;
 }
 return result;
}

export const firstMissingField = (answers: StoreAnswers): StoreField | undefined => fieldOrder.find(key => key === "payment_methods" ? !answers.payment_methods?.length : !answers[key]);
export const completedFields = (answers: StoreAnswers, contact: StoreContact | null) => fieldOrder.filter(key => key === "payment_methods" ? !!answers.payment_methods?.length : !!answers[key]).length + (contact ? 1 : 0);

export function asciiDigits(input: string) {
  return input.replace(/[٠-٩]/g, ch => String(ch.charCodeAt(0) - 1632)).replace(/[۰-۹]/g, ch => String(ch.charCodeAt(0) - 1776));
}

export function normalizePhone(input: string): string | null {
  const compact = asciiDigits(input).trim().replace(/[\s().-]/g, "").replace(/^00/, "+");
  if (!/^\+[1-9]\d{7,14}$/.test(compact)) return null;
  const phone = parsePhoneNumberFromString(compact);
  return phone?.isValid() ? phone.number : null;
}

export function parseContact(input: string): StoreContact | null {
  const normalized = asciiDigits(input);
  const match = normalized.match(/(?:\+|00)[1-9][\d\s().-]{7,20}\d/);
  if (!match) return null;
  const whatsapp = normalizePhone(match[0]);
  const name = normalized.replace(match[0], "").replace(/^[\s،,;:–-]+|[\s،,;:–-]+$/g, "").trim();
  if (!whatsapp || name.length < 2 || name.length > 120 || /[<>\d@\r\n]/.test(name)) return null;
  return { name, whatsapp };
}

export function redactSensitive(input: string) {
  let redacted = false;
  const text = asciiDigits(input)
    .replace(/(?<!\d)\d{16}(?!\d)/g, () => { redacted = true; return "[بيانات بطاقة محجوبة]"; })
    .replace(/(?:كلمة\s*(?:المرور|السر)|password|passwd|pwd)\s*(?::|=|هي)?\s*[^\s،,;]+/gi, () => { redacted = true; return "[كلمة مرور محجوبة]"; });
  return { text, redacted };
}

export function publicMessage(input: string) {
  return redactSensitive(input).text.replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[بريد محجوب]")
    .replace(/(?:https?:\/\/|www\.)\S+/gi, "[رابط محجوب]")
    .replace(/(?:\+?\d[\s().-]*){7,}\d/g, "[رقم محجوب]").slice(0,1000);
}

export function extractLocalAnswers(message: string, market: StoreMarketId = activeStoreMarket.id): StoreAnswers {
  const v = asciiDigits(message).toLowerCase();
  const updates: StoreAnswers = {};
  if (/مطعم|مقهى|مقهي|كافيه|restaurant/.test(v)) updates.project_type = "restaurant";
  else if (/نقل متجري|نقل متجر|انقل متجري|هجرة/.test(v)) updates.project_type = "migration";
  else if (/خدمات|حجوزات/.test(v)) updates.project_type = "services";
  else if (/متجر منتجات|متجر ملابس|بيع منتجات/.test(v)) updates.project_type = "product_store";
  if (/انست[غج]رام|إنست[غج]رام|انستقرام|واتساب|instagram/.test(v)) updates.current_channel = "instagram";
  else if (/تطبيقات التوصيل|طلبات|جاهز|دليفري/.test(v)) updates.current_channel = "delivery_apps";
  else if (/منصة متاجر|سلة|شوبيفاي|shopify|زد/.test(v)) updates.current_channel = "platform";
  else if (/لم أبدأ|لم ابدا|لسه ما بدأت/.test(v)) updates.current_channel = "none";
  const count = v.match(/(\d+)\s*(?:منتج|صنف)/);
  if (count) updates.product_count = Number(count[1]) < 50 ? "lt_50" : Number(count[1]) <= 300 ? "50_300" : "gt_300";
  if (/أقل من 50|اقل من 50/.test(v)) updates.product_count = "lt_50";
  if (/50 إلى 300|50 الى 300|50 و300/.test(v)) updates.product_count = "50_300";
  if (/أكثر من 300|اكثر من 300/.test(v)) updates.product_count = "gt_300";
  const methods: string[]=[];
  if (/knet|كي نت|كينت/.test(v) && marketPaymentMethods(market).includes("knet")) methods.push("knet");
  if (/بطاقات|فيزا|ماستركارد|visa|mastercard|cards/.test(v)) methods.push("cards");
  if (/apple pay|ابل باي|أبل باي/.test(v)) methods.push("apple_pay");
  if (/عند الاستلام|كاش|نقد/.test(v)) methods.push("cod");
  if (/كل ما سبق/.test(v)) methods.push(...marketPaymentMethods(market));
  if (methods.length) updates.payment_methods=[...new Set(methods)];
  if (/لدي مندوب|عندي مندوب|مندوب خاص/.test(v)) updates.delivery_method="own_driver";
  else if (/شركة توصيل|شركه توصيل/.test(v)) updates.delivery_method="delivery_company";
  else if (/استلام من المحل|استلام من الفرع/.test(v)) updates.delivery_method="pickup";
  if (/هوية جاهزة|هوية جاهزه|هويتي جاهزة/.test(v)) updates.branding_status="ready";
  else if (/شعار فقط/.test(v)) updates.branding_status="logo_only";
  else if (/أحتاج هوية|احتاج هوية/.test(v)) updates.branding_status="needs_branding";
  if (/باقة انطلاق|باقة الانطلاق/.test(v)) updates.package="launch";
  if (/باقة هوية|باقة الهوية/.test(v)) updates.package="identity";
  if (/باقة مخصص/.test(v)) updates.package="custom";
  if (/ساعدني أختار|ساعدني اختار/.test(v)) updates.package="help";
  if (/أسبوعين|اسبوعين/.test(v)) updates.launch_timeline="2_weeks";
  else if (/خلال شهر/.test(v)) updates.launch_timeline="1_month";
  else if (/ما زلت أخطط|مازلت اخطط/.test(v)) updates.launch_timeline="planning";
  return updates;
}

export function mergeUpdates(answers: StoreAnswers, updates: StoreAnswers, edit?: StoreField): StoreAnswers {
  const next = { ...answers };
  for (const key of fieldOrder) if (updates[key] && (!answers[key] || edit === key)) {
    if (key === "payment_methods") next.payment_methods=updates.payment_methods;
    else next[key]=updates[key];
  }
  return sanitizeAnswers(next);
}

export function answerLabel(field: FieldCopy, value: string | string[] | undefined) {
  return (Array.isArray(value)?value:[value]).filter(Boolean).map(v => field.options.find(option=>option.value===v)?.label ?? "").join("، ");
}

export function leadSummary(answers: StoreAnswers, fields: FieldCopy[]) {
  return fields.map(field => `${field.label}: ${answerLabel(field,answers[field.key])}`).join("\n");
}
