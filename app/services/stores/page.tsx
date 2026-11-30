import type { Metadata } from "next";
import {getStoreCopy} from "@/lib/store-copy";
import {activeStoreMarket,enabledStoreMarkets,storeMarkets} from "@/config/store-markets";
const copy=getStoreCopy();
import { interpolatePricing as text } from "@/config/pricing";
import { StoreChat } from "./store-chat";
import { SavingsCalculator } from "./savings-calculator";
import { LandingInteractions } from "./landing-interactions";
import s from "./stores.module.css";
import {pageAlternates} from "@/lib/page-alternates";
const alternates=pageAlternates("/services/stores");

export const metadata: Metadata = {
 title: { absolute: text(copy.meta_title) }, description: text(copy.meta_description),
 alternates: {...alternates,languages:{[activeStoreMarket.locale]:alternates.canonical,"x-default":alternates.canonical}},
 openGraph: { locale:activeStoreMarket.locale.replace("-","_"),title: text(copy.meta_title), description: text(copy.meta_description), url: "/services/stores", type: "website", images: [{ url: "/services/stores/opengraph-image", width: 1200, height: 630 }] },
 twitter: { card: "summary_large_image", title: text(copy.meta_title), description: text(copy.meta_description), images: ["/services/stores/opengraph-image"] },
};

export default function StoresPage() {
 const schema = { "@context": "https://schema.org", "@graph": [
  { "@type": "Service", name: "متاجر لوسيل", url: "https://www.lusaill.online/services/stores", serviceType: "إنشاء وإدارة المتاجر الإلكترونية", provider: { "@id": "https://www.lusaill.online/#organization" }, areaServed: enabledStoreMarkets().map(id=>storeMarkets[id].countryCode) },
  { "@type": "FAQPage", mainEntity: copy.faq.map(item => ({ "@type": "Question", name: text(item.question), acceptedAnswer: { "@type": "Answer", text: text(item.answer) } })) }
 ] };
 return <main id="main-content" data-stores-landing className={s.root}>
<header className={[s.design1,s.header].join(" ")}><div className={s.design2}><a href="#top" className={s.design3}><span aria-hidden="true" className={s.design4}>{text(copy.header_span_1)}</span>
<span className={s.design5}><strong className={s.design6}>{text(copy.header_strong_1)}</strong>
<span className={s.design7}>{text(copy.header_span_2)}</span>
</span>
</a>
<nav aria-label="أقسام الصفحة" className={s.design8}><a href="#who" className={s.design9}>{text(copy.header_a_1)}</a>
<a href="#how" className={s.design9}>{text(copy.header_a_2)}</a>
<a href="#features" className={s.design9}>{text(copy.header_a_3)}</a>
<a href="#pricing" className={s.design9}>{text(copy.header_a_4)}</a>
<a href="#faq" className={s.design9}>{text(copy.header_a_5)}</a>
</nav>
<a href="#chat" data-store-cta="header" className={s.design10}>{text(copy.header_a_6)}</a>
</div>
</header>

<section id="top" className={[s.design11,s.hero].join(" ")}><div className={s.design12}><span className={s.design13}>{text(copy.hero_span_1)}</span>
<h1 className={s.design14}>{text(copy.hero_h1_1)}</h1>
<p className={s.design15}>{text(copy.hero_p_1)}</p>
<div className={s.design16}><a href="#chat" data-store-cta="hero" className={s.design17}>{text(copy.hero_a_1)}</a>
<a href="#chat" data-store-cta="hero" className={s.design18}>{text(copy.hero_a_2)}</a>
</div>
<div className={s.design19}><span className={s.design20}><span aria-hidden="true" className={s.design21}></span>
{text(copy.hero_span_2)}</span>
<span className={s.design20}><span aria-hidden="true" className={s.design21}></span>
{text(copy.hero_span_3)}</span>
<span className={s.design20}><span aria-hidden="true" className={s.design21}></span>
{text(copy.hero_span_4)}</span>
</div>
<div className={s.design22}><span>{text(copy.hero_span_5)}</span>
<span className={s.design23}>{text(copy.hero_span_6)}</span>
<span className={s.design23}>{text(copy.hero_span_7)}</span>
<span className={s.design23}>{text(copy.hero_span_8)}</span>
<span className={s.design23}>{text(copy.hero_span_9)}</span>
</div>
</div>
<StoreChat market={activeStoreMarket.id} copy={copy.chat} siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} /></section>

