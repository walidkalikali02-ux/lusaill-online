import type {GetStaticProps,InferGetStaticPropsType} from "next";
import Head from "next/head";
import StoreLanding from "@/app/services/stores/store-landing";
import {StoreTracking} from "@/app/services/stores/store-tracking";
import {getStoreCopy} from "@/lib/store-copy";
import {activeStoreMarket} from "@/config/store-markets";
import {interpolatePricing as text} from "@/config/pricing";
import {absoluteUrl,siteConfig} from "@/lib/site-config";

type Props={copy:ReturnType<typeof getStoreCopy>;siteKey:string|null;measurementId:string|null;seo:{canonical:string;image:string;siteName:string;author:string;locale:string;organizationJson:string}};

// This one static landing page uses the Pages Router to avoid shipping the
// App Router runtime alongside its small, self-contained interactive widgets.
// API routes, the admin dashboard and all other pages keep the App Router.
export const getStaticProps:GetStaticProps<Props>=async()=>{
 const organization={"@context":"https://schema.org","@type":"Organization","@id":`${siteConfig.url}/#organization`,name:siteConfig.name,url:siteConfig.url,logo:{"@type":"ImageObject",url:absoluteUrl("/icon.svg"),width:64,height:64},description:siteConfig.description};
 return {props:{
 copy:JSON.parse(JSON.stringify(getStoreCopy()),(_key,value)=>typeof value==="string"?text(value):value),
 siteKey:process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY??null,
 measurementId:process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID??null,
 seo:{canonical:absoluteUrl("/services/stores"),image:absoluteUrl("/services/stores/opengraph-image"),siteName:siteConfig.name,author:siteConfig.publisher,locale:activeStoreMarket.locale,organizationJson:JSON.stringify(organization).replace(/</g,"\\u003c")},
}};};

export default function StoresPage({copy,siteKey,measurementId,seo}:InferGetStaticPropsType<typeof getStaticProps>){
 const {canonical,image,siteName,author,locale,organizationJson}=seo;
 const title=copy.meta_title,description=copy.meta_description;
 return <><Head>
  <title>{title}</title>
  <meta name="description" content={description}/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="robots" content="index, follow"/>
  <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"/>
  <meta name="referrer" content="origin-when-cross-origin"/>
  <meta name="format-detection" content="telephone=no, address=no, email=no"/>
  <meta name="application-name" content={siteName}/>
  <meta name="author" content={author}/>
  <link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any"/>
  <link rel="canonical" href={canonical}/>
  <link rel="alternate" hrefLang={locale} href={canonical}/>
  <link rel="alternate" hrefLang="x-default" href={canonical}/>
  <meta property="og:type" content="website"/>
  <meta property="og:site_name" content={siteName}/>
  <meta property="og:locale" content={locale.replace("-","_")}/>
  <meta property="og:title" content={title}/>
  <meta property="og:description" content={description}/>
  <meta property="og:url" content={canonical}/>
  <meta property="og:image" content={image}/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content={title}/>
  <meta name="twitter:description" content={description}/>
  <meta name="twitter:image" content={image}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:organizationJson}}/>
 </Head><StoreLanding copy={copy} siteKey={siteKey??undefined}/><StoreTracking measurementId={measurementId??undefined}/></>;
}
