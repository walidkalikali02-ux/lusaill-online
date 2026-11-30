import type {AppProps} from "next/app";
import {IBM_Plex_Sans_Arabic} from "next/font/google";
import "@/app/globals.css";
import "@/app/editorial.css";
import "@/app/identity.css";
import "@/app/company.css";

const bodyFont=IBM_Plex_Sans_Arabic({weight:["400","500","600","700"],subsets:["arabic","latin"],variable:"--font-arabic-body",display:"swap"});

export default function App({Component,pageProps}:AppProps){
 return <div className={bodyFont.variable}><a className="skip-link" href="#main-content">انتقل إلى المحتوى</a><Component {...pageProps}/></div>;
}