<section aria-label="لمحة سريعة" className={s.design24}><div className={s.design25}><div className={s.design26}><strong className={s.design27}>{text(copy.facts_strong_1)}</strong>
<span className={s.design28}>{text(copy.facts_span_1)}</span>
</div>
<div className={s.design26}><strong className={s.design27}>{text(copy.facts_strong_2)}</strong>
<span className={s.design28}>{text(copy.facts_span_2)}</span>
</div>
<div className={s.design26}><strong className={s.design27}>{text(copy.facts_strong_3)}</strong>
<span className={s.design28}>{text(copy.facts_span_3)}</span>
</div>
<div className={s.design26}><strong className={s.design27}>{text(copy.facts_strong_4)}</strong>
<span className={s.design28}>{text(copy.facts_span_4)}</span>
</div>
</div>
</section>

<section className={s.design29}><div className={[s.design30,s.sectionWrap].join(" ")}><div className={s.design31}><h2 className={s.design32}>{text(copy.problem_h2_1)}</h2>
<p className={s.design33}>{text(copy.problem_p_1)}</p>
</div>
<div className={s.design34}><div className={s.design35}><h3 className={s.design36}>{text(copy.problem_h3_1)}</h3>
<ul className={s.design37}><li>{text(copy.problem_li_1)}</li>
<li>{text(copy.problem_li_2)}</li>
<li>{text(copy.problem_li_3)}</li>
<li>{text(copy.problem_li_4)}</li>
</ul>
</div>
<div className={s.design35}><h3 className={s.design36}>{text(copy.problem_h3_2)}</h3>
<ul className={s.design37}><li>{text(copy.problem_li_5)}</li>
<li>{text(copy.problem_li_6)}</li>
<li>{text(copy.problem_li_7)}</li>
<li>{text(copy.problem_li_8)}</li>
</ul>
</div>
<div className={s.design38}><h3 className={s.design39}>{text(copy.problem_h3_3)}</h3>
<ul className={s.design40}><li>{text(copy.problem_li_9)}</li>
<li>{text(copy.problem_li_10)}</li>
<li>{text(copy.problem_li_11)}</li>
<li>{text(copy.problem_li_12)}</li>
</ul>
</div>
</div>
<SavingsCalculator copy={copy.calculator} /></div>
</section>

<section id="who" className={[s.design30,s.sectionWrap].join(" ")}><div className={s.design31}><h2 className={s.design32}>{text(copy.audience_h2_1)}</h2>
<p className={s.design33}>{text(copy.audience_p_1)}</p>
</div>
<div className={s.design34}><div className={s.design41}><h3 className={s.design42}>{text(copy.audience_h3_1)}</h3>
<p className={s.design43}>{text(copy.audience_p_2)}</p>
<ul className={s.design44}><li>{text(copy.audience_li_1)}</li>
<li>{text(copy.audience_li_2)}</li>
<li>{text(copy.audience_li_3)}</li>
</ul>
</div>
<div className={s.design41}><h3 className={s.design42}>{text(copy.audience_h3_2)}</h3>
<p className={s.design43}>{text(copy.audience_p_3)}</p>
<ul className={s.design44}><li>{text(copy.audience_li_4)}</li>
<li>{text(copy.audience_li_5)}</li>
<li>{text(copy.audience_li_6)}</li>
</ul>
</div>
<div className={s.design41}><h3 className={s.design42}>{text(copy.audience_h3_3)}</h3>
<p className={s.design43}>{text(copy.audience_p_4)}</p>
<ul className={s.design44}><li>{text(copy.audience_li_7)}</li>
<li>{text(copy.audience_li_8)}</li>
<li>{text(copy.audience_li_9)}</li>
</ul>
</div>
<div className={s.design41}><h3 className={s.design42}>{text(copy.audience_h3_4)}</h3>
<p className={s.design43}>{text(copy.audience_p_5)}</p>
<ul className={s.design44}><li>{text(copy.audience_li_10)}</li>
<li>{text(copy.audience_li_11)}</li>
<li>{text(copy.audience_li_12)}</li>
</ul>
</div>
</div>
</section>

