import { Fragment } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site-config";
import { KhayatHeader, KhayatInquiry, ProductTour } from "./interactive";
import { khayat, khayatContactUrl } from "./content";
import "./alkhayat.css";

export const metadata: Metadata = {
  title: khayat.title,
  description: khayat.description,
  alternates: { canonical: absoluteUrl(khayat.path), languages: { ar: absoluteUrl(khayat.path), "x-default": absoluteUrl(khayat.path) } },
  category: "business software",
  openGraph: { type: "website", locale: "ar_QA", title: khayat.title, description: khayat.description, url: khayat.path, images: [{ url: absoluteUrl("/images/alkhayat-social.png"), width: 1200, height: 630, alt: "الخياط — كل تفصيلة في مكانها" }] },
  twitter: { card: "summary_large_image", title: khayat.title, description: khayat.description, images: [absoluteUrl("/images/alkhayat-social.png")] },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": absoluteUrl(khayat.path) + "#webpage", url: absoluteUrl(khayat.path), name: khayat.title, description: khayat.description, inLanguage: "ar", about: { "@id": absoluteUrl(khayat.path) + "#software" }, breadcrumb: { "@id": absoluteUrl(khayat.path) + "#breadcrumb" } },
    { "@type": "SoftwareApplication", "@id": absoluteUrl(khayat.path) + "#software", name: khayat.name, url: absoluteUrl(khayat.path), applicationCategory: "BusinessApplication", operatingSystem: "Web browser", inLanguage: "ar", description: khayat.description, featureList: ["إدارة العملاء والمقاسات", "متابعة الطلبات والمعمل", "الفواتير وإقفال اليومية", "إدارة الفروع والصلاحيات"] },
    { "@type": "BreadcrumbList", "@id": absoluteUrl(khayat.path) + "#breadcrumb", itemListElement: [ { "@type": "ListItem", position: 1, name: "لوسيل", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "برنامج الخياط", item: absoluteUrl(khayat.path) } ] },
  ],
};

