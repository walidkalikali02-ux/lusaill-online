# Services sales-page expansion — 3 December 2026

## Scope

Expand the existing `/services` catalog into a substantive sales page while retaining its approved identity, five real offerings, configured prices, service URLs and initial JavaScript budget. The original visual comparison in `design-qa.md` applies to the earlier, shorter version.

The expanded page explains benefits, fit, possible deliverables, required preparation and an illustrative scenario for each service. Additional sections cover the store offer, a goal-based chooser, scope/delivery/cost expectations, four process steps, eight FAQs and a closing request section. Examples are labeled illustrative; there are no invented customers, testimonials, scarcity claims or conversion guarantees.

## Commercial grounding

- `lib/service-orders.ts`: actual offerings, website price, intake questions and supported request/detail paths.
- `config/pricing.ts`: store price, annual billing, conditional launch duration, platform commission and the exclusions for domain/payment-provider fees.
- `content/landing.ar.json`: existing store management/ownership statements.
- `config/store-markets.ts`: active Qatar market, locale and currency; future market entries remain configuration only.

Text placeholders are resolved in `getStaticProps`. The copy module is used only by that build-time function; native `<details>` provides FAQ disclosures. No new packages, client state, APIs or order-writing behavior are introduced.

## Verification

- Local rendered HTML: HTTP 200; 1,639 words in the main content; eight FAQ disclosures; 14 internal anchor links resolve; one H1 and valid heading progression; no unresolved commercial placeholders.
- Hosted preview: build and TypeScript passed. All ten existing request/detail destinations return HTTP 200, including the store chat entry; the store pricing anchor exists.
- Initial modern-browser script size, gzip level 6: services 115,094 bytes; stores 119,583 bytes. Both are below 120,000 bytes. Legacy nomodule scripts and embedded page data are excluded from this established budget.
- Full ESLint: no errors, five pre-existing warnings outside this change. SEO QA: no errors, four pre-existing description warnings outside this change.
- Full built-site crawl passed. One unrelated knowledge-page request failed during the first run because of a transient connection error; the same preview page returned HTTP 200 through Vercel, and the subsequent complete crawl passed. No application change was needed for that request.
- Small bronze labels on the new tinted sections use a darker foreground for legibility. This last CSS-only refinement does not change page content or interaction logic.

## Verification limits

Browser control repeatedly timed out while connecting to the service. New desktop/mobile screenshots, native FAQ opening/closing and rendered geometry could not be verified in this revision. The CSS retains the existing responsive breakpoints and image treatment; this is not claimed as a completed visual QA pass. Per the Sites workflow, appropriate automated checks and authorized publication may continue when preview infrastructure is unavailable.

Real order delivery/admin persistence is a separate previously pending Supabase/Turnstile dependency. No final order was submitted, and no conversion uplift or analytics ingestion is claimed.