<section id="how" className={s.design29}><div className={[s.design30,s.sectionWrap].join(" ")}><div className={s.design31}><h2 className={s.design32}>{text(copy.process_h2_1)}</h2>
<p className={s.design33}>{text(copy.process_p_1)}</p>
</div>
<ol className={s.design45}><li className={s.design46}><span className={s.design47}>{text(copy.process_span_1)}</span>
<h3 className={s.design42}>{text(copy.process_h3_1)}</h3>
<p className={s.design43}>{text(copy.process_p_2)}</p>
</li>
<li className={s.design46}><span className={s.design47}>{text(copy.process_span_2)}</span>
<h3 className={s.design42}>{text(copy.process_h3_2)}</h3>
<p className={s.design43}>{text(copy.process_p_3)}</p>
</li>
<li className={s.design46}><span className={s.design47}>{text(copy.process_span_3)}</span>
<h3 className={s.design42}>{text(copy.process_h3_3)}</h3>
<p className={s.design43}>{text(copy.process_p_4)}</p>
</li>
<li className={s.design46}><span className={s.design47}>{text(copy.process_span_4)}</span>
<h3 className={s.design42}>{text(copy.process_h3_4)}</h3>
<p className={s.design43}>{text(copy.process_p_5)}</p>
</li>
</ol>
<div className={s.design48}><h3 className={s.design49}>{text(copy.process_h3_5)}</h3>
<ol className={s.design50}><li className={s.design51}><strong className={s.design52}>{text(copy.process_strong_1)}</strong>
<span className={s.design53}>{text(copy.process_span_5)}</span>
</li>
<li className={s.design54}><strong className={s.design52}>{text(copy.process_strong_2)}</strong>
<span className={s.design53}>{text(copy.process_span_6)}</span>
</li>
<li className={s.design51}><strong className={s.design52}>{text(copy.process_strong_3)}</strong>
<span className={s.design53}>{text(copy.process_span_7)}</span>
</li>
<li className={s.design54}><strong className={s.design52}>{text(copy.process_strong_4)}</strong>
<span className={s.design53}>{text(copy.process_span_8)}</span>
</li>
<li className={s.design55}><strong className={s.design52}>{text(copy.process_strong_5)}</strong>
<span className={s.design56}>{text(copy.process_span_9)}</span>
</li>
</ol>
</div>
</div>
</section>

<section id="features" className={[s.design30,s.sectionWrap].join(" ")}><div className={s.design31}><h2 className={s.design32}>{text(copy.features_h2_1)}</h2>
<p className={s.design33}>{text(copy.features_p_1)}</p>
</div>
<div className={s.design34}><div className={s.design57}><h3 className={s.design39}>{text(copy.features_h3_1)}</h3>
<ul className={s.design58}><li>{text(copy.features_li_1)}</li>
<li>{text(copy.features_li_2)}</li>
<li>{text(copy.features_li_3)}</li>
<li>{text(copy.features_li_4)}</li>
<li>{text(copy.features_li_5)}</li>
</ul>
</div>
<div className={s.design57}><h3 className={s.design39}>{text(copy.features_h3_2)}</h3>
<ul className={s.design58}><li>{text(copy.features_li_6)}</li>
<li>{text(copy.features_li_7)}</li>
<li>{text(copy.features_li_8)}</li>
<li>{text(copy.features_li_9)}</li>
<li>{text(copy.features_li_10)}</li>
</ul>
</div>
<div className={s.design57}><h3 className={s.design39}>{text(copy.features_h3_3)}</h3>
<ul className={s.design58}><li>{text(copy.features_li_11)}</li>
<li>{text(copy.features_li_12)}</li>
<li>{text(copy.features_li_13)}</li>
<li>{text(copy.features_li_14)}</li>
<li>{text(copy.features_li_15)}</li>
</ul>
</div>
<div className={s.design57}><h3 className={s.design39}>{text(copy.features_h3_4)}</h3>
<ul className={s.design58}><li>{text(copy.features_li_16)}</li>
<li>{text(copy.features_li_17)}</li>
<li>{text(copy.features_li_18)}</li>
<li>{text(copy.features_li_19)}</li>
<li>{text(copy.features_li_20)}</li>
</ul>
</div>
<div className={s.design57}><h3 className={s.design39}>{text(copy.features_h3_5)}</h3>
<ul className={s.design58}><li>{text(copy.features_li_21)}</li>
<li>{text(copy.features_li_22)}</li>
<li>{text(copy.features_li_23)}</li>
<li>{text(copy.features_li_24)}</li>
<li>{text(copy.features_li_25)}</li>
</ul>
</div>
<div className={s.design57}><h3 className={s.design39}>{text(copy.features_h3_6)}</h3>
<ul className={s.design58}><li>{text(copy.features_li_26)}</li>
<li>{text(copy.features_li_27)}</li>
<li>{text(copy.features_li_28)}</li>
<li>{text(copy.features_li_29)}</li>
<li>{text(copy.features_li_30)}</li>
</ul>
</div>
</div>
</section>

