import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageAlternates } from "@/lib/page-alternates";
import { services } from "@/lib/service-orders";
import { formatMoney, pricing } from "@/config/pricing";
import s from "./catalog.module.css";

export const metadata: Metadata = {
  title: "خدمات لوسيل الرقمية",
  description: "خدمات لوسيل الرقمية: إنشاء المتاجر والمواقع، مونتاج الفيديو، ملفات إكسل وتصميم منشورات التواصل. اختر الخدمة وحدّد متطلبات مشروعك.",
  alternates: pageAlternates("/services"),
  openGraph: { title: "خدمات لوسيل الرقمية", description: "من فكرتك إلى مشروع جاهز. اختر الخدمة الرقمية المناسبة وحدّد تفاصيل مشروعك مع فريق لوسيل.", url: "/services", type: "website" },
};

type IconName = "shopping-bag" | "window" | "play" | "table-cells" | "square-3-stack-3d";
const artwork: Record<string, { icon: IconName; image: string; alt: string }> = {
  "website-design": { icon: "window", image: "web", alt: "نموذج توضيحي لموقع شركة بالعربية على شاشة حاسوب" },
  "video-editing": { icon: "play", image: "video", alt: "نموذج توضيحي لمونتاج فيديو ومعالجة المقاطع على شاشة حاسوب" },
  excel: { icon: "table-cells", image: "excel", alt: "نموذج توضيحي لملف إكسل لمتابعة المنتجات والكميات" },
  "social-design": { icon: "square-3-stack-3d", image: "social", alt: "نماذج توضيحية لمنشورات التواصل بهوية بصرية متناسقة" },
};

function ServiceIcon({ name, label }: { name: IconName; label: string }) {
  return <Image src={`/images/services/catalog/icons/${name}.svg`} width={30} height={30} alt={label} aria-hidden="true" unoptimized />;
}

export default function ServicesPage() {
  return <main id="main-content" className={s.root} data-services-catalog>
    <header className={s.hero}>
      <Image className={s.heroImage} src="/images/services/catalog/hero.webp" alt="نماذج توضيحية لمتجر إلكتروني وفيديو وملف إكسل" fill sizes="100vw" preload />
      <div className={s.heroInner}>
        <div className={s.heroCopy}>
          <h1><span>من فكرتك إلى</span><span>مشروع جاهز</span></h1>
          <p>نجمع التصميم والتقنية والمحتوى<br className={s.desktopBreak} /> لتبدأ مشروعك بخطوات واضحة.</p>
          <div className={s.actions}>
            <a className={s.primary} href="#available-services">استكشف الخدمات</a>
            <a className={s.secondary} href="#how-we-work">كيف نعمل</a>
          </div>
        </div>
      </div>
    </header>

    <nav id="available-services" className={s.serviceNav} aria-label="انتقل إلى الخدمة المناسبة">
      <div className={s.navInner}>
        <a href="#store-service"><ServiceIcon name="shopping-bag" label="متاجر لوسيل" /><span>متاجر لوسيل</span></a>
        {services.map(service => <a key={service.slug} href={`#${service.slug}-service`}>
          <ServiceIcon name={(artwork[service.slug] ?? artwork["website-design"]).icon} label={service.name} />
          <span>{service.name}</span>
        </a>)}
      </div>
    </nav>

    <section id="store-service" className={s.featured} aria-labelledby="store-title">
      <div className={s.featureImage}>
        <Image src="/images/services/catalog/store.webp" alt="نموذج توضيحي لمتجر لعرض الأثاث ومنتجات المنزل على شاشة حاسوب" fill sizes="(max-width: 760px) 100vw, 56vw" />
      </div>
      <div className={s.featureCopy}>
        <p className={s.eyebrow}>الخدمة الأبرز</p>
        <h2 id="store-title">متاجر لوسيل</h2>
        <p className={s.featureDescription}>متجر إلكتروني متكامل بهوية احترافية لعرض منتجاتك وبيعها عبر الإنترنت، مع تصميم وتجهيز يراعي احتياجات مشروعك.</p>
        <p className={s.price}>{formatMoney(pricing.packages.launch.annualPrice)} سنويًا</p>
        <div className={s.actions}>
          <Link className={s.primary} href="/services/stores#chat">طلب المتجر</Link>
          <Link className={s.textLink} href="/services/stores">تفاصيل الخدمة</Link>
        </div>
      </div>
    </section>

    <section className={s.otherServices} aria-labelledby="other-services-title">
      <div className={s.sectionHeading}>
        <h2 id="other-services-title">خدمات أخرى لمشروعك</h2>
        <p>حلول رقمية متكاملة تدعم حضورك على الإنترنت وإدارة محتواك وبياناتك.</p>
      </div>
      <div className={s.rows}>
        {services.map(service => {
          const visual = artwork[service.slug] ?? artwork["website-design"];
          return <article className={s.serviceRow} id={`${service.slug}-service`} key={service.slug}>
            <div className={s.rowCopy}>
              <div className={s.rowTitle}><span className={s.iconTile}><ServiceIcon name={visual.icon} label={service.name} /></span><h3>{service.name}</h3></div>
              <p>{service.description}</p>
              {service.price && <p className={s.servicePrice}>{service.price}</p>}
              <div className={s.actions}>
                <Link className={s.primary} href={`/services/request?service=${service.slug}`} aria-label={`ابدأ طلب ${service.name}`}>طلب الخدمة</Link>
                <Link className={s.textLink} href={`/services/${service.slug}`} aria-label={`تفاصيل ${service.name}`}>تفاصيل الخدمة</Link>
              </div>
            </div>
            <div className={s.rowImage}><Image src={`/images/services/catalog/${visual.image}.webp`} alt={visual.alt} fill sizes="(max-width: 760px) 100vw, 42vw" /></div>
          </article>;
        })}
      </div>
      <p className={s.artworkNote}>الصور المعروضة نماذج توضيحية للخدمات.</p>
    </section>

    <section className={s.process} id="how-we-work" aria-labelledby="process-title">
      <div className={s.wrap}>
        <p className={s.eyebrow}>كيف نعمل؟</p>
        <h2 id="process-title">خطوات واضحة لبدء مشروعك</h2>
        <ol className={s.steps}>
          <li><strong>اختر الخدمة</strong><p>ابدأ من الخدمة الأقرب لما تريد إنجازه.</p></li>
          <li><strong>صف مشروعك</strong><p>أخبرنا بمتطلباتك وأضف التفاصيل والمراجع المتاحة.</p></li>
          <li><strong>نراجع التفاصيل</strong><p>يراجع الفريق نطاق العمل والتكلفة والخطوة التالية معك.</p></li>
        </ol>
      </div>
    </section>
  </main>;
}
