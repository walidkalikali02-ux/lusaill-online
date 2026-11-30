import { z } from "zod";
import { normalizePhone } from "./store-model";

export const answerSchema = z.object({
  project_type:z.enum(["product_store","restaurant","services","migration"]),
  current_channel:z.enum(["instagram","delivery_apps","platform","none"]),
  product_count:z.enum(["lt_50","50_300","gt_300"]),
  payment_methods:z.array(z.enum(["knet","apple_pay","cod"])).min(1).max(3).refine(v=>new Set(v).size===v.length),
  delivery_method:z.enum(["own_driver","delivery_company","pickup","undecided"]),
  branding_status:z.enum(["ready","logo_only","needs_branding"]),
  package:z.enum(["launch","identity","custom","help"]),
  launch_timeline:z.enum(["2_weeks","1_month","planning"]),
}).strict();
export const contactSchema=z.object({
  name:z.string().trim().min(2).max(120).refine(v=>!/[<>\r\n\d@]/.test(v)),
  whatsapp:z.string().max(40).transform(v=>normalizePhone(v)).refine((v):v is string=>!!v),
}).strict();
export const transcriptSchema=z.array(z.object({role:z.enum(["assistant","user"]),text:z.string().max(1000)}).strict()).max(100);
export const leadSchema=z.object({
  id:z.uuid(),answers:answerSchema,contact:contactSchema,
  summary:z.string().max(4000).optional(),transcript:transcriptSchema,
  utm:z.object({source:z.string().max(200).optional(),medium:z.string().max(200).optional(),campaign:z.string().max(200).optional(),referrer:z.string().max(500).optional()}).strict().optional(),
  turnstileToken:z.string().min(1).max(2048), consent:z.literal(true), website:z.literal(""),
}).strict();
export const chatSchema=z.object({message:z.string().trim().min(1).max(1000),answers:answerSchema.partial(),edit:z.enum(["project_type","current_channel","product_count","payment_methods","delivery_method","branding_status","package","launch_timeline"]).optional()}).strict();
export const modelOutputSchema=z.object({reply:z.string().max(450).optional(),updates:z.record(z.string(),z.unknown()),next_field:z.string().nullable().optional()});