<section className={s.design29}><div className={[s.design59,s.sectionWrap].join(" ")}><div className={s.design60}><h2 className={s.design32}>{text(copy.handover_h2_1)}</h2>
<p className={s.design33}>{text(copy.handover_p_1)}</p>
</div>
<ul className={s.design61}><li className={s.design62}>{text(copy.handover_li_1)}</li>
<li className={s.design62}>{text(copy.handover_li_2)}</li>
<li className={s.design62}>{text(copy.handover_li_3)}</li>
<li className={s.design62}>{text(copy.handover_li_4)}</li>
<li className={s.design62}>{text(copy.handover_li_5)}</li>
<li className={s.design62}>{text(copy.handover_li_6)}</li>
<li className={s.design62}>{text(copy.handover_li_7)}</li>
<li className={s.design62}>{text(copy.handover_li_8)}</li>
<li className={s.design62}>{text(copy.handover_li_9)}</li>
<li className={s.design62}>{text(copy.handover_li_10)}</li>
</ul>
</div>
</section>

<section className={[s.design63,s.sectionWrap].join(" ")}><div className={s.design31}><h2 className={s.design32}>{text(copy.comparison_h2_1)}</h2>
<p className={s.design33}>{text(copy.comparison_p_1)}</p>
</div>
<div tabIndex={0} className={[s.design64,s.tableWrap].join(" ")}><table><thead><tr className={s.design65}><th scope="col" className={s.design66}>{text(copy.comparison_th_1)}</th>
<th scope="col" className={s.design67}>{text(copy.comparison_th_2)}</th>
<th scope="col" className={s.design67}>{text(copy.comparison_th_3)}</th>
<th scope="col" className={s.design68}>{text(copy.comparison_th_4)}</th>
</tr>
</thead>
<tbody><tr><th scope="row" className={s.design67}>{text(copy.comparison_th_5)}</th>
<td>{text(copy.comparison_td_1)}</td>
<td>{text(copy.comparison_td_2)}</td>
<td className={s.design69}>{text(copy.comparison_td_3)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.comparison_th_6)}</th>
<td>{text(copy.comparison_td_4)}</td>
<td>{text(copy.comparison_td_5)}</td>
<td className={s.design69}>{text(copy.comparison_td_6)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.comparison_th_7)}</th>
<td>{text(copy.comparison_td_7)}</td>
<td>{text(copy.comparison_td_8)}</td>
<td className={s.design69}>{text(copy.comparison_td_9)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.comparison_th_8)}</th>
<td>{text(copy.comparison_td_10)}</td>
<td>{text(copy.comparison_td_11)}</td>
<td className={s.design69}>{text(copy.comparison_td_12)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.comparison_th_9)}</th>
<td>{text(copy.comparison_td_13)}</td>
<td>{text(copy.comparison_td_14)}</td>
<td className={s.design69}>{text(copy.comparison_td_15)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.comparison_th_10)}</th>
<td>{text(copy.comparison_td_16)}</td>
<td>{text(copy.comparison_td_17)}</td>
<td className={s.design69}>{text(copy.comparison_td_18)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.comparison_th_11)}</th>
<td>{text(copy.comparison_td_19)}</td>
<td>{text(copy.comparison_td_20)}</td>
<td className={s.design69}>{text(copy.comparison_td_21)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.comparison_th_12)}</th>
<td>{text(copy.comparison_td_22)}</td>
<td>{text(copy.comparison_td_23)}</td>
<td className={s.design69}>{text(copy.comparison_td_24)}</td>
</tr>
</tbody>
</table>
</div>
</section>

