// Exercise the built landing page, discoverability and inquiry destination.
import assert from "node:assert/strict";
const origin = process.argv[2] || "http://127.0.0.1:3000";
async function read(path) {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(45000) });
  assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
  assert(!response.headers.get("x-robots-tag")?.includes("noindex"), `${path}: blocked by response robots header`);
  return response.text();
}
const [html, home, sitemap] = await Promise.all([read("/alkhayat"), read("/"), read("/sitemap-pages.xml")]);
assert.equal((html.match(/<h1\b/g) || []).length, 1, "Expected one visible page heading");
assert(html.includes('id="main-content"'), "Global skip link needs its target");
assert(html.includes('href="https://www.lusaill.online/alkhayat"'), "Canonical URL missing");
assert(!/<meta name="robots" content="[^"]*noindex/.test(html), "Landing page is noindex");
assert(/<title>برنامج الخياط لإدارة محلات الخياطة والتفصيل/.test(html), "Product title missing");
assert(html.includes('name="description"'), "Meta description missing");
assert(html.includes('property="og:image" content="https://www.lusaill.online/images/alkhayat-social.png"'), "Product share image missing");
assert(home.includes('href="/alkhayat"'), "Product not discoverable from homepage");
assert(sitemap.includes("<loc>https://www.lusaill.online/alkhayat</loc>"), "Product missing from page sitemap");
assert(html.includes('action="https://wa.me/97433224627"'), "Inquiry form must target the user's Qatar number");
assert(html.includes('href="tel:+97433224627"'), "Telephone link is incorrect");
assert(html.includes('name="text"'), "WhatsApp message missing");
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
for (const match of html.matchAll(/href="#([^"]+)"/g)) assert(ids.has(match[1]), `Broken anchor: #${match[1]}`);
const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
  const data = JSON.parse(match[1]); return data["@graph"] || [data];
});
for (const type of ["WebPage", "SoftwareApplication", "BreadcrumbList"]) assert(schemas.some(schema => schema["@type"] === type), `Missing ${type} schema`);
const app = schemas.find(schema => schema["@type"] === "SoftwareApplication");
assert(!app.offers && !app.aggregateRating && !app.review, "Unconfirmed prices or reviews must not be marked up");
const image = await fetch(new URL("/images/alkhayat-social.png", origin));
assert.equal(image.status, 200, "Share image missing");
assert(image.headers.get("content-type")?.startsWith("image/png"), "Share image must be PNG");
console.log("PASS: Alkhayat page, metadata, schema, internal anchors, homepage link, sitemap, share image and Qatar inquiry destination.");
