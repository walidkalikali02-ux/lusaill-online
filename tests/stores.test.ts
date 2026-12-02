import {extractLocalAnswers} from "../lib/store-text";
import {test} from "node:test";
import assert from "node:assert/strict";
import {calculateSavings,interpolatePricing,pricing,formatMoney,getMarketPricing} from "../config/pricing";
import {firstMissingField,completedFields,mergeUpdates,publicMessage,redactSensitive,sanitizeAnswers} from "../lib/store-model";
import {normalizePhone,parseContact} from "../lib/store-contact";
import {leadSchema,chatSchema} from "../lib/store-validation";
import {sameOrigin} from "../lib/request-origin";
import {activeStoreMarket,enabledStoreMarkets,marketPaymentMethods,storeMarkets} from "../config/store-markets";
import {storeMarketPrices} from "../config/pricing";
import {getStoreCopy} from "../lib/store-copy";
import {sanitizeMarketAnswers} from "../lib/store-model";
import {createLeadDraft,hasLeadDraftChanges,reconcileLeadDraft} from "../lib/store-lead-workflow";

test("admin polling adopts a newer saved follow-up when the editor is untouched",()=>{
 const initial={updated_at:"2026-11-30T12:00:00Z",status:"new" as const,notes:""};
 const latest={updated_at:"2026-11-30T12:01:00Z",status:"contacted" as const,notes:"تم التواصل"};
 const result=reconcileLeadDraft(createLeadDraft(initial),latest);
 assert.equal(result.saved.updated_at,latest.updated_at);assert.equal(result.status,"contacted");assert.equal(result.notes,latest.notes);assert.equal(hasLeadDraftChanges(result),false);
});
test("admin polling preserves unsaved notes and their original concurrency version",()=>{
 const draft={...createLeadDraft({updated_at:"2026-11-30T12:00:00Z",status:"new",notes:""}),notes:"ملاحظة لم تُحفظ"};
 const result=reconcileLeadDraft(draft,{updated_at:"2026-11-30T12:01:00Z",status:"quoted",notes:"متابعة من موظف آخر"});
 assert.equal(result,draft);assert.equal(result.notes,"ملاحظة لم تُحفظ");assert.equal(result.saved.updated_at,"2026-11-30T12:00:00Z");assert.equal(hasLeadDraftChanges(result),true);
});
test("an acknowledged save establishes the next concurrency version and clears dirty state",()=>{
 const saved=createLeadDraft({updated_at:"2026-11-30T12:02:00Z",status:"quoted",notes:"أُرسل العرض"});
 assert.equal(hasLeadDraftChanges(saved),false);assert.equal(saved.saved.updated_at,"2026-11-30T12:02:00Z");
 assert.equal(reconcileLeadDraft(saved,saved.saved),saved);
});

