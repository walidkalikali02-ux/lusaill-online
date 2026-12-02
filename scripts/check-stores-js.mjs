// Run against a production build. Protected deployment login HTML is rejected.
import assert from "node:assert/strict";
import {gzipSync} from "node:zlib";

const origin=new URL(process.argv[2]??"http://127.0.0.1:4176");
const page=await fetch(new URL("/services/stores",origin));
assert.equal(page.status,200,"Stores page must return HTTP 200");
const html=await page.text();
assert(html.includes("data-stores-landing"),"Expected the stores page; check deployment protection");
assert(!html.includes("/_next/static/chunks/webpack.js"),"Use next start, not the development server");
const tags=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)];
const legacy=new Set(tags.filter(match=>/\bnomodule\b/i.test(match[0])).map(match=>new URL(match[1].replaceAll("&amp;","&"),origin).href));
const paths=[...new Set(tags.map(match=>new URL(match[1].replaceAll("&amp;","&"),origin).href))];
assert(paths.length>0,"No initial scripts found");
const rows=await Promise.all(paths.map(async url=>{
 const response=await fetch(url);
 assert.equal(response.status,200,`Script unavailable: ${new URL(url).pathname}`);
 assert(/javascript|ecmascript/i.test(response.headers.get("content-type")??""),`Expected JavaScript, not a login page: ${new URL(url).pathname}`);
 const bytes=Buffer.from(await response.arrayBuffer());
 return {path:new URL(url).pathname,legacyOnly:legacy.has(url),bytes:bytes.length,gzipBytes:gzipSync(bytes).length};
}));
const gzipBytes=rows.filter(row=>!row.legacyOnly).reduce((sum,row)=>sum+row.gzipBytes,0),allScriptGzipBytes=rows.reduce((sum,row)=>sum+row.gzipBytes,0),budgetBytes=120000;
console.log(JSON.stringify({page:new URL("/services/stores",origin).href,method:"Unique initial external scripts for modern browsers; gzip level 6; nomodule compatibility scripts listed separately; HTML-embedded page data excluded",gzipBytes,allScriptGzipBytes,budgetBytes,passed:gzipBytes<budgetBytes,rows},null,2));
if(gzipBytes>=budgetBytes)process.exitCode=1;
