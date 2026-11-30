"use client";
import {useState} from "react";
import {calculateSavings,formatMoney,interpolatePricing,pricing} from "@/config/pricing";
import {trackStore} from "@/lib/store-analytics";
import type content from "@/content/landing.ar.json";
import s from "./interactive.module.css";
export function SavingsCalculator({copy}:{copy:typeof content.calculator}) {
 const [sales,setSales]=useState(5000);const [rate,setRate]=useState(25);
 const result=calculateSavings(sales,rate);
 return <div className={s.calculator} data-testid="savings-calculator">
  <div className={s.calculatorInputs}><h3>{copy.title}</h3>
   <fieldset><legend>{copy.salesLabel}</legend><div className={s.options}>{[3000,5000,10000,20000].map(value=><button key={value} type="button" aria-pressed={sales===value} onClick={()=>{setSales(value);trackStore("calculator_change",{sales:value,rate});}}>{value.toLocaleString("en-US")}</button>)}</div></fieldset>
   <fieldset><legend>{copy.rateLabel}</legend><div className={s.options}>{[20,25,30].map(value=><button key={value} type="button" aria-pressed={rate===value} onClick={()=>{setRate(value);trackStore("calculator_change",{sales,rate:value});}}>{value}%</button>)}</div></fieldset>
  </div>
  <div className={s.calculatorResult} aria-live="polite"><span>{copy.commissionLabel}</span><strong data-testid="yearly-commission">{formatMoney(result.yearlyCommission)}</strong><span>{copy.priceLabel}</span><b>{formatMoney(pricing.packages.launch.annualPrice)} ({copy.priceNote})</b><span>{copy.savingLabel}</span><strong className={s.saving} data-testid="first-year-saving">{formatMoney(result.firstYearSaving)}</strong><small>{interpolatePricing(copy.caveat)}</small></div>
 </div>;
}
