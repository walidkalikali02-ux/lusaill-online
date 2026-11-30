# Design QA: Lusail stores

**Scope:** visual fidelity and browser interactions for `/services/stores`. Production release acceptance is separate and remains blocked by inactive hosted Supabase, missing Turnstile configuration and uncompleted performance/advertising integration gates.

## Evidence and normalization

Source truth: the user-approved `صفحة هبوط متاجر لوسيل.html`, safely decoded and served locally; source captures are in the task workspace `work/qa/source-*`.

Implementation: the Next.js route, rendered in the in-app browser. Landing components in the matched post-fix captures are the same components used in the successful production build. The later rebase preserved the November 30 articles-directory/sitemap updates; it did not change this landing layout.

- CSS viewport: 1440 × 1100, device pixel ratio approximately 1.
- Source desktop viewport image: 1425 × 992; implementation viewport image: 1424 × 992. The browser capture omitted the scrollbar/cropped the visible render surface. Crop the extra source pixel; do not rescale typography.
- Initial state: empty conversation, zero of nine answers, default calculator 5000/25%, FAQ closed.
- Full-view comparison: [desktop overview](docs/stores-evidence/desktop-overview.jpg), from the matched top-of-page captures after the button-color fix.
- Post-fix focused comparison: [hero/chat](docs/stores-evidence/desktop-after-fixes.jpg). Normalize the source crop to y=155 and compare the matching implementation visible region at scrollY=155. The implementation input has a keyboard focus ring; that intentional state is not a mismatch.
- Post-fix FAQ comparison: [FAQ](docs/stores-evidence/faq-after-fixes.jpg). Normalize the 24-pixel scroll-margin offset. Native rows then align in height, typography, width and spacing.
- Responsive evidence: [360-pixel mobile](docs/stores-evidence/mobile-360.jpg). The existing source has no complete mobile spec; the supplied requirements explicitly set a 32px heading, stacked rows, full-width chat and a sticky CTA below the chat. Those requirements determine the adaptation.
- New social image: [1200 × 630 image](docs/stores-evidence/opengraph.png), rendered from the actual `ImageResponse` route and inspected after the Arabic word-order fix.

Fresh full-page production captures were also saved for 360, 768, 1280 and 1440. This browser's tiled capture shifts/clips the first tile when a viewport override is active. Those first tiles were not used to judge fidelity or filed as page overflow. Matched viewport captures and normalized focused comparisons above are the visual evidence; live DOM geometry independently confirmed no body overflow at the required widths.

## Findings and fixes

1. **[P1, fixed] Primary CTA labels invisible.** A scoped default anchor rule overrode filled-button foreground colors. Lower its specificity so component colors win. The overview and post-fix comparison show readable white labels on green.
2. **[P2, fixed] FAQ rows became too tall.** The minimum summary height was added inside a padded details element. Move the padding onto the clickable summary and retain a 44px minimum target. The normalized FAQ comparison confirms the reference rhythm.
3. **[P2, fixed] Assistant icon drift.** A generic bolt replaced the reference mark. Restore the exact SVG asset from the approved HTML. The post-fix chat comparison shows the original mark.
4. **[P2, fixed] Social-image Arabic word order.** The image renderer shaped words but laid out the sentence in the wrong order. Use explicit word boxes in a reverse row, preserving numeric order. The inspected final PNG reads correctly from the right.
5. **[P2, fixed] Text extraction rejected local requests.** Next normalized the loopback request URL to localhost. Validate the actual HTTP Host and protocol without trusting forwarded host headers; a regression test covers foreign origins. Browser free-text extraction now fills multiple fields.

## Required fidelity surfaces

