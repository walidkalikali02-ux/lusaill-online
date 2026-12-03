/* eslint-disable @next/next/no-img-element -- Next getImageProps supplies optimized responsive images at build time without image component hydration. */
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import { ProjectFrame, getProject } from "@/components/project-frame";
import { StoreTracking } from "@/app/services/stores/store-tracking";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { getImageProps } from "next/image";
import Link from "next/link";
import { services } from "@/lib/service-orders";
import { formatMoney, pricing, pricingFacts } from "@/config/pricing";
import { activeStoreMarket } from "@/config/store-markets";
import { servicesCatalogCopy, type ServicesCatalogCopy } from "@/lib/services-catalog-copy";
import s from "@/app/services/catalog.module.css";

type CatalogService = { slug: string; name: string; description: string; price: string | null };
type Props = { catalogServices: CatalogService[]; storePrice: string; storeIncludes: string; copy: ServicesCatalogCopy; locale: string; measurementId: string | null; images: Record<string, ReturnType<typeof getImageProps>["props"]> };

// Match the existing lightweight stores route: prerender the catalog without
// shipping the App Router runtime or the full service-question definitions.
export const getStaticProps: GetStaticProps<Props> = async () => {
 const facts = pricingFacts();
 const values: Record<string, string> = {
  storePrice: formatMoney(pricing.packages.launch.annualPrice),
  websitePrice: services.find(service => service.slug === "website-design")?.price ?? "بحسب عرض العمل",
  launchDays: String(pricing.packages.launch.deliveryDays),
  marketName: activeStoreMarket.name,
  storeIncludes: facts.includes,
  storeCommission: facts.commission,
 };
 const copy: ServicesCatalogCopy = JSON.parse(JSON.stringify(servicesCatalogCopy), (_key, value) =>
  typeof value === "string" ? value.replace(/\{\{(\w+)\}\}/g, (whole, key: string) => values[key] ?? whole) : value);
 return { props: {
  catalogServices: services.map(({slug, name, description, price}) => ({slug, name, description, price: price ?? null})),
  storePrice: formatMoney(pricing.packages.launch.annualPrice),
  storeIncludes: facts.includes,
  copy,
  locale: activeStoreMarket.locale,
  measurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? null,
  images: JSON.parse(JSON.stringify(Object.fromEntries(["hero", "store", "web", "video", "excel", "social"].map(name => [name, getImageProps({
    src: `/images/services/catalog/${name}.webp`, alt: "", fill: true,
    sizes: name === "hero" ? "100vw" : name === "store" ? "(max-width: 760px) 100vw, 56vw" : "(max-width: 760px) 100vw, 42vw",
    loading: name === "hero" ? "eager" : "lazy",
    ...(name === "hero" ? {fetchPriority: "high" as const} : {}),
  }).props])))),
} }; };

type IconName = "shopping-bag" | "window" | "play" | "table-cells" | "square-3-stack-3d";
const artwork: Record<string, { icon: IconName; image: string; alt: string }> = {
  "website-design": { icon: "window", image: "web", alt: "نموذج توضيحي لموقع شركة بالعربية على شاشة حاسوب" },
  "video-editing": { icon: "play", image: "video", alt: "نموذج توضيحي لمونتاج فيديو ومعالجة المقاطع على شاشة حاسوب" },
  excel: { icon: "table-cells", image: "excel", alt: "نموذج توضيحي لملف إكسل لمتابعة المنتجات والكميات" },
  "social-design": { icon: "square-3-stack-3d", image: "social", alt: "نماذج توضيحية لمنشورات التواصل بهوية بصرية متناسقة" },
};

function ServiceIcon({ name, label }: { name: IconName; label: string }) {
  return <img src={`/images/services/catalog/icons/${name}.svg`} width={30} height={30} alt={label} aria-hidden="true" loading="lazy" decoding="async" />;
}