test("Qatar is the only launched market and future markets do not inherit Qatar prices",()=>{
 assert.equal(activeStoreMarket.id,"qa");assert.deepEqual(enabledStoreMarkets(),["qa"]);
 assert.equal(pricing.currencyCode,"QAR");assert.equal(pricing.currency,"ريال قطري");
 assert.equal(storeMarkets.ae.currency.code,"AED");assert.equal(storeMarkets.sa.currency.code,"SAR");assert.equal(storeMarkets.kw.currency.code,"KWD");
 for(const id of ["ae","sa","kw"] as const){assert.equal(storeMarketPrices[id],null);assert.equal(getMarketPricing(id).packages.launch.annualPrice,null);}
 assert.equal(formatMoney(12.345,"kw"),"12.345 دينار كويتي");assert.equal(formatMoney(12.345,"qa"),"12.35 ريال قطري");
});
test("country copy, phones, payments and currency resolve from the selected market",()=>{
 const qa=getStoreCopy();const rendered=interpolatePricing(JSON.stringify(qa));
 assert.ok(rendered.includes("في قطر"));assert.ok(rendered.includes("ريال قطري"));assert.ok(rendered.includes("+97455123456"));
 assert.ok(!rendered.includes("الكويت"));assert.ok(!rendered.includes("KNET"));assert.ok(!rendered.includes("MyFatoorah"));assert.ok(!rendered.includes("{{"));
 assert.deepEqual(qa.chat.fields.find(f=>f.key==="payment_methods")!.options.map(o=>o.value),["cards","apple_pay","cod","all"]);
 assert.ok(getStoreCopy("kw").chat.fields.find(f=>f.key==="payment_methods")!.options.some(o=>o.value==="knet"));
 assert.equal(getStoreCopy("ae").hero_span_1,"للمشاريع في الإمارات");
});
test("Qatar cannot acquire Kuwait-only payments from text, model output or a forged lead",()=>{
 assert.ok(!marketPaymentMethods("qa").includes("knet"));
 assert.deepEqual(extractLocalAnswers("KNET"),{});
 assert.deepEqual(sanitizeMarketAnswers({payment_methods:["knet","cards"]},"qa"),{payment_methods:["cards"]});
 assert.deepEqual(extractLocalAnswers("كل ما سبق").payment_methods,["cards","apple_pay","cod"]);
 assert.equal(chatSchema.safeParse({market:"kw",message:"test",answers:{}}).success,false);
 assert.equal(chatSchema.safeParse({market:"qa",message:"test",answers:{payment_methods:["knet"]}}).success,false);
 assert.equal(chatSchema.safeParse({market:"unknown",message:"test",answers:{}}).success,false);
});
test("same-origin accepts the actual HTTP host after Next loopback normalization and rejects foreign origins",()=>{
 const request=(origin:string,host="127.0.0.1:4173")=>new Request("http://localhost:4173/api/chat",{headers:{origin,host,"x-forwarded-host":"evil.test"}});
 assert.equal(sameOrigin(request("http://127.0.0.1:4173")),true);
 assert.equal(sameOrigin(request("http://evil.test")),false);
 assert.equal(sameOrigin(request("https://127.0.0.1:4173")),false);
 assert.equal(sameOrigin(request("null")),false);
 assert.equal(sameOrigin(request("http://127.0.0.1:4173/path")),false);
});
const answers={project_type:"restaurant",current_channel:"delivery_apps",product_count:"50_300",payment_methods:["cards","apple_pay"],delivery_method:"delivery_company",branding_status:"ready",package:"identity",launch_timeline:"1_month"};
test("specified calculator cases and zero floor",()=>{
 assert.deepEqual(calculateSavings(5000,25),{yearlyCommission:15000,firstYearSaving:12000});
 assert.deepEqual(calculateSavings(3000,20),{yearlyCommission:7200,firstYearSaving:4200});
 assert.deepEqual(calculateSavings(20000,30),{yearlyCommission:72000,firstYearSaving:69000});
 assert.equal(calculateSavings(0,20).firstYearSaving,0);assert.equal(calculateSavings(5000,25,4000).firstYearSaving,11000);
});
test("annual price, renewal and split are interpolated from one configuration",()=>{
 assert.equal(interpolatePricing("{{annualPrice}} / {{renewalPrice}} / {{upfrontAmount}} / {{deliveryAmount}}"),"3,000 / 3,000 / 1,800 / 1,200");
 assert.equal(pricing.paymentSplit.upfront+pricing.paymentSplit.onDelivery,1);
});
test("first missing field is derived from gaps and respects a preselected package",()=>{
 assert.equal(firstMissingField({package:"identity",current_channel:"instagram"}),"project_type");
 assert.equal(firstMissingField(sanitizeAnswers(answers)),undefined);
 assert.equal(completedFields(sanitizeAnswers(answers),null),8);
 assert.equal(completedFields(sanitizeAnswers(answers),{name:"سارة",whatsapp:"+97455123456"}),9);
});
test("unknown model values and prototype keys cannot become answers",()=>{
 assert.deepEqual(sanitizeAnswers(JSON.parse('{"__proto__":{"admin":true},"project_type":"admin","package":"identity","payment_methods":["wire","cards","cards"]}')),{package:"identity",payment_methods:["cards"]});
 assert.deepEqual(sanitizeAnswers({payment_methods:[]}),{});
});
test("an edit changes one field and preserves the rest",()=>{
 const before=sanitizeAnswers(answers);const next=mergeUpdates(before,{package:"launch",current_channel:"none"},"package");
 assert.equal(next.package,"launch");assert.equal(next.current_channel,"delivery_apps");assert.deepEqual(next.payment_methods,["cards","apple_pay"]);
});
test("multiple explicit details can fill multiple fields even during AI outage",()=>{
 const result=extractLocalAnswers("عندي مطعم أبيع عبر تطبيقات التوصيل، 200 صنف، هوية جاهزة، شركة توصيل، باقة هوية، خلال شهر");
 assert.equal(result.project_type,"restaurant");assert.equal(result.current_channel,"delivery_apps");assert.equal(result.product_count,"50_300");assert.equal(result.branding_status,"ready");assert.equal(result.delivery_method,"delivery_company");assert.equal(result.package,"identity");assert.equal(result.launch_timeline,"1_month");
});
test("WhatsApp requires a real international number and Arabic digits normalize",()=>{
 assert.equal(normalizePhone("+٩٧٤ ٥٥١٢٣٤٥٦"),"+97455123456");assert.equal(normalizePhone("90000000"),null);assert.equal(normalizePhone("+965123"),null);
 assert.deepEqual(parseContact("سارة، +97455123456"),{name:"سارة",whatsapp:"+97455123456"});assert.equal(parseContact("سارة، 90000000"),null);
});
test("sensitive data is redacted before logging or model submission",()=>{
 const value=redactSensitive("كلمة المرور: secret42 ورقم البطاقة 4111111111111111");assert.equal(value.redacted,true);assert.ok(!value.text.includes("secret42"));assert.ok(!value.text.includes("4111111111111111"));
 assert.ok(!publicMessage("راسلني sara@example.com +97455123456").includes("sara@example.com"));assert.ok(!publicMessage("+97455123456").includes("90000000"));
});
test("lead schema rejects missing answers, invalid phone, duplicates and excessive messages",()=>{
 const good={id:"ccaf7767-099a-4b69-8016-88b0f1b3b9af",answers,contact:{name:"سارة",whatsapp:"+97455123456"},transcript:[],turnstileToken:"test",consent:true,website:""};
 assert.equal(leadSchema.safeParse(good).success,true);
 assert.equal(leadSchema.safeParse({...good,contact:{name:"سارة",whatsapp:"90000000"}}).success,false);
 assert.equal(leadSchema.safeParse({...good,answers:{...answers,payment_methods:["cards","cards"]}}).success,false);
 assert.equal(leadSchema.safeParse({...good,answers:{...answers,package:"unknown"}}).success,false);
 assert.equal(chatSchema.safeParse({message:"x".repeat(1001),answers:{}}).success,false);
});
