# Store landing implementation

Routes: `/services/stores`, `/stores` (308), `/admin/leads`.

The approved HTML supplies the appearance; the supplied requirements supply behavior. The user's later clarification replaces email/Telegram notification with requests in the existing admin system. No customer payments or accounts are introduced.

## Data and configuration

- `config/pricing.ts` is the source for launch price, renewal, split, delivery days, calculator and assistant facts.
- `content/landing.ar.json` holds landing copy and fixed questions. Unspecified add-on prices say “سعر حسب العرض”; support hours and extra-hour rates are set in the service contract. No invented amounts or testimonials.
- Chips work locally. Only free text calls the server. The server accepts enum updates, computes the next missing field and supplies fixed pricing replies. Invalid/late model output falls back to fixed questions.
- The browser stores the current draft in sessionStorage. No chat persistence on the server before submission. Submitted transcripts redact password/card patterns; model input also strips contact details and links.
- `/api/leads` validates origin, bounded JSON, enums, real international phone number, consent and Turnstile before the secret-authenticated intake RPC. Success appears only after a database receipt. Idempotency prevents duplicate submissions.
- Admin uses the existing `cms_admins` authorization and existing HttpOnly cookie route. Filters, status, notes, full transcript and copyable work brief are implemented. Visible lists refresh every 30 seconds. Updates use a version guard; restore the last saved version after a concurrent edit.
- A protected daily cron purges store requests after 12 months. No service-role key is required.

## Hosting

Verified production is Vercel project `prj_GvzTCMz7VvyslHpXgfxjBUApCZnS`, canonical `https://www.lusaill.online`. The supplied document's Coolify reference is superseded by the actual repository and live deployment.

Existing production variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `LUSAIL_ORDER_INTAKE_KEY`, `LUSAIL_OPENROUTER_API_KEY`, `CRON_SECRET`. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` for the intended environment, allow that hostname in Turnstile, then rebuild. The existing production-only variables also need an appropriate preview scope before a real preview can exercise storage/model calls. Do not copy secrets into Git, chat, reports or browser code.

The default model matches the existing service assistant. `LUSAIL_OPENROUTER_MODEL` can override it. Model calls require the durable quota to be available in production; a database outage leaves local questions/chips working and avoids consuming model tokens. Quota: 30 messages per source per 10 minutes; lead intake: 8 per hour. Address hashes use the existing server key.

## Release gate

The Supabase project `sikeoqsmneywwsqehcum` was INACTIVE at verification. The user is restoring it and preparing Turnstile. The migration has not been applied to hosted Supabase.

Before production:

1. Restore the existing project. Inspect hosted `cms_admins`, existing intake functions/schema and advisors. Apply the migration after confirming compatibility and the existing intake-key hash; run security advisors again.
2. Configure Turnstile and preview environment scopes; redeploy the preview. Do not retrieve or publish secrets.
3. Submit a clearly labeled test request with user-authorized test contact details. Verify the real receipt, one stored row, every field, transcript and source, admin visibility within one minute, notes/status update and non-admin denial. Do not silently delete hosted test data.
4. Check the actual OpenRouter extraction path, timeout fallback and Turnstile rejection. Confirm analytics in GA4 DebugView and configured Meta/Snap test tools; event hooks alone do not validate advertising tags.
5. Measure mobile Lighthouse/Core Web Vitals on the deployed preview. Lighthouse/Core Web Vitals have not been certified. The pre-market-update build measured 181,975 gzip bytes of initial JavaScript across nine script chunks, exceeding the 120 KB target; the shared Next/React/runtime chunks alone totaled 129,826 gzip bytes. This is not a fresh measurement of the Qatar build. Budget compliance is an open release gate, requiring optimization or an explicitly revised architecture/budget.
6. Confirm contract-dependent prices/support hours, then merge and deploy only to the verified project. Keep production unchanged until the acceptance gates pass.

## Validation commands

`npm run test:stores`, `npm run lint`, `npm run seo:qa`, `npm run build`, `node tests/stores-http.mjs http://127.0.0.1:4175`, `node scripts/check-site.mjs http://127.0.0.1:4175 --skip-external-images`.

The HTTP test is local-only and expects missing integration credentials; it never creates a real lead. A separate isolated PostgreSQL fixture validated migration syntax, anonymous access denial, invalid secret denial, idempotency, quota, admin RLS/column grants and retention. It does not replace hosted Supabase/PostgREST testing.

## Markets — Qatar first

The default service territory is Qatar (`qa`), with QAR/ريال قطري, +974 examples and Qatar delivery coverage. The existing launch price remains 3,000 QAR; no currency conversion is applied. `config/store-markets.ts` centralizes country identity, currency precision, phone examples, payment categories, delivery wording, locale/time zone and enablement. `config/pricing.ts` contains explicit market prices and durations. UAE (`ae`), Saudi Arabia (`sa`) and Kuwait (`kw`) are registered but disabled and unpriced. New markets can be added to this registry and the price configuration without rewriting landing components.

`getStoreCopy` resolves country-specific copy; the page title, structured data, calculator, assistant and social image use the active market. Landing hreflang/Open Graph locale use ar-QA/ar_QA without changing the Egyptian editorial site's defaults. The public page currently targets only Qatar and does not display a future-market selector. Enabling a future market requires approved local pricing and commercial/payment/delivery review. Changing the default market then selects its configuration at build time; simultaneous country routes can reuse these helpers when that expansion is launched.

Card, Apple Pay and cash-on-delivery choices describe merchant requirements, not an assertion that a particular provider is already contracted. Gateway availability is subject to the chosen provider. KNET remains a Kuwait-specific option in the registry and cannot appear in Qatar answers, model extraction or accepted leads.

Each request stores `market` and `currency_code`, computed by the server, and its brief includes both. Admin lists can filter by market. SQL checks enforce matching market/currency pairs and prohibit Kuwait-only payments outside Kuwait. The initial migration is still unapplied, so these fields are incorporated into that pending migration; no hosted rows were rewritten.

Draft storage is namespaced by market (`lusail-store-request-v2:<market>`), preventing the previous Kuwait-oriented draft from being restored into the Qatar conversation. International E.164 contact validation still accepts customers with a valid overseas phone number.