<section id="pricing" className={s.design29}><div className={[s.design63,s.sectionWrap].join(" ")}><div className={s.design70}><h2 className={s.design32}>{text(copy.pricing_h2_1)}</h2>
<p className={s.design33}>{text(copy.pricing_p_1)}</p>
</div>
<div className={s.design71}><div className={s.design72}><h3 className={s.design49}>{text(copy.pricing_h3_1)}</h3>
<p className={s.design43}>{text(copy.pricing_p_2)}</p>
<div className={s.design73}><span className={s.design74}>{text(copy.pricing_span_1)}</span>
<strong className={s.design75}>{text(copy.pricing_strong_1)}</strong>
<span className={s.design28}>{text(copy.pricing_span_2)}</span>
<span className={s.design76}>{text(copy.pricing_span_3)}</span>
</div>
<ul className={s.design77}><li>{text(copy.pricing_li_1)}</li>
<li>{text(copy.pricing_li_2)}</li>
<li>{text(copy.pricing_li_3)}</li>
<li>{text(copy.pricing_li_4)}</li>
<li>{text(copy.pricing_li_5)}</li>
<li>{text(copy.pricing_li_6)}</li>
</ul>
<a href="#chat" data-store-cta="pricing" data-package="launch" className={s.design78}>{text(copy.pricing_a_1)}</a>
</div>
<div className={s.design79}><div className={s.design80}><h3 className={s.design49}>{text(copy.pricing_h3_2)}</h3>
<span className={s.design81}>{text(copy.pricing_span_4)}</span>
</div>
<p className={s.design43}>{text(copy.pricing_p_3)}</p>
<div className={s.design73}><span className={s.design74}>{text(copy.pricing_span_5)}</span>
<strong className={s.design75}>{text(copy.pricing_strong_2)}</strong>
<span className={s.design28}>{text(copy.pricing_span_6)}</span>
<span className={s.design76}>{text(copy.pricing_span_7)}</span>
</div>
<ul className={s.design77}><li>{text(copy.pricing_li_7)}</li>
<li>{text(copy.pricing_li_8)}</li>
<li>{text(copy.pricing_li_9)}</li>
<li>{text(copy.pricing_li_10)}</li>
<li>{text(copy.pricing_li_11)}</li>
<li>{text(copy.pricing_li_12)}</li>
</ul>
<a href="#chat" data-store-cta="pricing" className={s.design82}>{text(copy.pricing_a_2)}</a>
</div>
<div className={s.design72}><div className={s.design80}><h3 className={s.design49}>{text(copy.pricing_h3_3)}</h3>
<span className={s.design81}>{text(copy.pricing_span_8)}</span>
</div>
<p className={s.design43}>{text(copy.pricing_p_4)}</p>
<div className={s.design73}><span className={s.design74}>{text(copy.pricing_span_9)}</span>
<strong className={s.design75}>{text(copy.pricing_strong_3)}</strong>
<span className={s.design28}>{text(copy.pricing_span_10)}</span>
<span className={s.design76}>{text(copy.pricing_span_11)}</span>
</div>
<ul className={s.design77}><li>{text(copy.pricing_li_13)}</li>
<li>{text(copy.pricing_li_14)}</li>
<li>{text(copy.pricing_li_15)}</li>
<li>{text(copy.pricing_li_16)}</li>
<li>{text(copy.pricing_li_17)}</li>
</ul>
<a href="#chat" data-store-cta="pricing" className={s.design78}>{text(copy.pricing_a_3)}</a>
</div>
</div>
<div tabIndex={0} className={[s.design83,s.tableWrap].join(" ")}><table><thead><tr className={s.design65}><th scope="col" className={s.design66}>{text(copy.pricing_th_1)}</th>
<th scope="col" className={s.design67}>{text(copy.pricing_th_2)}</th>
<th scope="col" className={s.design68}>{text(copy.pricing_th_3)}</th>
<th scope="col" className={s.design67}>{text(copy.pricing_th_4)}</th>
</tr>
</thead>
<tbody><tr><th scope="row" className={s.design67}>{text(copy.pricing_th_5)}</th>
<td>{text(copy.pricing_td_1)}</td>
<td className={s.design84}>{text(copy.pricing_td_2)}</td>
<td>{text(copy.pricing_td_3)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_6)}</th>
<td>{text(copy.pricing_td_4)}</td>
<td className={s.design84}>{text(copy.pricing_td_5)}</td>
<td>{text(copy.pricing_td_6)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_7)}</th>
<td>{text(copy.pricing_td_7)}</td>
<td className={s.design84}>{text(copy.pricing_td_8)}</td>
<td>{text(copy.pricing_td_9)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_8)}</th>
<td>{text(copy.pricing_td_10)}</td>
<td className={s.design84}>{text(copy.pricing_td_11)}</td>
<td>{text(copy.pricing_td_12)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_9)}</th>
<td>{text(copy.pricing_td_13)}</td>
<td className={s.design84}>{text(copy.pricing_td_14)}</td>
<td>{text(copy.pricing_td_15)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_10)}</th>
<td>{text(copy.pricing_td_16)}</td>
<td className={s.design84}>{text(copy.pricing_td_17)}</td>
<td>{text(copy.pricing_td_18)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_11)}</th>
<td>{text(copy.pricing_td_19)}</td>
<td className={s.design84}>{text(copy.pricing_td_20)}</td>
<td>{text(copy.pricing_td_21)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_12)}</th>
<td>{text(copy.pricing_td_22)}</td>
<td className={s.design84}>{text(copy.pricing_td_23)}</td>
<td>{text(copy.pricing_td_24)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_13)}</th>
<td>{text(copy.pricing_td_25)}</td>
<td className={s.design84}>{text(copy.pricing_td_26)}</td>
<td>{text(copy.pricing_td_27)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_14)}</th>
<td>{text(copy.pricing_td_28)}</td>
<td className={s.design84}>{text(copy.pricing_td_29)}</td>
<td>{text(copy.pricing_td_30)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.pricing_th_15)}</th>
<td>{text(copy.pricing_td_31)}</td>
<td className={s.design84}>{text(copy.pricing_td_32)}</td>
<td>{text(copy.pricing_td_33)}</td>
</tr>
</tbody>
</table>
</div>
<div className={s.design34}><div className={s.design85}><h3 className={s.design36}>{text(copy.pricing_h3_4)}</h3>
<ul className={s.design86}><li>{text(copy.pricing_li_18)}</li>
<li>{text(copy.pricing_li_19)}</li>
<li>{text(copy.pricing_li_20)}</li>
<li>{text(copy.pricing_li_21)}</li>
<li>{text(copy.pricing_li_22)}</li>
<li>{text(copy.pricing_li_23)}</li>
</ul>
</div>
<div className={s.design85}><h3 className={s.design36}>{text(copy.pricing_h3_5)}</h3>
<ul className={s.design87}><li className={s.design88}><span>{text(copy.pricing_span_12)}</span>
<span className={s.design89}>{text(copy.pricing_span_13)}</span>
</li>
<li className={s.design88}><span>{text(copy.pricing_span_14)}</span>
<span className={s.design89}>{text(copy.pricing_span_15)}</span>
</li>
<li className={s.design88}><span>{text(copy.pricing_span_16)}</span>
<span className={s.design89}>{text(copy.pricing_span_17)}</span>
</li>
<li className={s.design88}><span>{text(copy.pricing_span_18)}</span>
<span className={s.design89}>{text(copy.pricing_span_19)}</span>
</li>
<li className={s.design88}><span>{text(copy.pricing_span_20)}</span>
<span className={s.design89}>{text(copy.pricing_span_21)}</span>
</li>
</ul>
</div>
</div>
<p className={s.design90}>{text(copy.pricing_p_5)}</p>
<div className={s.design91}><div className={s.design92}><strong className={s.design93}>{text(copy.pricing_strong_4)}</strong>
<span className={s.design28}>{text(copy.pricing_span_22)}</span>
</div>
<a href="#chat" data-store-cta="pricing" className={s.design94}>{text(copy.pricing_a_4)}</a>
</div>
</div>
</section>

