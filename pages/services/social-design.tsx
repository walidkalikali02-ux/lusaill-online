/* eslint-disable @next/next/no-img-element -- getImageProps generates optimized image attributes at build time without an image client runtime. */
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";
import { getImageProps } from "next/image";
import { ProjectFrame, getProject } from "@/components/project-frame";
import { StoreTracking } from "@/app/services/stores/store-tracking";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { activeStoreMarket } from "@/config/store-markets";
import { socialDesignCopy, type SocialDesignCopy } from "@/lib/social-design-copy";
import s from "@/app/services/social-design.module.css";

const path = "/services/social-design";
const requestUrl = "/services/request?service=social-design";
type Props = {
  copy: SocialDesignCopy;
  locale: string;
  marketName: string;
  measurementId: string | null;
  images: Record<string, ReturnType<typeof getImageProps>["props"]>;
};

export const getStaticProps: GetStaticProps<Props> = async () => ({ props: {
  copy: socialDesignCopy,
  locale: activeStoreMarket.locale,
  marketName: activeStoreMarket.name,
  measurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? null,
  images: JSON.parse(JSON.stringify(Object.fromEntries([
    ["hero", 1024, 1024], ["launch", 1024, 1024], ["carousel", 1024, 752], ["story", 720, 1280],
  ].map(([name, width, height]) => [name, getImageProps({
    src: `/images/services/social-design/${name}.webp`, alt: "", width: Number(width), height: Number(height),
    sizes: name === "hero" ? "(max-width: 700px) 100vw, (max-width: 1440px) 40vw, 560px" : name === "story" ? "(max-width: 700px) 48vw, 18vw" : "(max-width: 700px) 90vw, 30vw",
    loading: name === "hero" ? "eager" : "lazy",
    ...(name === "hero" ? { fetchPriority: "high" as const } : {}),
  }).props])))),
} });

