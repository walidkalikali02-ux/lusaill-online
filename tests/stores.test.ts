import {test} from "node:test";
import assert from "node:assert/strict";
import {calculateSavings,interpolatePricing,pricing} from "../config/pricing";
import {firstMissingField,completedFields,extractLocalAnswers,mergeUpdates,normalizePhone,parseContact,publicMessage,redactSensitive,sanitizeAnswers} from "../lib/store-model";
import {leadSchema,chatSchema} from "../lib/store-validation";
import {sameOrigin} from "../lib/request-origin";
test("same-origin accepts the actual HTTP host after Next loopback normalization and rejects foreign origins",()=>{
 const request=(origin:string,host="127.0.0.1:4173")=>new Request("http://localhost:4173/api/chat",{headers:{origin,host,"x-forwarded-host":"evil.test"}});
 assert.equal(sameOrigin(request("http://127.0.0.1:4173")),true);
 assert.equal(sameOrigin(request("http://evil.test")),false);
 assert.equal(sameOrigin(request("https://127.0.0.1:4173")),false);
 assert.equal(sameOrigin(request("null")),false);
 assert.equal(sameOrigin(request("http://127.0.0.1:4173/path")),false);
});
const answers={project_type:"restaurant",current_channel:"delivery_apps",product_count:"50_300",payment_methods:["knet","apple_pay"],delivery_method:"delivery_company",branding_status:"ready",package:"identity",launch_timeline:"1_month"};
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
 assert.equal(completedFields(sanitizeAnswers(answers),{name:"سارة",whatsapp:"+96590000000"}),9);
});
test("unknown model values and prototype keys cannot become answers",()=>{
 assert.deepEqual(sanitizeAnswers(JSON.parse('{"__proto__":{"admin":true},"project_type":"admin","package":"identity","payment_methods":["wire","knet","knet"]}')),{package:"identity",payment_methods:["knet"]});
 assert.deepEqual(sanitizeAnswers({payment_methods:[]}),{});
});
test("an edit changes one field and preserves the rest",()=>{
 const before=sanitizeAnswers(answers);const next=mergeUpdates(before,{package:"launch",current_channel:"none"},"package");
 assert.equal(next.package,"launch");assert.equal(next.current_channel,"delivery_apps");assert.deepEqual(next.payment_methods,["knet","apple_pay"]);
});
test("multiple explicit details can fill multiple fields even during AI outage",()=>{
 const result=extractLocalAnswers("عندي مطعم أبيع عبر تطبيقات التوصيل، 200 صنف، هوية جاهزة، شركة توصيل، باقة هوية، خلال شهر");
 assert.equal(result.project_type,"restaurant");assert.equal(result.current_channel,"delivery_apps");assert.equal(result.product_count,"50_300");assert.equal(result.branding_status,"ready");assert.equal(result.delivery_method,"delivery_company");assert.equal(result.package,"identity");assert.equal(result.launch_timeline,"1_month");
});
test("WhatsApp requires a real international number and Arabic digits normalize",()=>{
 assert.equal(normalizePhone("+٩٦٥ ٩٠٠٠٠٠٠٠"),"+96590000000");assert.equal(normalizePhone("90000000"),null);assert.equal(normalizePhone("+965123"),null);
 assert.deepEqual(parseContact("سارة، +96590000000"),{name:"سارة",whatsapp:"+96590000000"});assert.equal(parseContact("سارة، 90000000"),null);
});
test("sensitive data is redacted before logging or model submission",()=>{
 const value=redactSensitive("كلمة المرور: secret42 ورقم البطاقة 4111111111111111");assert.equal(value.redacted,true);assert.ok(!value.text.includes("secret42"));assert.ok(!value.text.includes("4111111111111111"));
 assert.ok(!publicMessage("راسلني sara@example.com +96590000000").includes("sara@example.com"));assert.ok(!publicMessage("+96590000000").includes("90000000"));
});
test("lead schema rejects missing answers, invalid phone, duplicates and excessive messages",()=>{
 const good={id:"ccaf7767-099a-4b69-8016-88b0f1b3b9af",answers,contact:{name:"سارة",whatsapp:"+96590000000"},transcript:[],turnstileToken:"test",consent:true,website:""};
 assert.equal(leadSchema.safeParse(good).success,true);
 assert.equal(leadSchema.safeParse({...good,contact:{name:"سارة",whatsapp:"90000000"}}).success,false);
 assert.equal(leadSchema.safeParse({...good,answers:{...answers,payment_methods:["knet","knet"]}}).success,false);
 assert.equal(leadSchema.safeParse({...good,answers:{...answers,package:"unknown"}}).success,false);
 assert.equal(chatSchema.safeParse({message:"x".repeat(1001),answers:{}}).success,false);
});