<section className={[s.design63,s.sectionWrap].join(" ")}><div className={s.design31}><h2 className={s.design32}>{text(copy.support_h2_1)}</h2>
<p className={s.design33}>{text(copy.support_p_1)}</p>
</div>
<div tabIndex={0} className={[s.design64,s.tableWrap].join(" ")}><table><thead><tr className={s.design65}><th scope="col" className={s.design66}>{text(copy.support_th_1)}</th>
<th scope="col" className={s.design67}>{text(copy.support_th_2)}</th>
<th scope="col" className={s.design67}>{text(copy.support_th_3)}</th>
</tr>
</thead>
<tbody><tr><th scope="row" className={s.design67}>{text(copy.support_th_4)}</th>
<td>{text(copy.support_td_1)}</td>
<td>{text(copy.support_td_2)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.support_th_5)}</th>
<td>{text(copy.support_td_3)}</td>
<td>{text(copy.support_td_4)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.support_th_6)}</th>
<td>{text(copy.support_td_5)}</td>
<td>{text(copy.support_td_6)}</td>
</tr>
<tr><th scope="row" className={s.design67}>{text(copy.support_th_7)}</th>
<td>{text(copy.support_td_7)}</td>
<td>{text(copy.support_td_8)}</td>
</tr>
</tbody>
</table>
</div>
<p className={s.design90}>{text(copy.support_p_2)}</p>
</section>

