# Store request release verification — 1 December 2026

**JavaScript budget: passed. Hosted intake acceptance: pending configuration and end-to-end testing.** The code and preview are reviewable, but the hosted browser → lead API → Supabase → admin follow-up story has not passed.

## Request and follow-up

The visitor prepares a Qatar store request in `/services/stores`. After consent and Turnstile, `/api/leads` validates it, derives the market/currency and work brief, and calls the secret-protected intake RPC. A successful UI receipt must match the submitted UUID. `/admin/leads` uses the existing admin account and HttpOnly session to list the request, read the transcript, and update its status and team notes.

This review fixed authorization outages being mistaken for expired sessions, uncaught transcript/logout failures, stale polling responses, and follow-up fields failing to adopt new saved values. Clean editors adopt incoming updates; unsaved notes stay intact. A stale edited record requires reviewing/restoring the latest saved version. The database version guard still rejects concurrent overwrites.

## Confirmed checks

- 16 logic tests passed, including preservation of unsaved notes, adoption of newer saved follow-up, market validation, phone validation, calculator and redaction.
- 8 server HTTP-boundary tests passed: challenge rejection, matching database receipt, server-derived QAR, administrator filtering, outage/authorization distinction, versioned updates, the scoped HttpOnly cookie, and including quota latency inside the full chat deadline.
- The server tests use synthetic responses for Supabase and Turnstile. They are not evidence of a real hosted database write or a solved production challenge.
- Full lint has no errors and the same five pre-existing warnings in editorial files. TypeScript passed. SEO QA passed with existing description warnings elsewhere.
- Vercel built performance code commit `00f46f713af044f80e4d9ac6bc2eb252a3a246ae` successfully on project `prj_GvzTCMz7VvyslHpXgfxjBUApCZnS` and reached READY (`dpl_2tDfvRfqwKULxLVb9xG8UE7NnSXf`). Local production builds were blocked by Windows EPERM errors creating `.next` directories; the hosted build is the build evidence.
- Local HTTP checks passed for Qatar markup/locale, SSE extraction/pricing, validation/origin checks, unavailable intake, private admin/cron access and the redirect.
- The full repository crawler passed against that exact performance build: 438 sitemap pages, 66 articles, 1,163 internal links and 904 image entries, with 720 images fetched and external image downloads excluded. It recognizes valid `data-next-head` attributes and explicitly verifies the stores Service/FAQ/provider graph. It also checked home/article HTML, covers, canonical/robots/schema, pagination and internal discovery. Temporary authenticated HTTP access stayed within the deployment origin; transient network interruptions from earlier attempts were resolved before this completed pass.
- The browser passed chips through all nine answers, invalid/valid Qatar contact input, review, reload recovery and restart after lazy loading contact validation. A full free-text project description filled all eight project fields even with a delayed service. No browser console warnings/errors were captured. The hosted browser was blocked by its client; authenticated HTTP checks verified the real Vercel build, while interactive checks ran locally.
- The server chat budget is 6.5 seconds including durable quota, leaving margin for the browser's eight-second fallback. Deterministic explicit answers are also retained in the browser if the API is unavailable. A controlled timing test verified the model gets only the remaining budget after a slow quota check.

## Performance

Unique initial external JavaScript for modern browsers now measures **119,274 bytes gzip** against the strict **120,000-byte** limit. This is 21.3% below the previous 151,541-byte build, and 34.8% below the earlier 183,030-byte baseline. The unchanged gzip level 6 method counts every initial modern script, including Next's Pages manifests. Compatibility-only `nomodule` scripts add 39,627 bytes, bringing the all-script total to 158,901 bytes; modern browsers do not execute those compatibility scripts. HTML-embedded page data, CSS and fonts are separate metrics.

Only the standalone stores landing uses static Pages Router rendering; the rest of the site, APIs and admin stay on the App Router. The same approved markup/CSS, font, canonical, ar-QA alternates, social image and schemas are retained. Pricing tokens resolve during the build. The browser loads free-text extraction on the first message, full phone validation on contact input/recovery, the challenge widget on review and analytics after interaction. The two store icons no longer import the whole site icon map. Chips and the calculator remain available immediately.

`node scripts/check-stores-js.mjs <origin>` reproduced the passing result against the exact READY preview, using temporary authorized deployment access. It rejects login HTML/development assets. Per-file evidence and previous measurements are in [javascript-budget.json](stores-evidence/javascript-budget.json). This result does not certify mobile Lighthouse/Core Web Vitals or actual advertising-event ingestion.

## Hosted blockers

At the last integration check on 30 November, Supabase project `sikeoqsmneywwsqehcum` (`lusail`) was INACTIVE and restore was rejected due to the active free-project limit. No other project was changed. The user is preparing the existing project and Turnstile while this performance pass proceeds. These external dependencies were not rechecked during the performance work. The stores migration has not been applied by this task to the hosted database.

At that integration check, both Turnstile variables were absent. Public Supabase URL/publishable-key configuration was added only to Preview branch `codex/stores-landing-nextjs`; the appropriate branch-scoped server configuration still needs to be verified once the user finishes setup. No Production secret scopes were broadened and no credential values are recorded here.

## Remaining acceptance steps

1. Resolve the account project limit and reactivate the existing `lusail` project. Inspect its real schema, admin authorization and intake-key hash, then apply the reviewed migration and run security advisors.
2. Configure Turnstile for the intended hostname/environment and the necessary Preview credentials. Rebuild the exact reviewed commit. Use the existing admin account; enter any needed credentials directly in the site.
3. Submit one clearly labeled test request through the real page. Record the receipt UUID and verify exactly one stored row with the expected market, QAR currency, fields, brief, transcript and source. Confirm it appears in the admin queue within one minute.
4. Update the controlled test record from new to contacted/quoted and finally closed as a test, with team notes. Refresh and verify persistence. Test non-admin denial and stale-version rejection without touching unrelated requests. Keep hosted test data clearly labeled; do not silently delete it.
5. Verify real model extraction, challenge rejection and recovery. Complete mobile Lighthouse and analytics debug checks, and retain the passing JavaScript budget when rebuilding with the final configuration.

The production domain remains on main commit `47adeb2b904623add7368fc1326bbaa712d1b5c9`. No production release was performed.