export default function ServicesPage({catalogServices, storePrice, storeIncludes, copy, locale, measurementId, images}: InferGetStaticPropsType<typeof getStaticProps>) {
  const canonical = absoluteUrl("/services");
  const title = "خدمات لوسيل الرقمية | لوسيل";
  const description = "خدمات لوسيل الرقمية: إنشاء المتاجر والمواقع، مونتاج الفيديو، ملفات إكسل وتصميم منشورات التواصل. اختر الخدمة وحدّد متطلبات مشروعك.";
  const image = absoluteUrl("/images/services/catalog/hero.webp");
  const organization = {"@context":"https://schema.org", "@type":"Organization", "@id":`${siteConfig.url}/#organization`, name:siteConfig.name, url:siteConfig.url, logo:{"@type":"ImageObject",url:absoluteUrl("/icon.svg"),width:64,height:64}, description:siteConfig.description};
  return <><Head>
    <title>{title}</title>
    <link rel="preload" as="image" imageSrcSet={images.hero.srcSet} imageSizes={images.hero.sizes} fetchPriority="high" />
    <meta name="description" content={description} />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="index, follow" />
    <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="referrer" content="origin-when-cross-origin" />
    <meta name="format-detection" content="telephone=no, address=no, email=no" />
    <meta name="application-name" content={siteConfig.name} />
    <meta name="author" content={siteConfig.publisher} />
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
    <meta property="og:image" content={image} />
    <meta property="og:image:width" content="1774" />
    <meta property="og:image:height" content="887" />
    <meta property="og:image:alt" content="نماذج توضيحية لخدمات لوسيل الرقمية" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,"\\u003c")}} />
  </Head><div className={s.frame}><ProjectFrame pathname="/services" project={getProject("/services")!}><main id="main-content" className={s.root} data-services-catalog>
    <header className={s.hero}>
      <img {...images.hero} className={s.heroImage} alt="نماذج توضيحية لمتجر إلكتروني وفيديو وملف إكسل" />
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
        {catalogServices.map(service => <a key={service.slug} href={`#${service.slug}-service`}>
          <ServiceIcon name={(artwork[service.slug] ?? artwork["website-design"]).icon} label={service.name} />
          <span>{service.name}</span>
        </a>)}
      </div>
    </nav>

    <section className={s.introduction} aria-labelledby="why-services-title">
      <div className={s.introHeading}>
        <p className={s.eyebrow}>{copy.introduction.eyebrow}</p>
        <h2 id="why-services-title">{copy.introduction.title}</h2>
        <p>{copy.introduction.description}</p>
        <a className={s.textLink} href="#choose-service">لست متأكدًا من الخدمة المناسبة؟ ابدأ من هدفك</a>
      </div>
      <div className={s.benefits}>
        {copy.introduction.benefits.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
      </div>
    </section>

    <section id="store-service" className={s.featured} aria-labelledby="store-title">
      <div className={s.featureImage}>
        <img {...images.store} alt="نموذج توضيحي لمتجر لعرض الأثاث ومنتجات المنزل على شاشة حاسوب" />
      </div>
      <div className={s.featureCopy}>
        <p className={s.eyebrow}>الخدمة الأبرز</p>
        <h2 id="store-title">متاجر لوسيل</h2>
        <p className={s.featureDescription}>{copy.store.description}</p>
        <p className={s.price}>{storePrice} سنويًا</p>
        <p className={s.priceCaption}>لباقة انطلاق للمتاجر</p>
        <div className={s.actions}>
          <Link className={s.primary} href="/services/stores#chat">طلب المتجر</Link>
          <Link className={s.textLink} href="/services/stores">تفاصيل الخدمة</Link>
        </div>
      </div>
      <div className={s.featureDetails}>
        <p className={s.storeFit}>{copy.store.fit}</p>
        <div className={s.featureColumns}>{copy.store.features.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        <div className={s.storeTerms}>
          <div><h3>اعرف ما يشمله اشتراكك</h3><p>{storeIncludes}</p><p>{copy.store.ownership}</p></div>
          <div><h3>جهّز بداية واضحة لمتجرك</h3><p>{copy.store.preparation}</p><Link className={s.textLink} href="/services/stores#pricing">قارن الباقات وتفاصيل الاشتراك</Link></div>
        </div>
      </div>
    </section>

    <section className={s.otherServices} aria-labelledby="other-services-title">
      <div className={s.sectionHeading}>
        <h2 id="other-services-title">خدمات أخرى لمشروعك</h2>
        <p>من تقديم نشاطك إلى تجهيز محتواك وتنظيم بياناتك؛ اختر العمل الذي يخدم هدفك التالي.</p>
      </div>
      <div className={s.rows}>
        {catalogServices.map(service => {
          const visual = artwork[service.slug] ?? artwork["website-design"];
          const sales = copy.services[service.slug as keyof typeof copy.services] ?? copy.services["website-design"];
          return <article className={s.serviceRow} id={`${service.slug}-service`} key={service.slug}>
            <div className={s.rowCopy}>
              <div className={s.rowTitle}><span className={s.iconTile}><ServiceIcon name={visual.icon} label={service.name} /></span><h3>{service.name}</h3></div>
              <p className={s.valueLine}>{sales.title}</p>
              <p>{sales.description}</p>
              <p className={s.fitNote}>{sales.fit}</p>
              <h4>ما يمكن أن يشمله العمل</h4>
              <ul className={s.deliverables}>{sales.includes.map(item => <li key={item}>{item}</li>)}</ul>
              <div className={s.preparation}><strong>لتجهيز طلب أدق</strong><p>{sales.prepare}</p></div>
              {service.price && <p className={s.servicePrice}>{service.price}</p>}
              <div className={s.actions}>
                <Link className={s.primary} href={`/services/request?service=${service.slug}`} aria-label={`ابدأ طلب ${service.name}`}>{sales.cta}</Link>
                <Link className={s.textLink} href={`/services/${service.slug}`} aria-label={`تفاصيل ${service.name}`}>تفاصيل الخدمة</Link>
              </div>
            </div>
            <div className={s.rowVisual}>
              <div className={s.rowImage}><img {...images[visual.image]} alt={visual.alt} /></div>
              <div className={s.scenario}><strong>مثال لتوضيح الاستخدام</strong><p>{sales.example}</p></div>
            </div>
          </article>;
        })}
      </div>
      <p className={s.artworkNote}>الصور وأمثلة الاستخدام توضيحية. يُحدَّد نطاق كل خدمة وعدد المخرجات واللغات والإضافات وصيغ التسليم في عرض العمل.</p>
    </section>

    <section className={s.chooser} id="choose-service" aria-labelledby="choose-title">
      <div className={s.wrap}>
        <div className={s.sectionHeading}><p className={s.eyebrow}>ابدأ من احتياجك</p><h2 id="choose-title">أي خدمة تقرّبك من هدفك؟</h2><p>لا تحتاج إلى اختيار التقنية أولًا. ابحث عن المهمة التي تريد إنجازها، ثم راجع تفاصيل الحل المناسب.</p></div>
        <ul className={s.choiceList}>{copy.chooser.map(item => <li key={item.href}><a href={item.href}><strong>{item.need}</strong><span>{item.reason}</span><b>{item.service}</b></a></li>)}</ul>
      </div>
    </section>

    <section className={s.clarity} aria-labelledby="clarity-title">
      <div className={s.wrap}>
        <div className={s.sectionHeading}><p className={s.eyebrow}>اتفاق واضح من البداية</p><h2 id="clarity-title">اعرف ما ستطلبه وما ستستلمه</h2><p>هذه التفاصيل تساعدك على تقييم العرض على أساس ما يحتاجه مشروعك فعلًا.</p></div>
        <div className={s.clarityColumns}>{copy.clarity.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div>
    </section>

    <section className={s.process} id="how-we-work" aria-labelledby="process-title">
      <div className={s.wrap}>
        <p className={s.eyebrow}>كيف نعمل؟</p>
        <h2 id="process-title">خطوات واضحة لبدء مشروعك</h2>
        <ol className={s.steps}>
          {copy.process.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
        </ol>
      </div>
    </section>

    <section className={s.faq} aria-labelledby="faq-title">
      <div className={s.faqHeading}><p className={s.eyebrow}>قبل أن تبدأ</p><h2 id="faq-title">إجابات تساعدك على اتخاذ القرار</h2><p>التكلفة، والمدة، والمواد المطلوبة، والفرق بين الخدمات.</p></div>
      <div className={s.questions}>{copy.faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </section>

    <section className={s.closing} aria-labelledby="closing-title">
      <div className={s.wrap}><p className={s.eyebrow}>من الفكرة إلى الخطوة التالية</p><h2 id="closing-title">{copy.closing.title}</h2><p>{copy.closing.text}</p><div className={s.actions}><Link className={s.primary} href="/services/stores#chat">ابدأ طلب متجرك</Link><a className={s.secondary} href="#choose-service">اختر خدمة أخرى</a></div><p className={s.closingNote}>{copy.closing.note}</p></div>
    </section>
  </main></ProjectFrame></div><StoreTracking measurementId={measurementId ?? undefined} /></>;
}
