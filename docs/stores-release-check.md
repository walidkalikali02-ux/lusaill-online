# Store request release verification — 30 November 2026

**Release status: blocked.** The code and preview are reviewable, but the hosted browser → lead API → Supabase → admin follow-up story has not passed. Do not merge or publish this as a verified live intake flow.

## Request and follow-up

The visitor prepares a Qatar store request in `/services/stores`. After consent and Turnstile, `/api/leads` validates it, derives the market/currency and work brief, and calls the secret-protected intake RPC. A successful UI receipt must match the submitted UUID. `/admin/leads` uses the existing admin account and HttpOnly session to list the request, read the transcript, and update its status and team notes.

This review fixed authorization outages being mistaken for expired sessions, uncaught transcript/logout failures, stale polling responses, and follow-up fields failing to adopt new saved values. Clean editors adopt incoming updates; unsaved notes stay intact. A stale edited record requires reviewing/restoring the latest saved version. The database version guard still rejects concurrent overwrites.

## Confirmed checks

- 16 logic tests passed, including preservation of unsaved notes, adoption of newer saved follow-up, market validation, phone validation, calculator and redaction.
- 8 server HTTP-boundary tests passed: challenge rejection, matching database receipt, server-derived QAR, administrator filtering, outage/authorization distinction, versioned updates, the scoped HttpOnly cookie, and including quota latency inside the full chat deadline.
- The server tests use synthetic responses for Supabase and Turnstile. They are not evidence of a real hosted database write or a solved production challenge.
- Full lint has no errors and the same five pre-existing warnings in editorial files. TypeScript passed. SEO QA passed with existing description warnings elsewhere.
- Vercel built code commit `d641ba1386403d95adbd75aa1cc257c28ab6b60e` successfully on project `prj_GvzTCMz7VvyslHpXgfxjBUApCZnS` and reached READY. Local production builds were blocked by Windows EPERM errors creating `.next` directories; the hosted build is the build evidence.
- Local HTTP checks passed for Qatar markup/locale, SSE extraction/pricing, validation/origin checks, unavailable intake, private admin/cron access and the redirect.
- The unchanged repository crawler, with its Qatar hreflang expectation corrected, passed against that exact protected Vercel build: 438 sitemap pages, 1,163 internal links and 904 image entries. External image downloads were excluded. This also checked home/article HTML, covers, canonical/robots/schema, pagination and internal discovery after conditional loading of site chrome.
- The browser passed chips through all nine answers, invalid/valid Qatar contact input, review, reload recovery and restart after lazy loading contact validation. A full free-text project description filled all eight project fields even with a delayed service. No browser console warnings/errors were captured. The hosted browser was blocked by its client; authenticated HTTP checks verified the real Vercel build, while interactive checks ran locally.
- The server chat budget is 6.5 seconds including durable quota, leaving margin for the browser's eight-second fallback. Deterministic explicit answers are also retained in the browser if the API is unavailable. A controlled timing test verified the model gets only the remaining budget after a slow quota check.

## Performance

Using the same authenticated Vercel deployment access and gzip level 6, unique initial external JavaScript for modern browsers decreased from **183,030** to **151,541 bytes** (17.2%). Compatibility-only `nomodule` scripts are reported separately; including them gives 191,168 bytes after the changes. RSC data embedded in HTML is outside this JavaScript-file metric.

The original **120,000-byte target still fails**. Site/project chrome and analytics implementation are now loaded conditionally; full international phone validation loads only when contact details need it, with the same validation on the server. This does not certify Lighthouse/Core Web Vitals, real advertising-event delivery, or the complete production performance requirements. `node scripts/check-stores-js.mjs <origin>` reproduces the check for an accessible production build and rejects login HTML/development assets. Per-file evidence is in [javascript-budget.json](stores-evidence/javascript-budget.json).

## Hosted blockers

The connected Supabase project `sikeoqsmneywwsqehcum` (`lusail`) remains INACTIVE. An attempted restore was rejected because the account has reached its active free-project limit. No other project was paused, deleted or upgraded. The existing stores migration remains unapplied to the hosted database.

`NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` were absent from Vercel. Public Supabase URL/publishable-key configuration was added only to Preview branch `codex/stores-landing-nextjs`. The server intake key and OpenRouter key still require appropriate branch-scoped Preview configuration; Production secret scopes were not broadened. No credential values are recorded here.

## Remaining acceptance steps

1. Resolve the account project limit and reactivate the existing `lusail` project. Inspect its real schema, admin authorization and intake-key hash, then apply the reviewed migration and run security advisors.
2. Configure Turnstile for the intended hostname/environment and the necessary Preview credentials. Rebuild the exact reviewed commit. Use the existing admin account; enter any needed credentials directly in the site.
3. Submit one clearly labeled test request through the real page. Record the receipt UUID and verify exactly one stored row with the expected market, QAR currency, fields, brief, transcript and source. Confirm it appears in the admin queue within one minute.
4. Update the controlled test record from new to contacted/quoted and finally closed as a test, with team notes. Refresh and verify persistence. Test non-admin denial and stale-version rejection without touching unrelated requests. Keep hosted test data clearly labeled; do not silently delete it.
5. Verify real model extraction, challenge rejection and recovery. Complete mobile Lighthouse and analytics debug checks. Resolve the JavaScript budget before approving publication.

The production domain remains on main commit `47adeb2b904623add7368fc1326bbaa712d1b5c9`. No production release was performed.
