import type {Metadata} from "next";
import Link from "next/link";
import {LeadsPanel} from "./leads-panel";
import s from "../../services/orders.module.css";
export const metadata:Metadata={title:"إدارة طلبات متاجر لوسيل",description:"لوحة خاصة لإدارة طلبات المتاجر ومتابعة العروض والتعاقد والملاحظات.",robots:{index:false,follow:false},alternates:{canonical:"/admin/leads"}};
export default function LeadsPage(){return <main id="main-content" className={s.page}><div className={s.wrap}><h1>طلبات متاجر لوسيل</h1><p>راجع طلبات المتاجر، وتابع التواصل والعروض والتعاقد من قائمة عمل واحدة.</p><nav aria-label="قوائم العمل"><Link href="/admin/orders">طلبات الخدمات</Link> · <Link href="/admin/leads" aria-current="page">طلبات المتاجر</Link></nav><LeadsPanel/></div></main>;}