export default function SocialDesignPage({ copy, locale, marketName, measurementId, images }: InferGetStaticPropsType<typeof getStaticProps>) {
  const canonical = absoluteUrl(path);
  const title = "تصميم منشورات التواصل | منشورات وقصص وإعلانات | لوسيل";
  const description = "تصميم منشورات وشرائح وقصص وإعلانات بهوية علامتك. تعرّف على المخرجات والمقاسات وخطوات العمل، واطلب عرضًا يناسب محتواك ومنصاتك.";
  const organization = { "@context": "https://schema.org", "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg"), width: 64, height: 64 } };
  const service = { "@context": "https://schema.org", "@type": "Service", name: "تصميم منشورات التواصل", serviceType: "تصميم منشورات وشرائح وقصص وإعلانات", description, provider: { "@id": `${siteConfig.url}/#organization` }, areaServed: { "@type": "Place", name: marketName }, url: canonical };
  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "الرئيسية", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "الخدمات", item: absoluteUrl("/services") },
    { "@type": "ListItem", position: 3, name: "تصميم منشورات التواصل", item: canonical },
  ] };

  return <><Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="index, follow" />
    <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="referrer" content="origin-when-cross-origin" />
    <meta name="format-detection" content="telephone=no, address=no, email=no" />
    <link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any" />
    <link rel="canonical" href={canonical} />
    <link rel="alternate" hrefLang={locale} href={canonical} />
    <link rel="alternate" hrefLang="x-default" href={canonical} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={siteConfig.name} />
    <meta property="og:locale" content={locale.replace("-", "_")} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={absoluteUrl("/images/services/social-design/hero.webp")} />
    <meta property="og:image:width" content="1024" />
    <meta property="og:image:height" content="1024" />
    <meta property="og:image:alt" content="نموذج توضيحي لتصميم منشور لمنتج عناية" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={absoluteUrl("/images/services/social-design/hero.webp")} />
    {[organization, service, breadcrumbs].map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
  </Head><div className={s.frame}><ProjectFrame pathname={path} project={getProject(path)!}>
    <main id="main-content" className={s.root} data-social-design>
      <header className={`${s.wrap} ${s.hero}`}>
        <div className={s.heroCopy}>
          <nav className={s.breadcrumb} aria-label="مسار التصفح"><Link href="/services">الخدمات</Link><span aria-hidden="true">/</span><span aria-current="page">تصميم منشورات التواصل</span></nav>
          <h1>تصميم واضح.<br />حضور يُشبه علامتك.</h1>
          <p className={s.lead}>منشورات وقصص وإعلانات توضّح فكرتك، وتحافظ على هويتك، وتوجّه عميلك للخطوة التالية.</p>
          <div className={s.actions}><Link href={requestUrl} className={s.primary}>ابدأ طلب التصميم</Link><a className={s.textLink} href="#deliverables">ما الذي تحصل عليه؟</a></div>
        </div>
        <figure className={s.heroVisual}><img {...images.hero} alt="نموذج منشور لمنتج عناية: عبوة بلون كريمي وعنوان عناية تبدأ بالتفاصيل" /><figcaption>نموذج توضيحي لمنشور على وسائل التواصل</figcaption></figure>
      </header>

      <nav className={`${s.wrap} ${s.sectionNav}`} aria-label="أشكال التصميم"><a href="#examples">منشورات</a><span aria-hidden="true">/</span><a href="#examples">شرائح</a><span aria-hidden="true">/</span><a href="#examples">قصص</a><span aria-hidden="true">/</span><a href="#deliverables">إعلانات</a></nav>

      <section className={`${s.wrap} ${s.examples}`} id="examples" aria-labelledby="examples-title">
        <h2 id="examples-title">فكرة واحدة، بأشكال تخدم هدفك</h2>
        <div className={s.gallery}>{copy.examples.map(item => <figure key={item.image}>
          <div className={`${s.exampleImage} ${item.image === "story" ? s.story : ""}`}><img {...images[item.image]} alt={item.alt} /></div>
          <figcaption><h3>{item.title}</h3><p>{item.copy}</p></figcaption>
        </figure>)}</div>
        <p className={s.caption}>الصور أمثلة توضيحية للخدمة، وليست أعمالًا لعملاء أو نتائج لحملات فعلية.</p>
      </section>

      <section className={`${s.wrap} ${s.benefits}`} aria-labelledby="benefits-title">
        <h2 id="benefits-title">ما الذي يجعل<br className={s.desktopBreak} /> المنشور أسهل<br className={s.desktopBreak} /> في الفهم؟</h2>
        <dl className={s.benefitList}>{copy.benefits.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
      </section>

      <section className={`${s.wrap} ${s.deliverables}`} id="deliverables" aria-labelledby="deliverables-title">
        <h2 id="deliverables-title">ماذا تستلم؟</h2>
        <dl className={s.deliverableList}>{copy.deliverables.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
      </section>

      <section className={s.process} id="how-it-works" aria-labelledby="process-title"><div className={s.wrap}>
        <h2 id="process-title">من الفكرة إلى النشر، بخطوات واضحة</h2>
        <ol className={s.steps}>{copy.steps.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
      </div></section>

      <section className={`${s.wrap} ${s.pricing}`} id="pricing" aria-labelledby="pricing-title">
        <div><h2 id="pricing-title">السعر يبدأ من نطاق واضح</h2><p>يتحدّد العرض بحسب عدد الأفكار والتصاميم والشرائح، والمقاسات واللغات المطلوبة، ومدى جاهزية النصوص والصور. النسخ الإضافية والقوالب القابلة للتعديل تُحدّد ضمن نطاق الطلب.</p><p>شارك ما تعرفه الآن، حتى لو لم تكن كل المواد جاهزة. يراجع الفريق التفاصيل معك لتحديد العمل والتكلفة والموعد والمراجعات قبل البدء.</p><Link href={requestUrl} className={s.primary}>أرسل تفاصيل مشروعك</Link></div>
        <div className={s.preparation}><h3>لتجهيز طلبك، حدّد:</h3><ul>{copy.preparation.map(item => <li key={item}>{item}</li>)}</ul><p>لا تحتاج إلى إعداد ملف عرض كامل؛ نموذج الطلب يساعدك على ترتيب التفاصيل.</p></div>
      </section>

      <section className={`${s.wrap} ${s.faq}`} id="faq" aria-labelledby="faq-title"><h2 id="faq-title">الأسئلة الشائعة</h2>{copy.faq.map(([question, answer]) => <details key={question}><summary>{question}<img src="/images/services/social-design/chevron-down.svg" width={18} height={18} alt="" aria-hidden="true" /></summary><p>{answer}</p></details>)}</section>

      <section className={`${s.wrap} ${s.finalCta}`} aria-labelledby="final-title"><h2 id="final-title">عندك فكرة؟ خلّينا نعطيها شكلًا واضحًا.</h2><Link href={requestUrl} className={s.primary}>ابدأ طلب التصميم</Link><Link href="/services#available-services" className={s.backLink}>استكشف خدمات لوسيل الأخرى</Link></section>
    </main>
  </ProjectFrame></div><StoreTracking measurementId={measurementId ?? undefined} /></>;
}
