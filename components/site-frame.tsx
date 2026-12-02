"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import { getProject, ProjectFrame } from "./project-frame";
import { SiteHeader } from "./site-header";
import { SiteIcon } from "./site-icon";
import { LusailMark } from "./lusail-mark";
export function SiteFrame({ children, footer }: { children: ReactNode; footer: ReactNode }) {
 const pathname = usePathname();
 // The product landing page owns its masthead and footer.
 if (pathname === "/alkhayat") return <>{children}</>;
 const coursePlan = pathname.startsWith("/courses/6g-networks") ? "/courses/6g-networks#course-plan" : pathname.startsWith("/courses/3d-figures-volumes") ? "/courses/3d-figures-volumes#course-plan" : pathname.startsWith("/courses/5g") ? "/courses/5g#course-plan" : pathname.startsWith("/courses/learn-driving") ? "/courses/learn-driving#course-plan" : "/courses#available-courses";
 const isAcademy = pathname === "/courses" || pathname.startsWith("/courses/");
 const project = getProject(pathname);
 if (project) return <ProjectFrame pathname={pathname} project={project}>{children}</ProjectFrame>;
 if (!isAcademy) return <><SiteHeader />{children}{footer}</>;
 return <><header className="academy-header"><div className="academy-width academy-header-inner">
 <Link href="/courses" className="academy-brand" aria-label="كورسات لوسيل - الرئيسية"><span className="academy-brand-icon"><LusailMark size={28} /></span><span><strong>لوسيل <em>تعلّم</em></strong><small>مساحتك لخطوة جديدة</small></span></Link>
 <nav aria-label="تنقل الكورسات" className="academy-nav"><Link href="/courses" aria-current={pathname === "/courses" ? "page" : undefined}>الكورسات</Link><Link href={coursePlan}>{pathname === "/courses" ? "اختر كورسك" : "خطة التعلّم"}</Link></nav>
 <Link href="/" className="academy-back">شركة لوسيل <SiteIcon name="arrow" width="16" /></Link></div></header>
 {children}<footer className="academy-footer"><div className="academy-width academy-footer-inner"><div><strong>لوسيل تعلّم</strong><p>تعلّم بفهم، وراجع على مهل، وطبّق بخطوات واضحة.</p></div><nav aria-label="روابط قسم الكورسات"><Link href="/courses">الكورسات</Link><Link href="/contact">تواصل معنا</Link><Link href="/privacy">الخصوصية</Link><Link href="/">شركة لوسيل</Link></nav></div></footer></>;
}
