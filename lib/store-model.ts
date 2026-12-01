import {marketPaymentMethods,type StoreMarketId} from "@/config/store-markets";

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
