"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { khayat } from "./content";

function Icon({ name, className }: { name: string; className?: string }) {
  return <svg className={className} aria-hidden="true"><use href={`#kh-${name}`} /></svg>;
}

const links = [
  ["#kh-features", "ليه الخياط؟"],
  ["#kh-demo", "كيف يعمل"],
  ["#kh-plans", "الباقات"],
  ["#kh-faq", "الأسئلة الشائعة"],
];

export function KhayatHeader() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  function onEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuRef.current?.focus();
    }
  }
  return <header className="kh-header" onKeyDown={onEscape}>
    <div className="kh-shell kh-header-inner">
      <a className="kh-brand" href="#kh-top" aria-label="الخياط — أول الصفحة"><span className="kh-brand-mark"><Icon name="scissors" /></span><span>الخياط<small>كل تفصيلة في مكانها</small></span></a>
      <nav className={`kh-nav${open ? " kh-nav-open" : ""}`} aria-label="التنقل الرئيسي" id="kh-nav">
        {links.map(([href, label]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="kh-btn kh-btn-navy kh-header-cta" href="#kh-contact">اطلب تجربة</a>
      <button ref={menuRef} className="kh-menu-toggle" type="button" aria-expanded={open} aria-controls="kh-nav" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setOpen(!open)}><span /><span /><span /></button>
    </div>
  </header>;
}

const tourSteps = [
  { id: "orders", icon: "file", label: "سجّل الطلب", detail: "العميل، الموعد والحساب" },
  { id: "measure", icon: "ruler", label: "احفظ المقاسات", detail: "تفاصيل العميل على رسم الثوب" },
  { id: "workshop", icon: "scissors", label: "تابع المعمل", detail: "كل قطعة في مرحلتها" },
  { id: "cash", icon: "wallet", label: "سلّم واقفل يومك", detail: "طلباتك ومدفوعاتك قدامك" },
];

export function ProductTour({ panels }: { panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | undefined;
    // The tab list is vertical on desktop and a two-column grid on mobile.
    if (event.key === "ArrowDown" || event.key === "ArrowLeft") next = (index + 1) % tourSteps.length;
    if (event.key === "ArrowUp" || event.key === "ArrowRight") next = (index + tourSteps.length - 1) % tourSteps.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tourSteps.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }
  return <div className="kh-demo-workspace">
    <div className="kh-demo-tabs" role="tablist" aria-label="خطوات إدارة محل الخياطة" aria-orientation="vertical">
      {tourSteps.map((step, index) => <button key={step.id} ref={element => { tabRefs.current[index] = element; }} type="button" role="tab" id={`kh-tab-${step.id}`} aria-controls={`kh-panel-${step.id}`} aria-selected={index === active} tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => changeTab(event, index)}>
        <span className="kh-tab-icon"><Icon name={step.icon} /></span><span><b>{step.label}</b><small>{step.detail}</small></span><Icon name="check" className="kh-tab-check" />
      </button>)}
    </div>
    <div className="kh-demo-stage"><span className="kh-demo-label">معاينة تفاعلية توضيحية</span>
      {tourSteps.map((step, index) => <div key={step.id} className="kh-demo-panel" role="tabpanel" id={`kh-panel-${step.id}`} aria-labelledby={`kh-tab-${step.id}`} tabIndex={0} hidden={active !== index}>{panels[index]}</div>)}
    </div>
  </div>;
}

export function KhayatInquiry() {
  const [shop, setShop] = useState("");
  const [branches, setBranches] = useState("محل واحد");
  const [inquiry, setInquiry] = useState("تجربة البرنامج");
  const message = [
    "السلام عليكم، أتواصل من صفحة برنامج الخياط على لوسيل.",
    `أرغب في معرفة تفاصيل: ${inquiry}.`,
    shop.trim() ? `اسم المحل: ${shop.trim()}` : "",
    `النشاط: ${branches}.`,
  ].filter(Boolean).join("\n");

  return <form className="kh-inquiry-form" action={`https://wa.me/${khayat.whatsapp}`} method="get" target="_blank" rel="noopener noreferrer">
    <h3>خلّينا نتعرّف على شغلك</h3><p>تفاصيل بسيطة لطلب تجربة أو عرض مناسب.</p>
    <div className="kh-field"><label htmlFor="kh-shop">اسم المحل <span>(اختياري)</span></label><input type="text" id="kh-shop" value={shop} onChange={event => setShop(event.target.value)} maxLength={100} autoComplete="organization" placeholder="مثال: خياطة الأناقة" /></div>
    <div className="kh-field-row">
      <div className="kh-field"><label htmlFor="kh-shop-size">عدد الفروع</label><select id="kh-shop-size" value={branches} onChange={event => setBranches(event.target.value)}><option>محل واحد</option><option>فرعان</option><option>٣ فروع أو أكثر</option><option>معمل خياطة</option></select><Icon name="chevron" className="kh-select-chevron" /></div>
      <div className="kh-field"><label htmlFor="kh-inquiry">مهتم بـ</label><select id="kh-inquiry" value={inquiry} onChange={event => setInquiry(event.target.value)}><option>تجربة البرنامج</option><option>الباقات والأسعار</option><option>إدارة عدة فروع</option></select><Icon name="chevron" className="kh-select-chevron" /></div>
    </div>
    <input type="hidden" name="text" value={message} />
    <output className="kh-request-preview" aria-live="polite">طلبك: {inquiry} · {branches}</output>
    <button className="kh-btn kh-btn-gold kh-form-submit" type="submit">اطلب التفاصيل عبر واتساب<Icon name="whatsapp" /></button>
    <p className="kh-form-note">يفتح واتساب برسالة جاهزة تراجعها وترسلها بنفسك. لا تُحفظ بيانات النموذج على هذه الصفحة.</p>
  </form>;
}
