"use client";
import dynamic from "next/dynamic";
import {usePathname} from "next/navigation";
import type {ReactNode} from "react";

const SiteContentFrame=dynamic(()=>import("./site-content-frame"));
export function SiteFrame({children,footer}:{children:ReactNode;footer:ReactNode}){
 const pathname=usePathname()??"/";
 // The independent stores page does not download the encyclopedia/project chrome.
 return (pathname==="/services/stores"||pathname==="/alkhayat")?<>{children}</>:<SiteContentFrame pathname={pathname} footer={footer}>{children}</SiteContentFrame>;
}