<section className={s.design29}><div className={[s.design63,s.sectionWrap].join(" ")}><h2 className={s.design95}>{text(copy.ownership_h2_1)}</h2>
<div className={s.design34}><div className={s.design96}><h3 className={s.design97}>{text(copy.ownership_h3_1)}</h3>
<p className={s.design43}>{text(copy.ownership_p_1)}</p>
</div>
<div className={s.design96}><h3 className={s.design97}>{text(copy.ownership_h3_2)}</h3>
<p className={s.design43}>{text(copy.ownership_p_2)}</p>
</div>
<div className={s.design96}><h3 className={s.design97}>{text(copy.ownership_h3_3)}</h3>
<p className={s.design43}>{text(copy.ownership_p_3)}</p>
</div>
<div className={s.design96}><h3 className={s.design97}>{text(copy.ownership_h3_4)}</h3>
<p className={s.design43}>{text(copy.ownership_p_4)}</p>
</div>
</div>
</div>
</section>

<section id="faq" className={[s.design98,s.sectionWrap].join(" ")}><h2 className={s.design32}>{text(copy.faq_h2_1)}</h2>
<div className={s.design99}><details data-faq-index="0" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_1)}</summary>
<p className={s.design102}>{text(copy.faq_p_1)}</p>
</details>
<details data-faq-index="1" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_2)}</summary>
<p className={s.design102}>{text(copy.faq_p_2)}</p>
</details>
<details data-faq-index="2" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_3)}</summary>
<p className={s.design102}>{text(copy.faq_p_3)}</p>
</details>
<details data-faq-index="3" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_4)}</summary>
<p className={s.design102}>{text(copy.faq_p_4)}</p>
</details>
<details data-faq-index="4" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_5)}</summary>
<p className={s.design102}>{text(copy.faq_p_5)}</p>
</details>
<details data-faq-index="5" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_6)}</summary>
<p className={s.design102}>{text(copy.faq_p_6)}</p>
</details>
<details data-faq-index="6" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_7)}</summary>
<p className={s.design102}>{text(copy.faq_p_7)}</p>
</details>
<details data-faq-index="7" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_8)}</summary>
<p className={s.design102}>{text(copy.faq_p_8)}</p>
</details>
<details data-faq-index="8" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_9)}</summary>
<p className={s.design102}>{text(copy.faq_p_9)}</p>
</details>
<details data-faq-index="9" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_10)}</summary>
<p className={s.design102}>{text(copy.faq_p_10)}</p>
</details>
<details data-faq-index="10" className={s.design100}><summary className={s.design101}>{text(copy.faq_summary_11)}</summary>
<p className={s.design102}>{text(copy.faq_p_11)}</p>
</details>
</div>
</section>

<section className={s.design103}><div className={s.design104}><div className={s.design105}><h2 className={s.design106}>{text(copy.closing_h2_1)}</h2>
<p className={s.design107}>{text(copy.closing_p_1)}</p>
</div>
<a href="#chat" data-store-cta="closing" className={s.design108}>{text(copy.closing_a_1)}</a>
</div>
</section>

<footer className={s.design109}><div className={s.design110}><span><strong className={s.design67}>{text(copy.footer_strong_1)}</strong>
{text(copy.footer_span_1)}</span>
<nav aria-label="روابط التذييل" className={s.design34}><a href="https://www.lusaill.online/services">{text(copy.footer_a_1)}</a>
<a href="https://www.lusaill.online/privacy">{text(copy.footer_a_2)}</a>
<a href="https://www.lusaill.online/#projects">{text(copy.footer_a_3)}</a>
</nav>
</div>
</footer>
<LandingInteractions label={copy.chat.stickyCta} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
</main>;
}
