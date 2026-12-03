// Verify built or deployed pages: node scripts/check-site.mjs http://127.0.0.1:3000
import assert from "node:assert/strict";
import { request } from "node:http";
const skipExternal = process.argv.includes("--skip-external-images");
const origin = process.argv[2] ?? "https://www.lusaill.online";
const official = "https://www.lusaill.online";
const local = (url) => new URL(new URL(url, official).pathname + new URL(url, official).search, origin);
let checked = 0;
async function mapLimit(values, fn) {
  let next = 0;
  await Promise.all(Array.from({length: Math.min(6, values.length)}, async () => {
    while(next < values.length) { const value = values[next++]; await fn(value); }
  }));
}
const get = async (url) => { const r = await fetch(url, {signal: AbortSignal.timeout(45000)}); if(++checked % 40 === 0) console.log(`Checked ${checked} HTML/link requests`); assert.equal(r.status, 200, `${url}: HTTP ${r.status}`); return r.text(); };
const sitemapIndex = await get(`${origin}/sitemap.xml`);
assert(sitemapIndex.includes('<sitemapindex'), 'Sitemap index missing');
const sitemapNames = [...sitemapIndex.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
for (const type of ['articles', 'categories', 'guides', 'entities', 'courses']) assert(sitemapNames.includes(`${official}/sitemap-${type}.xml`), `Missing sitemap: ${type}`);
const sitemap = (await Promise.all(sitemapNames.map((url) => get(local(url))))).join('');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert(urls.length > 0);
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URL");
assert(!sitemap.includes("/entities/metrash"), "Uncovered Qatar page must stay outside sitemap");
for (const image of sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) {
  assert(/^https:\/\//.test(image[1]), `Relative sitemap image URL: ${image[1]}`);
}
assert(urls.includes(official + "/knowledge/manahej"), "Curriculum hub missing from sitemap");
assert(!sitemap.includes("res-academy.cache.wpscdn.com"), "Third-party WPS image in sitemap");
const feeds = await get(origin + "/feed.xml");
const feedItems = [...feeds.matchAll(/<guid isPermaLink="true">(.*?)<\/guid>/g)].map((match) => match[1]);
assert(feedItems.length > 0 && feedItems.every((url) => urls.includes(url)), "RSS includes a URL outside the indexable sitemap");
const courseSitemap = await get(origin + "/sitemap-courses.xml");
assert(courseSitemap.includes("<loc>" + official + "/courses</loc>"), "Course hub missing from course sitemap");
assert(!/\/courses(?:\/|<)/.test(await get(origin + "/sitemap-guides.xml")), "Course URLs in guide sitemap");
const sitemapAlias = await fetch(origin + "/sitemap_index.xml", { redirect: "manual" });
assert.equal(sitemapAlias.status, 301);
assert.equal(new URL(sitemapAlias.headers.get("location"), origin).pathname, "/sitemap.xml");
assert.match((await fetch(origin + "/favicon.ico")).headers.get("content-type") ?? "", /image\//);
const robots = await get(`${origin}/robots.txt`);
assert(robots.includes('Disallow: /api/') && robots.includes('Disallow: /admin/'), 'Crawler exclusions missing');
assert(robots.includes(`Sitemap: ${official}/sitemap.xml`), 'Sitemap index not referenced');
const rules = [...robots.matchAll(/^(Allow|Disallow): (.+)$/gm)].map((m) => ({ allow: m[1] === 'Allow', pattern: m[2] }));
function crawlAllowed(path) {
  const matching = rules.filter(({ pattern }) => new RegExp('^' + pattern.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')).test(path));
  matching.sort((a, b) => b.pattern.length - a.pattern.length || Number(b.allow) - Number(a.allow));
  return matching[0]?.allow ?? true;
}
for (const path of ['/search?q=test', '/articles?q=test', '/categories/digital-life?filter=docs', '/categories/digital-life?page=2&filter=docs']) assert(!crawlAllowed(path), `Parameter URL crawlable: ${path}`);
for (const path of ['/_next/static/test.js', '/_next/static/test.css?version=1', '/_next/image?url=test&w=640&q=75', '/categories/digital-life?page=2']) assert(crawlAllowed(path), `Required resource/pagination blocked: ${path}`);
for (const match of sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)) assert(new Date(match[1]).getTime() <= Date.now(), `Future sitemap lastmod: ${match[1]}`);
const categoryPath = '/categories/digital-life';
const firstCategory = await get(`${origin}${categoryPath}`);
const secondCategory = await get(`${origin}${categoryPath}?page=2`);
assert.notEqual(firstCategory.match(/<title\b[^>]*>(.*?)<\/title>/)?.[1], secondCategory.match(/<title\b[^>]*>(.*?)<\/title>/)?.[1], 'Pagination titles must differ');
assert(secondCategory.includes(`"url":"${official}${categoryPath}?page=2"`), 'Pagination schema URL mismatch');
assert(secondCategory.includes(`href="${categoryPath}"`), 'Pagination must link to canonical first page');
for (const page of ['0', '-1', 'invalid', '999999']) {
  assert.equal((await fetch(`${origin}${categoryPath}?page=${page}`)).status, 404, `Invalid pagination must return 404: ${page}`);
}
const topicPath = "/topics/education";
const topicFirst = await get(origin + topicPath);
const topicSecond = await get(origin + topicPath + "?page=2");
assert(crawlAllowed(topicPath + "?page=2"), "Topic pagination blocked");
assert(!crawlAllowed(topicPath + "?page=2&section=test"), "Filtered topic pagination must remain blocked");
assert(topicFirst.includes('href="' + topicPath + '?page=2"'), "Topic page 2 is not linked from page 1");
assert(topicSecond.includes('<link rel="canonical" href="' + official + topicPath + '?page=2"'), "Topic pagination canonical is not self-referencing");
assert(topicSecond.includes('href="' + topicPath + '"'), "Topic page 2 does not link to canonical page 1");
assert.notEqual(topicFirst.match(/<title\b[^>]*>(.*?)<\/title>/)?.[1], topicSecond.match(/<title\b[^>]*>(.*?)<\/title>/)?.[1], "Topic pagination titles must differ");
assert.equal((await fetch(origin + topicPath + "?page=999999")).status, 404);
const missing = await fetch(origin + "/seo-check-missing-page");
assert.equal(missing.status, 404);
const missingHtml = await missing.text();
assert(!/<link[^>]*rel="canonical"|<meta[^>]*property="og:/i.test(missingHtml), "404 inherits canonical or Open Graph metadata");
assert.equal([...missingHtml.matchAll(/<meta name="robots" content="noindex"\s*\/?\s*>/g)].length, 1, "404 must have one noindex");
const titles = new Set(); const descriptions = new Set(); const links = new Set(); const images = new Set();
let articles = 0; let diagrams = 0; let howToCount = 0; let longTitleCount = 0;
const homepage = await get(`${origin}/`);
const homepageLinks = [...homepage.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]);
assert(homepageLinks.includes('/articles'), 'Homepage lacks crawlable all-guides link');
const catalog = await get(`${origin}/articles`);
const encyclopedia = await get(`${origin}/knowledge`);
for (const [path, html] of await Promise.all([
  ["/knowledge", Promise.resolve(encyclopedia)], ["/articles", Promise.resolve(catalog)],
  ["/services"], ["/services/website-design"], ["/caricatures"], ["/topics"], ["/search?q=شبكات"]
].map(async ([path, page]) => [path, page ? await page : await get(new URL(path, origin))]))) {
  const project = path.startsWith("/services") ? "/services" : path === "/caricatures" ? "/caricatures" : path === "/articles" ? "/articles" : "/knowledge";
  assert(html.includes(`data-project="${project}"`), `Incorrect project navigation: ${path}`);
  let visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  // The AI explainers are intentionally discoverable from the all-guides catalog.
  if (path === "/articles") {
    for (const slug of ["ai-vs-machine-learning-vs-deep-learning", "types-of-artificial-intelligence", "what-is-an-algorithm", "big-data-and-artificial-intelligence", "what-is-labeled-data", "supervised-learning-explained", "unsupervised-learning-customer-segmentation", "reinforcement-learning-explained", "predictive-models-explained", "regression-vs-classification", "decision-trees-vs-random-forests", "clustering-in-machine-learning-marketing", "anomaly-detection-and-fraud", "recommendation-systems", "context-window-and-tokens", "ai-model-parameters", "temperature-in-ai-models", "open-source-vs-closed-ai-models", "small-language-models-for-business", "on-device-ai", "ai-reasoning-models", "vector-databases", "synthetic-data", "explainable-ai", "diffusion-models-for-image-generation", "speech-recognition-vs-text-to-speech", "arabic-ocr", "model-context-protocol", "llm-function-calling", "evaluating-ai-models", "does-ai-understand-language", "ai-information-sources", "common-ai-myths", "turing-test", "history-of-artificial-intelligence", "how-to-write-an-ai-prompt", "few-shot-prompting-in-arabic", "chain-of-thought-prompting", "prompt-table-or-json", "ai-system-prompts-for-business", "prompt-engineering-mistakes", "arabic-vs-english-ai-prompts", "formal-email-prompt", "long-report-summary-prompt", "meeting-minutes-prompt", "competitor-analysis-prompt", "facebook-ad-copy-prompt", "linkedin-post-prompt", "monthly-marketing-plan-prompt", "company-policy-prompt", "customer-feedback-analysis-prompt", "initial-contract-review-prompt", "teacher-lesson-and-assessment-prompt", "project-management-prompts", "recruitment-and-interview-prompts", "short-video-script-prompt", "cv-improvement-prompt", "learn-a-new-skill-prompt", "product-image-generation-prompt", "shared-team-prompt-library", "create-custom-ai-assistant", "notebooklm-source-research-summary", "perplexity-professional-research", "create-agent-with-copilot-studio", "google-ai-studio-beginners", "arabic-audio-transcription-tools", "ai-translation-to-arabic", "arabic-ai-content-writing-tools", "ai-presentation-tools", "ai-logo-brand-identity-tools", "ai-photo-editing-background-removal", "arabic-ai-dubbing-voice-cloning", "ai-avatar-virtual-presenter-tools", "ai-youtube-video-summary-tools", "ai-coding-tools-copilot-cursor-claude-code", "ai-website-builder-tools", "ai-data-analysis-tools", "ai-smart-note-taking-tools", "ai-scheduling-personal-assistants", "ai-academic-research-tools", "ai-text-detection-tools-reliability", "free-ai-tools-for-business", "chatgpt-free-vs-plus", "chatgpt-claude-gemini-privacy-settings", "ai-team-enterprise-plans", "ai-on-whatsapp", "ai-in-google-sheets", "ai-in-powerpoint", "ai-in-canva", "ai-voice-mode-for-work", "ai-deep-research", "ai-browsers-comparison", "ai-pdf-analysis", "ai-chart-creation", "ai-chrome-extensions", "ai-product-descriptions", "ai-social-media-management", "ai-market-research", "ai-search-engine-optimization", "generative-engine-optimization", "ai-email-marketing", "ai-customer-segmentation", "ai-dynamic-pricing", "ai-lead-scoring", "ai-price-quotes-proposals", "ai-sales-call-analysis", "ai-google-review-replies", "arabic-customer-sentiment-analysis", "ai-voice-contact-center", "ai-customer-service-knowledge-base", "ai-resume-review-bias", "ai-new-employee-onboarding", "ai-performance-review-writing", "ai-employee-satisfaction-survey-analysis", "ai-invoice-data-entry", "ai-bank-reconciliation", "ai-budgeting-financial-forecasting", "ai-financial-fraud-alert-review", "ai-demand-forecast-inventory-planning", "ai-delivery-route-planning", "equipment-predictive-maintenance", "computer-vision-quality-inspection", "ai-contract-review-capabilities-limits", "ai-regulatory-compliance-monitoring", "ai-monthly-management-report"]) {
      const href = "/knowledge/" + slug;
      assert(visibleHtml.includes(`href="${href}"`), `AI guide missing from catalog: ${slug}`);
      visibleHtml = visibleHtml.replaceAll(`href="${href}"`, 'data-verified-ai-guide="true"');
    }
  }
  for (const sibling of ["/courses", "/caricatures", "/services", "/knowledge", "/guides", "/food-safety"]) {
    if ((project === "/knowledge" && sibling === "/food-safety") || (project === "/articles" && sibling === "/guides") || project === sibling) continue;
    assert(!new RegExp(`href="${sibling}(?:[/#?]|")`).test(visibleHtml), `Unrelated project link (${sibling}) on ${path}`);
  }
}
for (const url of urls.filter((url) => new URL(url).pathname.startsWith('/articles/'))) assert((/\/articles\/(solar-system|weather-climate)$/.test(url) ? encyclopedia : catalog).includes(`href="${new URL(url).pathname}"`), `Article not reachable in two clicks: ${url}`);
const homeDescription = homepage.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
assert(homeDescription.length >= 140 && homeDescription.length <= 155, 'Homepage description must be 140–155 characters');
assert(homepage.includes('id="projects"'), 'Company projects section missing');
for (const path of ['/knowledge', '/services', '/courses', '/caricatures']) assert(homepageLinks.includes(path), 'Company project link missing: ' + path);
if (new URL(origin).hostname === '127.0.0.1') {
  const apexRedirect = await new Promise((resolve, reject) => {
    const req = request(`${origin}/articles/old-rent-housing-apply?test=1`, { headers: { host: 'lusaill.online' } }, (response) => { response.resume(); resolve(response); });
    req.on('error', reject);
    req.end();
  });
  assert.equal(apexRedirect.statusCode, 301, 'Apex redirect must be 301');
  assert.equal(apexRedirect.headers.location, `${official}/articles/old-rent-housing-apply?test=1`, 'Redirect must preserve path and query');
}
const pageCrawlFailures = [];
await mapLimit(urls, async (url) => {
  try {
    assert(url.startsWith(`${official}/`), `Noncanonical sitemap: ${url}`);
  const pageResponse = await fetch(local(url), { signal: AbortSignal.timeout(45000) });
  assert.equal(pageResponse.status, 200, `${url}: HTTP ${pageResponse.status}`);
  // Only the canonical production host should be indexable.
  // Vercel preview deployments intentionally return X-Robots-Tag: noindex.
  if (new URL(origin).origin === new URL(official).origin) {
    const tag = pageResponse.headers.get("x-robots-tag") ?? "";
    assert(!/(?:^|[,;])\s*(?:(?:googlebot|googlebot-image)\s*:\s*)?noindex\b/i.test(tag), `HTTP X-Robots-Tag blocks Google indexing: ${url}`);
  }
  if (++checked % 40 === 0) console.log(`Checked ${checked} HTML/link requests`);
  const html = await pageResponse.text();
  assert(/<html[^>]*lang="ar"[^>]*dir="rtl"/.test(html), `Arabic direction missing: ${url}`);
  const languageLocale=['/services','/services/stores','/services/social-design'].includes(new URL(url).pathname)?'ar-QA':'ar-EG';
  for (const language of [languageLocale, 'x-default']) {
    const alternate = [...html.matchAll(/<link\b[^>]*>/g)].find((m) => new RegExp(`hreflang="${language}"`, 'i').test(m[0]))?.[0];
    const href = alternate?.match(/href="([^"]+)"/)?.[1]?.replace(/&amp;/g, '&');
    assert(href && new URL(href).href === new URL(url).href, `Page-specific hreflang missing: ${language} ${url}`);
  }
  const headingLevels = [...html.matchAll(/<h([1-6])(?:\s|>)/g)].map((match) => Number(match[1]));
  for (let i = 1; i < headingLevels.length; i++) assert(headingLevels[i] <= headingLevels[i - 1] + 1, `Heading level skip: ${url}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `H1 count: ${url}`);
  assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `Noindex in sitemap: ${url}`);
  assert.equal(new URL(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? origin).href, new URL(url).href, `Canonical mismatch: ${url}`);
  assert.equal(new URL(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1] ?? origin).href, new URL(url).href, `OG URL mismatch: ${url}`);
  const title = html.match(/<title\b[^>]*>(.*?)<\/title>/)?.[1]; assert(title, `Missing title: ${url}`);
  const titleLength = title.replace(/&amp;/g, "&").length;
  if(titleLength > 60) longTitleCount++;
  assert(titleLength <= 120, `Unusually long title (review for search-result usability): ${url}`);
  assert(!titles.has(title), `Duplicate title: ${title}`); titles.add(title);
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1]; assert(desc, `Description missing: ${url}`);
  assert(desc.replace(/&amp;/g, "&").length <= 160, `Long description: ${url}`);
  assert(!descriptions.has(desc), `Duplicate description: ${url}`); descriptions.add(desc);
  const schemas = [...html.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const routePath = new URL(url).pathname;
  if(routePath === '/services/stores') {
    const graph=schemas.flatMap(schema=>schema['@graph']??[schema]);
    const service=graph.find(schema=>schema['@type']==='Service');
    const faq=graph.find(schema=>schema['@type']==='FAQPage');
    assert.deepEqual(service?.areaServed,['QA'],'Stores service must describe the launched Qatar market');
    assert(graph.some(schema=>schema['@type']==='Organization'&&schema['@id']===service?.provider?.['@id']),'Stores provider reference must resolve');
    assert(faq?.mainEntity?.length&&html.includes('id="faq"'),'Stores FAQ schema and visible section must be retained');
  }
  // Detail pages have a meaningful parent hierarchy; top-level directories need not.
  const requiresBreadcrumb = /^\/(articles|knowledge|guides|food-safety|topics|categories)\/[^/]+/.test(routePath);
  if(requiresBreadcrumb) assert(schemas.some((s) => s['@type'] === 'BreadcrumbList'), `Detail-page Breadcrumb missing: ${url}`);
  if(routePath === '/') assert(schemas.some((s) => s['@type'] === 'WebSite'), 'WebSite schema missing from homepage');
  if (new URL(url).pathname.startsWith('/courses/learn-driving/')) {
    assert(schemas.some((schema) => Array.isArray(schema['@type']) && schema['@type'].includes('Article')), `Course Article missing: ${url}`);
  }
  if (new URL(url).pathname.startsWith('/articles/')) {
    articles++;
    assert(schemas.some((s) => s['@type'] === 'Article'), `Article missing: ${url}`);
    // FAQ/HowTo markup may be omitted; if emitted it must match reader-visible sections.
    if(schemas.some((s) => s['@type'] === 'FAQPage')) assert(html.includes('id="faq"'), `FAQ markup must have visible FAQs: ${url}`);
    if(schemas.some((s) => s['@type'] === 'HowTo')) { assert(html.includes('id="steps"'), `HowTo requires visible steps: ${url}`); howToCount++; }
    assert(html.includes('id="sources"'), `Official source box missing: ${url}`);
    const serverHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
    const restoredScience = ['/articles/weather-climate','/articles/solar-system'].includes(new URL(url).pathname);
    assert(serverHtml.includes('id="quick-answer"') && serverHtml.includes('id="sources"'), `Core article answer or sources absent from HTML: ${url}`);
    if(restoredScience) {
      assert(html.includes('إعادة تحرير ونشر:'), `Restored science article lacks its honest publication date: ${url}`);
      assert([...html.matchAll(/<a\b[^>]*href="https:\/\//g)].length >= 2, `Restored guide lacks authoritative source links: ${url}`);
    } else {
      assert(serverHtml.includes('id="next-step"'), `Related next step missing: ${url}`);
      assert(html.includes('آخر مراجعة: <time'), `Last-reviewed date missing: ${url}`);
    }
    assert(title.replace(/\s*\|\s*لوسيل$/, '').trim().length >= 10, `Non-descriptive article title: ${url}`);
    assert.equal([...html.matchAll(/id="quick-answer"/g)].length, 1, `Answer duplication: ${url}`);
    if(!restoredScience) {
      const coverIndex = serverHtml.indexOf('<figure class="editorial-cover');
      assert(coverIndex >= 0 && serverHtml.indexOf('id="quick-answer"') < coverIndex, `Direct answer must precede actual editorial cover: ${url}`);
    }
    diagrams += html.includes('class="guide-figure"') ? 1 : 0;
  }
  for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) if (!m[1].includes('#')) links.add(m[1].replace(/&amp;/g,'&'));
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    // Explicitly hidden decorative icons use empty alt so assistive technology
    // does not repeat the adjacent control label. Content images still need text.
    const decorative = /\balt=""/.test(m[0]) && /\baria-hidden="true"/.test(m[0]);
    assert(decorative || /alt="[^"]+"/.test(m[0]), `Image without meaningful alt: ${url}`);
    const src = m[0].match(/src="([^"]+)"/)?.[1]?.replace(/&amp;/g,'&'); if(src) images.add(src);
  }
  } catch(error) {
    pageCrawlFailures.push({url,message: error instanceof Error ? error.message : String(error)});
  }
});
if(pageCrawlFailures.length) {
  console.error("PAGE_CRAWL_FAILURES " + JSON.stringify({count:pageCrawlFailures.length,failures:pageCrawlFailures.slice(0,80)}));
  throw new Error(`${pageCrawlFailures.length} sitemap pages failed QA`);
}
await mapLimit([...links], async (path) => { await get(local(path)); });
let checkedImages = 0;
await mapLimit([...images], async (src) => { const imageUrl = new URL(src, official); const external = imageUrl.origin !== official; if (skipExternal && (external || src.includes("url=https%3A"))) return; const r = await fetch(external ? imageUrl : local(src), {signal: AbortSignal.timeout(45000)}); assert.equal(r.status, 200, `Image unavailable: ${src}`); assert(r.headers.get("content-type")?.startsWith("image/"), `Not an image: ${src}`); await r.arrayBuffer(); if(++checkedImages % 40 === 0) console.log(`Checked ${checkedImages} images`); });
const metrash = await get(`${origin}/entities/metrash`);
assert(/<meta name="robots" content="[^"]*noindex/.test(metrash));
assert(metrash.includes('"name":"قطر"'));
assert(!metrash.includes('metrash2.gov.eg'));
assert(howToCount < articles / 4, 'HowTo must be used selectively if present');
console.log(JSON.stringify({ pages: urls.length, articles, howToCount, titlesOver60Characters: longTitleCount, guidesWithInlineDiagrams: diagrams, internalLinks: links.size, images: images.size, result: "PASS" }));


