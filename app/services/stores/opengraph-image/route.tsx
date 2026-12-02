import {ImageResponse} from "next/og";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pricing} from "@/config/pricing";
import {storeTheme as c} from "@/config/store-theme";

export const dynamic="force-static";

// Explicit word boxes preserve Arabic reading order in the image renderer.
function ArabicLine({words,size,color=c.cream}:{words:string[];size:number;color?:string}) {
 return <div style={{display:"flex",flexDirection:"row-reverse",justifyContent:"flex-start",gap:14,fontSize:size,color}}>{words.map((word,index)=><span key={index}>{word}</span>)}</div>;
}
export async function GET(){
 const font=await readFile(join(process.cwd(),"public/fonts/ibm-plex-sans-arabic-semibold.ttf"));
 return new ImageResponse(
  <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",background:c.green,color:c.cream,padding:"64px 80px",fontFamily:"IBM Plex Arabic"}}>
   <ArabicLine words={["متاجر","لوسيل"]} size={32}/>
   <div style={{display:"flex",flexDirection:"column",gap:18}}>
    <ArabicLine words={["متجرك","بهويتك","ومبيعاتك","لك"]} size={68}/>
    <ArabicLine words={["بدون","عمولة","على","المبيعات"]} size={32} color={c.muted}/>
    <ArabicLine words={["من",pricing.packages.launch.annualPrice.toLocaleString("en-US"),...pricing.currency.split(" "),"سنويًا"]} size={36} color={c.sand}/>
   </div>
   <div style={{display:"flex",justifyContent:"flex-end",fontSize:24,color:c.muted}}>www.lusaill.online/services/stores</div>
  </div>,
  {width:1200,height:630,fonts:[{name:"IBM Plex Arabic",data:font,weight:600,style:"normal"}]}
 );
}