export default function KhayatPage() {
  return <>
<div id="kh-landing" className="kh-page" dir="rtl" lang="ar">
  <svg className="kh-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
    <symbol id="kh-scissors" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.5 7.5 12 13M8.5 16.5 20.5 3M13 11l-3-3"/></symbol>
    <symbol id="kh-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></symbol>
    <symbol id="kh-shirt" viewBox="0 0 24 24"><path d="m8 3-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4c0 4-8 4-8 0Z"/></symbol>
    <symbol id="kh-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></symbol>
    <symbol id="kh-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="kh-wallet" viewBox="0 0 24 24"><path d="M20 8H5a2 2 0 0 1 0-4h13v4M4 8v10a2 2 0 0 0 2 2h14V8m0 4h-5v4h5"/><path d="M17 14h.01"/></symbol>
    <symbol id="kh-ruler" viewBox="0 0 24 24"><path d="m3 16 13-13 5 5L8 21Zm5-5 2 2m2-6 2 2m2-6 2 2"/></symbol>
    <symbol id="kh-users" viewBox="0 0 24 24"><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3"/></symbol>
    <symbol id="kh-branches" viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="6" rx="1.5"/><rect x="2" y="16" width="7" height="6" rx="1.5"/><rect x="15" y="16" width="7" height="6" rx="1.5"/><path d="M12 8v4M5 16v-4h14v4"/></symbol>
    <symbol id="kh-chart" viewBox="0 0 24 24"><path d="M4 3v17h17M9 16v-5m5 5V7m5 9V3"/></symbol>
    <symbol id="kh-phone" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/></symbol>
    <symbol id="kh-qr" viewBox="0 0 24 24"><path d="M3 3h6v6H3Zm12 0h6v6h-6ZM3 15h6v6H3Zm12 0h2v2h-2Zm4 0h2v6h-6v-2"/></symbol>
    <symbol id="kh-whatsapp" viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.6-4.7A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 7c0 5 3 8 8 8l1-2-3-1-1 1-2-2 1-1-1-3Z"/></symbol>
    <symbol id="kh-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="kh-lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/></symbol>
    <symbol id="kh-spark" viewBox="0 0 24 24"><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/></symbol>
    <symbol id="kh-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h5"/></symbol>
  </defs></svg>

  <KhayatHeader />

  <main id="main-content">
    <section className="kh-hero" id="kh-top" aria-labelledby="kh-hero-title">
      <div className="kh-shell kh-hero-grid">
        <div className="kh-hero-copy">
          <p className="kh-eyebrow"><span className="kh-mini-line"></span> برنامج إدارة محلات الخياطة</p>
          <h1 id="kh-hero-title">تفصيلك بإتقان.<br />وإدارة محلك <span className="kh-gold-text">على المقاس.</span></h1>
          <p className="kh-hero-description">من أول مقاس لآخر تسليم، خلّ كل طلب واضح، وكل حساب مضبوط. «الخياط» يجمع عملاءك ومقاساتهم وطلباتك ومعملك وحساباتك في نظام واحد، تتابعه من جوالك.</p>
          <div className="kh-actions"><a className="kh-btn kh-btn-gold" href="#kh-contact">اطلب تجربة البرنامج<svg aria-hidden="true"><use href="#kh-whatsapp"/></svg></a><a className="kh-demo-link" href="#kh-demo"><span className="kh-play" aria-hidden="true">▶</span>شوفه على أرض الواقع</a></div>
          <ul className="kh-hero-assurances"><li><svg aria-hidden="true"><use href="#kh-check"/></svg>يعمل من المتصفح</li><li><svg aria-hidden="true"><use href="#kh-check"/></svg>على الجوال والكمبيوتر</li><li><svg aria-hidden="true"><use href="#kh-check"/></svg>مصمم لطبيعة شغلك</li></ul>
          <div className="kh-hero-footnote"><span className="kh-tiny-scissors"><svg aria-hidden="true"><use href="#kh-scissors"/></svg></span>وقتك للتفصيل. والترتيب على الخياط.</div>
        </div>

        <div className="kh-product-scene" aria-label="تصور توضيحي للوحة إدارة الخياط">
          <div className="kh-scene-orbit" aria-hidden="true"></div><div className="kh-scene-dash" aria-hidden="true"></div>
          <div className="kh-dashboard">
            <div className="kh-window-bar"><span className="kh-window-title">الخياط / لوحة التحكم</span><span className="kh-window-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
            <div className="kh-dashboard-layout">
              <aside className="kh-app-sidebar" aria-hidden="true"><span className="kh-app-logo"><svg aria-hidden="true"><use href="#kh-scissors"/></svg><b>الخياط</b></span><span className="kh-app-nav active"><svg aria-hidden="true"><use href="#kh-grid"/></svg>نظرة عامة</span><span className="kh-app-nav"><svg aria-hidden="true"><use href="#kh-file"/></svg>الطلبات</span><span className="kh-app-nav"><svg aria-hidden="true"><use href="#kh-users"/></svg>العملاء</span><span className="kh-app-nav"><svg aria-hidden="true"><use href="#kh-shirt"/></svg>المعمل</span><span className="kh-app-nav"><svg aria-hidden="true"><use href="#kh-wallet"/></svg>الحسابات</span><div className="kh-sidebar-bottom"><span>الفرع الرئيسي</span><span className="kh-sidebar-avatar">ع</span></div></aside>
              <div className="kh-app-main">
                <div className="kh-app-heading"><div><small>صباح الخير، يومك مرتب</small><h2>نظرة على محلك</h2></div><span className="kh-app-tag">عرض توضيحي</span></div>
                <div className="kh-app-stats"><div><span className="kh-stat-icon gold"><svg aria-hidden="true"><use href="#kh-wallet"/></svg></span><small>إيرادات اليوم</small><strong>6,530 <em>ر.ق</em></strong></div><div><span className="kh-stat-icon blue"><svg aria-hidden="true"><use href="#kh-file"/></svg></span><small>طلبات قيد التنفيذ</small><strong>26</strong></div><div><span className="kh-stat-icon green"><svg aria-hidden="true"><use href="#kh-check"/></svg></span><small>جاهز للتسليم</small><strong>07</strong></div></div>
                <div className="kh-app-orders"><div className="kh-app-section-title"><strong>طلبات تحتاج متابعتك</strong><span>اليوم</span></div><div className="kh-order-row"><span className="kh-customer-avatar">س</span><div><b>سالم المري</b><small>ثوب رجالي · قطعتان</small></div><span className="kh-status green">جاهز للتسليم</span></div><div className="kh-order-row"><span className="kh-customer-avatar peach">خ</span><div><b>خالد العلي</b><small>ثوب رجالي · ٣ قطع</small></div><span className="kh-status gold">في الخياطة</span></div><div className="kh-order-row"><span className="kh-customer-avatar blue">م</span><div><b>محمد الكعبي</b><small>تعديل مقاس · قطعة</small></div><span className="kh-status blue">قيد القص</span></div></div>
                <div className="kh-week-chart"><div><b>الشغل واضح. والقرار أسهل.</b><small>متابعة الطلبات من مكان واحد</small></div><div className="kh-chart-bars" aria-hidden="true"><i style={{height: "35%"}}></i><i style={{height: "57%"}}></i><i style={{height: "43%"}}></i><i style={{height: "78%"}}></i><i style={{height: "65%"}}></i><i style={{height: "95%"}}></i><i style={{height: "81%"}}></i></div></div>
              </div>
            </div>
          </div>
          <div className="kh-floating kh-float-order"><span className="kh-float-check"><svg aria-hidden="true"><use href="#kh-check"/></svg></span><div><b>طلب جاهز. عميل على الموعد.</b><small>من المعمل إلى التسليم، كل خطوة واضحة</small></div></div>
          <div className="kh-floating kh-float-measure"><svg aria-hidden="true"><use href="#kh-ruler"/></svg><div><small>مقاسات محفوظة</small><b>للطلب الجاي أيضًا</b></div><span className="kh-measure-dashes" aria-hidden="true"></span></div>
          <span className="kh-scene-caption">تصور توضيحي للواجهات والبيانات</span>
        </div>
      </div>
    </section>

    <div className="kh-fit-strip"><div className="kh-shell"><span>على مقاس شغلك</span><span>تفصيل رجالي</span><i></i><span>ثياب وجلابيات</span><i></i><span>تعديلات وإصلاحات</span><i></i><span>محل واحد أو عدة فروع</span></div></div>

    <section className="kh-section kh-problem" id="kh-features" aria-labelledby="kh-problem-title">
      <div className="kh-shell">
        <div className="kh-section-intro kh-intro-split"><div><p className="kh-eyebrow">خلّ يومك أوضح، وتفاصيلك مرتبة</p><h2 id="kh-problem-title">شغلك يكبر.<br />والتفاصيل <span className="kh-gold-text">تفضل تحت عينك.</span></h2></div><p>الدفتر في مكان، المقاسات في مكان، ومتابعة الطلبات على الواتساب. الخياط يجمع التفاصيل، لتدير يومك بصورة أوضح.</p></div>
        <div className="kh-problem-grid">
          <article className="kh-problem-card"><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-ruler"/></svg></span><p className="kh-problem-before">«مقاس العميل وين؟»</p><h3>كل مقاس له ملف.</h3><p>ملف للعميل ومقاساته وتفاصيله، ترجع له وقت الطلب بدل البحث من جديد.</p><span className="kh-outcome"><svg aria-hidden="true"><use href="#kh-check"/></svg>مقاسات محفوظة وواضحة</span></article>
          <article className="kh-problem-card"><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-shirt"/></svg></span><p className="kh-problem-before">«الطلب وصل لأي مرحلة؟»</p><h3>كل قطعة لها مسار.</h3><p>من القص للخياطة والفحص، تعرف حالة كل قطعة ومكانها بين المحل والمعمل.</p><span className="kh-outcome"><svg aria-hidden="true"><use href="#kh-check"/></svg>متابعة من الطلب للتسليم</span></article>
          <article className="kh-problem-card"><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-wallet"/></svg></span><p className="kh-problem-before">«وحسابات اليوم؟»</p><h3>كل دفعة لها حساب.</h3><p>المدفوع والمتبقي والكاش والشبكة، قدامك في يومية تجمع حركة محلك.</p><span className="kh-outcome"><svg aria-hidden="true"><use href="#kh-check"/></svg>إقفال يوم بصورة أوضح</span></article>
        </div>
      </div>
    </section>

    <section className="kh-section kh-demo-section" id="kh-demo" aria-labelledby="kh-demo-title">
      <div className="kh-shell">
        <div className="kh-center-intro"><p className="kh-eyebrow">من الاستقبال إلى التسليم</p><h2 id="kh-demo-title">شوف يوم محلك، <span className="kh-gold-text">وهو ماشي بنظام.</span></h2><p>اختار خطوة وشوف كيف تتجمع التفاصيل في مكان واحد.</p></div>
        <ProductTour panels={[
<Fragment key="orders">
              <div className="kh-demo-panel-head"><span className="kh-demo-breadcrumb">الطلبات / تفاصيل الطلب</span><span className="kh-status gold">قيد التنفيذ</span></div>
              <div className="kh-demo-title-row"><div><small>تفاصيل مرتبطة ببعض</small><h3>طلب سالم المري</h3></div><span className="kh-order-id">#1048</span></div>
              <div className="kh-demo-detail-grid"><div><small>نوع التفصيل</small><b>ثوب رجالي</b></div><div><small>عدد القطع</small><b>قطعتان</b></div><div><small>موعد التسليم</small><b>الخميس، ١٧ ديسمبر</b></div><div><small>الفرع</small><b>الفرع الرئيسي</b></div></div>
              <div className="kh-demo-payment"><span>إجمالي الطلب<strong>600 <small>ر.ق</small></strong></span><span>المدفوع<strong>200 <small>ر.ق</small></strong></span><span className="kh-payment-remaining">المتبقي<strong>400 <small>ر.ق</small></strong></span></div>
              <p className="kh-demo-bottom"><svg aria-hidden="true"><use href="#kh-check"/></svg>بيانات العميل والمقاسات والحساب، في طلب واحد.</p>
            </Fragment>,
<Fragment key="measure">
              <div className="kh-demo-panel-head"><span className="kh-demo-breadcrumb">العملاء / سالم المري / المقاسات</span><span className="kh-status green">محفوظ</span></div>
              <h3>المقاس واضح على الثوب نفسه.</h3><div className="kh-thobe-scene"><svg className="kh-thobe" viewBox="0 0 260 290" role="img" aria-label="رسم ثوب توضيحي مع المقاسات"><defs><linearGradient id="kh-thobe-fill" x1="0" x2="1"><stop stopColor="#e9edf5"/><stop offset=".5" stopColor="#fff"/><stop offset="1" stopColor="#e3e8f0"/></linearGradient></defs><path d="m103 30-36 15-41 72 31 21 26-42-9 168h112l-9-168 26 42 31-21-41-72-36-15" fill="url(#kh-thobe-fill)" stroke="#c8cfdd" strokeWidth="1.5"/><path d="m103 30 8-15h38l8 15-15 20h-24Z" fill="#fff" stroke="#c8cfdd"/><path d="m111 15 19 15 19-15m-19 15v233m0-210h15v40h-15m-32-34 6 203m58-203-6 203" fill="none" stroke="#d6dce6"/><path d="M92 65h76m-82 39h88m-111 33 16-29" stroke="#bf9141" strokeWidth="1.5" strokeDasharray="4 4"/><circle cx="130" cy="64" r="3" fill="#bf9141"/></svg><span className="kh-dimension kh-dim-length">الطول<b>148 سم</b></span><span className="kh-dimension kh-dim-shoulder">الكتف<b>46 سم</b></span><span className="kh-dimension kh-dim-sleeve">الكم<b>61 سم</b></span></div>
              <p className="kh-demo-bottom"><svg aria-hidden="true"><use href="#kh-check"/></svg>ارجع لمقاسات العميل مع كل طلب جديد.</p>
            </Fragment>,
<Fragment key="workshop">
              <div className="kh-demo-panel-head"><span className="kh-demo-breadcrumb">المعمل / متابعة القطع</span><span className="kh-status blue">الطلب #1048</span></div><h3>تعرف القطعة فين، بدون مكالمة.</h3>
              <div className="kh-workflow-stages"><span className="done"><svg aria-hidden="true"><use href="#kh-check"/></svg>القص</span><i></i><span className="current"><svg aria-hidden="true"><use href="#kh-scissors"/></svg>الخياطة</span><i></i><span><svg aria-hidden="true"><use href="#kh-shirt"/></svg>الكي والفحص</span><i></i><span><svg aria-hidden="true"><use href="#kh-check"/></svg>جاهز</span></div>
              <div className="kh-piece-card"><div className="kh-piece-icon"><svg aria-hidden="true"><use href="#kh-shirt"/></svg></div><div><h4>ثوب سالم المري</h4><p>القطعة ١ من ٢ · الخياط: أحمد</p><span className="kh-status gold">في الخياطة</span></div><svg aria-hidden="true" className="kh-qr-large"><use href="#kh-qr"/></svg></div>
              <p className="kh-demo-bottom"><svg aria-hidden="true"><use href="#kh-qr"/></svg>ملصق QR يربط القطعة بطلبها ومرحلتها.</p>
            </Fragment>,
<Fragment key="cash">
              <div className="kh-demo-panel-head"><span className="kh-demo-breadcrumb">الحسابات / إقفال اليومية</span><span className="kh-status green">يومية منظمة</span></div><h3>نهاية اليوم، وحساباتك مجتمعة.</h3>
              <div className="kh-cash-summary"><div><svg aria-hidden="true"><use href="#kh-wallet"/></svg><small>نقدي</small><b>2,350 <em>ر.ق</em></b></div><div><svg aria-hidden="true"><use href="#kh-wallet"/></svg><small>شبكة</small><b>4,180 <em>ر.ق</em></b></div></div><div className="kh-cash-total"><span>إجمالي اليوم</span><b>6,530 <small>ر.ق</small></b></div><div className="kh-cash-footer"><span><svg aria-hidden="true"><use href="#kh-check"/></svg>حركة الدفع مسجلة</span><span><svg aria-hidden="true"><use href="#kh-file"/></svg>تصدير Excel</span></div>
              <p className="kh-demo-bottom"><svg aria-hidden="true"><use href="#kh-check"/></svg>راجع المدفوعات والمتبقي قبل إقفال يومك.</p>
            </Fragment>
]} />
        <p className="kh-demo-disclaimer">الواجهات والأسماء والأرقام في المعاينة أمثلة توضيحية، وقد يختلف شكل البرنامج الفعلي.</p>
      </div>
    </section>

    <section className="kh-section kh-benefit-section" aria-labelledby="kh-benefits-title"><div className="kh-shell">
      <div className="kh-center-intro"><p className="kh-eyebrow">نظام واحد، صورة كاملة</p><h2 id="kh-benefits-title">اهتم بالشغل الحلو.<br /><span className="kh-gold-text">وخلي التفاصيل مترتبة.</span></h2></div>
      <div className="kh-bento">
        <article className="kh-bento-card kh-bento-wide kh-bento-dark"><div className="kh-bento-content"><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-phone"/></svg></span><p className="kh-eyebrow">معك، حتى وأنت خارج المحل</p><h3>محلك في جوالك.<br />والصورة كلها قدامك.</h3><p>تابع الطلبات والعملاء والمعمل والحسابات من المتصفح على الجوال أو الكمبيوتر. نفس النظام، في المكان اللي يناسبك.</p><ul className="kh-inline-checks"><li><svg aria-hidden="true"><use href="#kh-check"/></svg>بدون تثبيت برنامج</li><li><svg aria-hidden="true"><use href="#kh-check"/></svg>واجهة عربية</li></ul></div><div className="kh-phone-mock" aria-label="مثال توضيحي لواجهة المعمل على الجوال"><div className="kh-phone-notch"></div><div className="kh-phone-title"><b>المعمل</b><svg aria-hidden="true"><use href="#kh-scissors"/></svg></div><div className="kh-scan"><svg aria-hidden="true"><use href="#kh-qr"/></svg>امسح ملصق القطعة</div><div className="kh-phone-tiles"><div className="gold"><svg aria-hidden="true"><use href="#kh-clock"/></svg><b>6</b><span>بانتظار القص</span></div><div className="blue"><svg aria-hidden="true"><use href="#kh-scissors"/></svg><b>4</b><span>قيد القص</span></div><div className="purple"><svg aria-hidden="true"><use href="#kh-shirt"/></svg><b>11</b><span>في الخياطة</span></div><div className="green"><svg aria-hidden="true"><use href="#kh-check"/></svg><b>7</b><span>جاهز للتسليم</span></div></div><div className="kh-phone-caption">كل قطعة في مكانها</div></div></article>
        <article className="kh-bento-card kh-bento-light"><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-whatsapp"/></svg></span><h3>الجاهز يتسلّم.<br />والعميل يتبلّغ.</h3><p>قائمة اتصالات اليوم توضح مين طلبه جاهز ومين لم يستلم، مع تواصل سريع عبر الهاتف أو واتساب.</p><div className="kh-message-preview"><span className="kh-message-top"><svg aria-hidden="true"><use href="#kh-whatsapp"/></svg>رسالة جاهزة للعميل</span><p>السلام عليكم سالم، طلبك جاهز للاستلام. نسعد بزيارتك.</p><span className="kh-message-tick" aria-hidden="true">✓✓</span></div></article>
        <article className="kh-bento-card"><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-branches"/></svg></span><h3>أكثر من فرع؟<br />خلّهم يشتغلوا كفريق.</h3><p>تابع انتقال القطع بين الفروع والمعمل، مع تسجيل الشحنات والاستلام بدل السؤال عن مكان كل قطعة.</p><div className="kh-branch-flow"><span><svg aria-hidden="true"><use href="#kh-branches"/></svg>المحل</span><i></i><span><svg aria-hidden="true"><use href="#kh-scissors"/></svg>المعمل</span><i></i><span><svg aria-hidden="true"><use href="#kh-check"/></svg>التسليم</span></div></article>
        <article className="kh-bento-card"><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-lock"/></svg></span><h3>كل واحد يعرف دوره.<br />وكل صلاحية في مكانها.</h3><p>صلاحيات للمدير والكاشير ومدير المعمل والخياط، عشان كل موظف يوصل للمعلومات اللي تخص شغله.</p><div className="kh-role-chips"><span>المدير</span><span>الكاشير</span><span>مدير المعمل</span><span>الخياط</span></div></article>
      </div>
      <div className="kh-feature-ribbon"><span><svg aria-hidden="true"><use href="#kh-file"/></svg>فواتير جاهزة للطباعة</span><span><svg aria-hidden="true"><use href="#kh-chart"/></svg>تقارير الدخل</span><span><svg aria-hidden="true"><use href="#kh-users"/></svg>حسابات العمال</span><span><svg aria-hidden="true"><use href="#kh-shirt"/></svg>المخزون والأقمشة</span><span><svg aria-hidden="true"><use href="#kh-ruler"/></svg>تعديلات وإصلاحات</span></div>
    </div></section>

    <section className="kh-section kh-comparison-section" aria-labelledby="kh-compare-title"><div className="kh-shell kh-comparison-grid"><div className="kh-comparison-copy"><p className="kh-eyebrow">الفرق في تفاصيل يومك</p><h2 id="kh-compare-title">من «خلّيني أدور»<br />إلى <span className="kh-gold-text">«كل شيء واضح».</span></h2><p>برنامج الخياط يجمع دورة الشغل في مكان واحد؛ عشان يبقى الطلب واضحًا، من تسجيله حتى تسليمه للعميل.</p><a href="#kh-contact" className="kh-text-link">خلّينا نشوف احتياج محلك<svg aria-hidden="true"><use href="#kh-whatsapp"/></svg></a></div><div className="kh-comparison-table-wrap"><table className="kh-comparison-table"><caption className="kh-sr-only">مقارنة إدارة المحل بالدفتر وببرنامج الخياط</caption><thead><tr><th scope="col">التفصيلة</th><th scope="col">بالدفتر والمتابعة اليدوية</th><th scope="col">مع الخياط</th></tr></thead><tbody><tr><th scope="row">مقاسات العميل</th><td>بحث بين الأوراق</td><td><svg aria-hidden="true"><use href="#kh-check"/></svg>ملف مرتبط بالعميل</td></tr><tr><th scope="row">حالة الطلب</th><td>مكالمات وسؤال المعمل</td><td><svg aria-hidden="true"><use href="#kh-check"/></svg>مرحلة كل قطعة واضحة</td></tr><tr><th scope="row">حساب اليوم</th><td>جمع دفعات متفرقة</td><td><svg aria-hidden="true"><use href="#kh-check"/></svg>نقدي وشبكة ومتأخرات</td></tr><tr><th scope="row">الفروع والمعمل</th><td>متابعة كل مكان منفصل</td><td><svg aria-hidden="true"><use href="#kh-check"/></svg>شحنات واستلام مسجل</td></tr><tr><th scope="row">التواصل مع العملاء</th><td>تذكير من الذاكرة</td><td><svg aria-hidden="true"><use href="#kh-check"/></svg>قائمة اتصالات اليوم</td></tr></tbody></table></div></div></section>

    <section className="kh-section kh-plans-section" id="kh-plans" aria-labelledby="kh-plans-title"><div className="kh-shell"><div className="kh-plan-card"><div><p className="kh-eyebrow">على مقاس محلك</p><h2 id="kh-plans-title">ابدأ باحتياجك.<br />واختار الباقة المناسبة لشغلك.</h2><p>محل جديد، معمل مشغول، أو عدة فروع؟ تواصل معنا لتعرف الباقات والأسعار والمزايا المتاحة لكل خطة.</p><a className="kh-btn kh-btn-navy" href="#kh-contact" data-inquiry="الباقات والأسعار">اعرف الباقات والأسعار<svg aria-hidden="true"><use href="#kh-whatsapp"/></svg></a></div><div className="kh-plan-options"><div><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-shirt"/></svg></span><span><b>محل واحد</b><small>رتّب الاستقبال والمقاسات والطلبات</small></span></div><div><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-scissors"/></svg></span><span><b>محل ومعمل</b><small>اربط الطلب بمراحل تنفيذه</small></span></div><div><span className="kh-icon-box"><svg aria-hidden="true"><use href="#kh-branches"/></svg></span><span><b>عدة فروع</b><small>تابع الصورة الكاملة من مكان واحد</small></span></div></div></div></div></section>

    <section className="kh-section kh-faq-section" id="kh-faq" aria-labelledby="kh-faq-title"><div className="kh-shell kh-faq-grid"><div><p className="kh-eyebrow">قبل ما تبدأ</p><h2 id="kh-faq-title">أسئلة في بالك؟<br /><span className="kh-gold-text">خلّينا نوضحها.</span></h2><p>ولأي سؤال عن طبيعة شغلك، تواصل معنا مباشرة.</p><a className="kh-text-link" href={khayatContactUrl} target="_blank" rel="noopener noreferrer">اسألنا على واتساب<svg aria-hidden="true"><use href="#kh-whatsapp"/></svg></a></div><div className="kh-faq-list">
      <details open><summary>هل برنامج الخياط مناسب لمحلي؟<svg aria-hidden="true"><use href="#kh-chevron"/></svg></summary><p>الخياط موجه لمحلات الخياطة والتفصيل والتعديلات، ويساعد في تنظيم بيانات العملاء والمقاسات والطلبات والمعمل والحسابات. اذكر لنا نوع نشاطك وعدد الفروع لتعرف طريقة استخدامه المناسبة لك.</p></details>
      <details><summary>هل أحتاج كمبيوتر أو تثبيت برنامج؟<svg aria-hidden="true"><use href="#kh-chevron"/></svg></summary><p>يعمل البرنامج من المتصفح على الجوال والكمبيوتر، بدون تثبيت برنامج على الجهاز. تحتاج اتصالًا بالإنترنت للوصول إلى النظام.</p></details>
      <details><summary>هل أقدر أتابع المحل وأنا خارجه؟<svg aria-hidden="true"><use href="#kh-chevron"/></svg></summary><p>نعم، تستطيع الدخول من المتصفح ومتابعة المعلومات المتاحة حسب صلاحية حسابك، بما فيها الطلبات والعملاء والمعمل والحسابات.</p></details>
      <details><summary>كيف أتابع القطعة بين المحل والمعمل؟<svg aria-hidden="true"><use href="#kh-chevron"/></svg></summary><p>يرتبط الطلب بقطع ومراحل تنفيذ، مع ملصقات QR للقطع وتسجيل للشحنات والاستلام بين الفروع والمعمل، لتكون حركة الشغل أوضح.</p></details>
      <details><summary>هل الموظف يشوف كل بيانات المحل؟<svg aria-hidden="true"><use href="#kh-chevron"/></svg></summary><p>تختلف الصلاحيات حسب الدور: المدير، الكاشير، مدير المعمل والخياط. تواصل معنا لمراجعة تفاصيل ما يستطيع كل دور عرضه وتعديله.</p></details>
      <details><summary>كيف أعرف الأسعار وأطلب تجربة؟<svg aria-hidden="true"><use href="#kh-chevron"/></svg></summary><p>املأ الطلب أسفل الصفحة أو تواصل عبر واتساب. اذكر عدد الفروع وطبيعة شغلك لتتعرف على الباقات وشروط التجربة قبل الاشتراك.</p></details>
    </div></div></section>

    <section className="kh-contact-section" id="kh-contact" aria-labelledby="kh-contact-title"><div className="kh-shell"><div className="kh-contact-card"><div className="kh-contact-copy"><span className="kh-contact-emblem"><svg aria-hidden="true"><use href="#kh-scissors"/></svg></span><p className="kh-eyebrow">خطوتك الأولى ليوم أرتب</p><h2 id="kh-contact-title">خلّ كل تفصيلة<br /><span className="kh-gold-text">في مكانها.</span></h2><p>احكِ لنا عن محلك. ونوضح لك كيف يناسب الخياط دورة شغلك، من أول عميل لآخر تسليم.</p><a className="kh-contact-number" href={"tel:+" + khayat.whatsapp}><svg aria-hidden="true"><use href="#kh-phone"/></svg><bdi>{khayat.phoneDisplay}</bdi></a><span className="kh-contact-location">تواصل مباشر عبر واتساب</span></div>
      <KhayatInquiry />
    </div></div></section>
  </main>
  <footer className="kh-footer"><div className="kh-shell kh-footer-main"><a className="kh-brand" href="#kh-top"><span className="kh-brand-mark"><svg aria-hidden="true"><use href="#kh-scissors"/></svg></span><span>الخياط<small>كل تفصيلة في مكانها</small></span></a><p>برنامج إدارة محلات الخياطة والتفصيل</p><nav aria-label="روابط التذييل"><a href="#kh-features">المزايا</a><a href="#kh-demo">طريقة العمل</a><a href="#kh-contact">تواصل معنا</a><Link href="/">لوسيل</Link></nav></div><div className="kh-shell kh-footer-bottom"><span>© <span data-year>2026</span> الخياط. جميع الحقوق محفوظة.</span><span>صُمم ليواكب تفاصيل شغلك.</span></div></footer>
  <div className="kh-mobile-cta"><span>يوم أرتب يبدأ بخطوة.</span><a className="kh-btn kh-btn-gold" href="#kh-contact">اطلب تجربة<svg aria-hidden="true"><use href="#kh-whatsapp"/></svg></a></div>
</div>

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
  </>;
}
