import {activeStoreMarket,marketPaymentMethods,type StoreMarketId} from "@/config/store-markets";
import {asciiDigits,type StoreAnswers} from "./store-model";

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

