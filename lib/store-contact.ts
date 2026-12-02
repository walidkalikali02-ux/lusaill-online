import {parsePhoneNumberFromString} from "libphonenumber-js/min";
import {asciiDigits,type StoreContact} from "./store-model";

// Loaded by the browser only when validating contact details; server validation
// always uses the same complete international-number rules.
export function normalizePhone(input:string):string|null {
 const compact=asciiDigits(input).trim().replace(/[\s().-]/g,"").replace(/^00/ ,"+");
 if(!/^\+[1-9]\d{7,14}$/.test(compact))return null;
 const phone=parsePhoneNumberFromString(compact);
 return phone?.isValid()?phone.number:null;
}
export function parseContact(input:string):StoreContact|null {
 const normalized=asciiDigits(input),match=normalized.match(/(?:\+|00)[1-9][\d\s().-]{7,20}\d/);
 if(!match)return null;
 const whatsapp=normalizePhone(match[0]);
 const name=normalized.replace(match[0],"").replace(/^[\s،,;:–-]+|[\s،,;:–-]+$/g,"").trim();
 if(!whatsapp||name.length<2||name.length>120||/[<>\d@\r\n]/.test(name))return null;
 return {name,whatsapp};
}
