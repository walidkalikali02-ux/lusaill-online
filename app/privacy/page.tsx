import { pageAlternates } from "@/lib/page-alternates";
import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, siteConfig, siteSocialImage } from "@/lib/site-config";

const title = "سياسة الخصوصية";
const description = "كيف يتعامل موقع لوسيل مع بيانات الزيارة وطلبات الخدمات والمتاجر والمحادثات، وحدود الخدمات الخارجية ومدد الاحتفاظ.";

export const metadata: Metadata = {
  twitter: { card: "summary_large_image", title, description, images: [siteSocialImage.url] },
  title, description, alternates: pageAlternates("/privacy"),
  openGraph: { title, description, url: "/privacy", type: "website", images: [siteSocialImage] },
};

export default function PrivacyPage() {
  const schema = {
    "@context": "https://schema.org", "@type": "WebPage", "@id": `${absoluteUrl("/privacy")}#webpage`,
    url: absoluteUrl("/privacy"), name: title, description, inLanguage: siteConfig.language,
    isPartOf: { "@id": `${siteConfig.url}/#website` }, dateModified: "2026-11-30",
  };
  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "الرئيسية", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: title, item: absoluteUrl("/privacy") },
  ] };
  return (
    <main id="main-content" className="text-page">
      <div className="shell text-shell">
        <span className="eyebrow">لوسيل · تحديث 30 نوفمبر 2026</span>
        <h1>{title}</h1>
        <p className="text-lead">نشرح هنا طريقة تعامل الموقع مع البيانات التي قد تنشأ أثناء تصفح أدلتنا أو إرسال ملاحظة. لا يتطلب الاطلاع على المقالات إنشاء حساب في لوسيل.</p>
        <section><h2>التصفح والبيانات التقنية</h2><p>يعرض الموقع صفحات عامة وصورًا عبر استضافة Vercel. قد تُعالَج بيانات الطلب التقنية، مثل عنوان IP ونوع المتصفح والمسار المطلوب وتوقيت الزيارة، لتوصيل الصفحة وتشغيل الاستضافة وحمايتها. تتحكم الجهة المستضيفة في سجلاتها ومدد حفظها وفق سياساتها. لا تطلب صفحات الأدلة منا اسمك أو رقم هاتفك لإتمام القراءة.</p></section>
        <section><h2>قياس الزيارات</h2><p>أضفنا Vercel Web Analytics لقياس مشاهدات الصفحات ومصادر الزيارات، وعدّ اختيار نتيجة بحث أو فتح مصدر خارجي أو وضع علامة على خطوة عند تفعيل الخدمة في المشروع. لا تستخدم الأداة ملفات تعريف ارتباط للتحليلات. نحذف معاملات البحث والجزء الذي يلي علامة # من عنوان الصفحة قبل إرساله، ولا نرسل نص بحثك داخل الموقع أو محتوى نموذج الملاحظات. لا يرسل الموقع أحداث التحليلات عندما يعلن المتصفح تفضيل Do Not Track. للاطلاع على طريقة معالجة المزود للبيانات راجع <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">خصوصية Vercel Web Analytics</a>.</p></section>
        <section><h2>Google Analytics عند تفعيله</h2><p>يدعم الموقع Google Analytics 4 عند إعداد معرّف قياس صالح لبيانات الموقع. قد يستخدم المزود ملفات تعريف ارتباط لقياس الزيارات والأجهزة ومصادر الوصول. لا نرسل نص البحث أو بيانات النماذج، ونزيل معاملات العنوان والجزء الذي يلي # من عنوان الصفحة والمرجع قبل إرسال مشاهدة الصفحة. لا نرسل أحداث القياس مع تفضيل Do Not Track، ونعطل إشارات Google وتخصيص الإعلانات في إعداد الموقع. يمكنك تعطيل ملفات تعريف الارتباط عبر المتصفح. راجع <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">سياسة خصوصية Google</a> لمعالجة المزود للبيانات.</p></section>
        <section><h2>روابط الجهات الخارجية</h2><p>قد تنقلك الروابط إلى مصادر رسمية أو إلى GitHub للتواصل. عند فتح خدمة خارجية تنطبق ممارسات خصوصيتها وشروطها الخاصة؛ راجعها قبل تسجيل الدخول أو مشاركة معلومات شخصية. لا ترسل رموز التحقق أو كلمات المرور في أي بلاغ عام.</p></section>
        <section><h2>طلبات الخدمات</h2><p>عند إرسال طلب خدمة، نخزّن اسمك وبريدك وإجاباتك وسجل المحادثة وملخص المتطلبات والروابط التي تضيفها في قاعدة بيانات لوسيل على Supabase. يطّلع فريق الإدارة عليها لتقييم الطلب والتواصل معك ومتابعة التنفيذ. نستخدم بصمة مشفّرة لعنوان الاتصال للحد من الإرسال المتكرر. يمكنك التواصل عبر صفحة <Link href="/contact">تواصل معنا</Link> بشأن بيانات طلبك.</p></section>
        <section><h2>طلبات متاجر لوسيل</h2><p>يحفظ مساعد المتاجر إجاباتك وسجل المحادثة مؤقتًا في جلسة المتصفح لتتمكن من إكمالها بعد تحديث الصفحة. عند موافقتك وإرسال الطلب، نخزّن اسمك ورقم واتساب والسوق والعملة وإجابات المشروع والملخص والمحادثة ومصدر الزيارة في Supabase، ويطّلع عليها مديرو لوسيل المصرّح لهم لمتابعة العمل. نحتفظ بطلب المتجر لمدة 12 شهرًا من إنشائه ثم نحذفه آليًا. يمكنك طلب تصحيح بياناتك أو حذفها عبر <Link href="/contact">تواصل معنا</Link>. لا ترسل كلمات مرور أو بيانات بطاقات؛ نحاول حجبها من النص الحر قبل المعالجة.</p><p>الاختيارات الجاهزة تعمل دون إرسالها إلى نموذج ذكاء اصطناعي. عند كتابة نص حر، قد نرسل النص بعد حجبه وإجابات المشروع المختصرة إلى OpenRouter لاستخراج الاحتياجات؛ لا نرسل حقل الاسم أو رقم واتساب المخصّص للتواصل. تبقى الأسئلة الأساسية متاحة عند تعذّر الخدمة. نستخدم Cloudflare Turnstile عند إرسال الطلب للحد من الرسائل الآلية، وقد يعالج بيانات تقنية للمتصفح وفق <a href="https://www.cloudflare.com/privacypolicy/">سياسة خصوصية Cloudflare</a>. أحداث قياس صفحة المتاجر تقتصر على أسماء الخطوات والاختيارات المحددة، ولا تشمل نص المحادثة أو بيانات التواصل.</p></section>
        <section><h2>تخصيص أسئلة الخدمات بالذكاء الاصطناعي</h2><p>يعمل المساعد الذكي تلقائيًا في صفحة طلب الخدمة. عندما ترسل استفسارًا أو إجابة تستدعي متابعة، نرسل إلى OpenRouter اسم الخدمة ورسالتك ومقتطفات من المحادثة وإجاباتك عن المشروع للرد وطرح أسئلة متابعة. لا تُرسل بيانات المحادثة إلى OpenRouter بمجرد فتح الصفحة. نستبعد حقول الاسم والبريد والروابط المخصّصة للمرفقات، ونحاول حجب بيانات الاتصال والروابط الواردة في نص الإجابات. تجنّب إدخال معلومات سرية في الوصف. عند تعذّر رد المساعد، يمكنك إكمال الطلب بالأسئلة الأساسية. راجع <a href="https://openrouter.ai/privacy">سياسة خصوصية OpenRouter</a>.</p></section>
        <section><h2>التواصل الخاص والعلني</h2><p>يمكنك مراسلة فريق التحرير بشكل خاص على waisbouya@gmail.com؛ يعالج مزود البريد عنوان المرسل ومحتوى الرسالة لتوصيلها ومراجعتها. أرسل فقط رابط الدليل والملاحظة العامة، ولا ترسل مستندات أو بيانات حساسة. كما يمكنك إرسال تصحيح عام عن الموقع عبر <a href="https://github.com/walidkalikali02-ux/lusaill-online/issues/new" target="_blank" rel="noopener noreferrer">صفحة البلاغات في مستودع لوسيل على GitHub</a>. البلاغات هناك علنية وقد تتطلب حساب GitHub؛ تجنب تضمين أي بيانات شخصية أو مستندات حساسة. يعالج GitHub معلومات حسابك ونشاطك وفق سياساته، ويمكنك استخدام صفحة <Link href="/contact">تواصل معنا</Link> لتحديد أفضل نوع من الملاحظات.</p></section>
        <section><h2>التحكم والتحديثات</h2><p>يمكنك ترك الموقع دون إنشاء حساب لدينا. لضبط ملفات تعريف الارتباط أو أذونات المواقع الأخرى استخدم إعدادات متصفحك وتحقق من سياسة الخدمة المعنية. إذا تغيرت طريقة عمل الموقع أو أضيفت وسيلة تواصل خاصة، سنراجع هذه الصفحة ونوضح تاريخ تحديثها. للملاحظات المتعلقة بما ننشره، راجع أيضًا <Link href="/editorial-policy">منهج التحرير</Link>.</p></section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </main>
  );
}