- **Typography:** IBM Plex Sans Arabic 400/500/600/700 through next/font, display swap. Desktop headline 52px, mobile 32px; section headings 36/28px, body 15–19px, line-height 1.7. Wrapping, weight, readable Arabic shaping and hierarchy align in the comparisons.
- **Spacing/layout:** original RTL column order, 1200px content maximum, section order, alternating backgrounds, card radii/borders and chat proportions retained. Chips have the required 44px tap targets; their small height increase over the mock is intentional. Tables scroll inside their containers.
- **Color/tokens:** forest #19382B, cream #FFFDF7, sand #F3EAD2, sage fills and original ink/line tokens match the source. Selected, disabled and focus states are distinct. Disabled send is deliberately dimmer than the static mock.
- **Image/asset quality:** no fabricated customer art or logos. The letter mark is retained from the HTML, the assistant SVG is copied from the source and the existing arrow icon is reused. Social image is sharp at 1200 × 630 and uses the licensed local font.
- **Copy/content:** all fifteen sections retained in the approved order, with the source's eleven actual FAQs. Prices, split, delivery and renewal interpolate from one configuration. Unknown add-on amounts use quote wording; support hours are contract-dependent. The unsupported weekly-client claim and visible bracket placeholders were removed.

## Interaction and accessibility checks

Browser verified: chips through all nine answers; multi-select payment confirmation; invalid phone error; summary; single-field edit; refresh/session recovery; restart; package CTA preselection; free text filling multiple fields; fixed pricing answer; redaction warning; three calculator cases; native FAQ expand/collapse; mobile sticky CTA returning focus; admin sign-in state. Browser console errors/warnings checked: none in these tested states.

Live DOM width checks: 360, 768, 1280, 1440. No page-level horizontal overflow; table internals may scroll. Chat has a labeled input and polite log, real buttons with pressed state, visible keyboard focus, reduced-motion-aware scrolling and a clear disabled submission state while configuration is missing.

## Qatar market update — 30 November 2026

The user's latest instruction makes Qatar the launch market. Country copy, currency labels and payment choices intentionally supersede the Kuwait-specific text in the original HTML. Typography, colors, section order and landing CSS are unchanged. The service metadata now uses ar-QA/ar_QA and only QA in areaServed; future markets are configuration entries, not public launch promises.

Fresh browser checks on the Qatar version passed all nine conversation steps, the +974 contact example and summary, payment multi-selection, draft recovery after refresh and restart. “All” selects Visa/Mastercard, Apple Pay and cash on delivery, with no KNET. Submission remains visibly unavailable while Turnstile is unconfigured. The calculator produced 7,200 QAR commission / 4,200 QAR saving for 3,000 monthly sales at 20%, then returned to 15,000 / 12,000 QAR at 5,000 and 25%. No console warnings/errors were captured in these states.

Fresh [Qatar mobile evidence](docs/stores-evidence/qatar-mobile.jpg) shows the 360px viewport at scrollY=0. DOM geometry checks at 360/768/1280/1440 again found no page-level horizontal overflow. The viewport-override desktop capture still clips the right edge in this browser, so it is excluded as pixel-comparison evidence; the matched baseline comparisons above remain the layout reference. Current country-specific wrapping and controls were also inspected in the live page.

13 logic tests, local HTTP checks and isolated PostgreSQL checks cover country defaults, currency precision, rejected future markets, rejected Qatar/KNET answers and mismatched market/currency records. These do not claim the hosted database has been activated. The Vercel preview build for 261ac820778d6d96eb15701e6398a202b2090649 reached READY on the approved project and returned the Qatar page successfully; the subsequent metadata/QA commit must also pass its preview build.

## Remaining release checks

Real Turnstile, OpenRouter calls, hosted persistence, admin data/edits and one-minute queue arrival require the real environment. SQL authorization was tested separately in isolated PostgreSQL. The pre-market-update initial JS measured 181,975 gzip bytes and exceeded the specified 120 KB budget; that is not a fresh Qatar-build measurement. Lighthouse targets and GA4/Meta/Snap debug delivery remain unverified. These are release gates, not claims of completed production acceptance.

## Implementation checklist

- [x] Fix P1/P2 visual mismatches and compare the revised captures together with the source.
- [x] Verify the five fidelity surfaces and core local interactions.
- [x] Preserve real errors and disabled states instead of showing fake submission success.
- [ ] Complete the separate hosted integration/performance release gates before production.

**Follow-up polish:** P3 only: recapture a single clean full-page image when the browser's viewport-override tile capture is reliable. No remaining actionable P0/P1/P2 visual mismatches in the matched evidence.

final result: passed
