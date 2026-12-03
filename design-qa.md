# Design QA: Lusail services catalog

Historical visual comparison for the original short catalog. The user requested a longer sales page on 3 December 2026; see [the expansion QA and verification limits](docs/services-sales-content-qa.md) for that revision. The image comparisons and final result below refer to the earlier design-matching scope.

Date: 2026-12-02. Route: `/services`. Selected visual: displayed option 1.

## Evidence and normalization

- Source visual truth: [selected concept](docs/services-evidence/selected-concept.jpg), originally `outputs/services-concept-1.png` in the task workspace (1024 × 1536 pixels).
- Implementation: [browser-rendered desktop capture](docs/services-evidence/desktop.jpg), localhost Next.js route. CSS viewport 1024 × 1536; browser capture 1008 pixels wide, approximately 1× density, scrollbar excluded. Use the top 1536 pixels of the full-page capture. Crop the source's last 16 pixels; do not stretch either image.
- State: Arabic RTL, light theme, catalog at top, initial navigation state, all images loaded. Source ends during the video row; Excel/social/process continue the same visual system using existing service data.
- Full-view comparison before fixes: [iteration 1](docs/services-evidence/comparison-before.jpg). This initial overview horizontally normalized the source by 1.5%; corrected in the final comparison.
- Full-view comparison after fixes: [iteration 2](docs/services-evidence/comparison-after.jpg), source left, implementation right, both cropped to 1008 × 1536.
- Final performance iteration: the same catalog was prerendered through the existing Pages Router pattern. Responsive image attributes are generated with Next `getImageProps` at build time; tracking activates after interaction as on the stores landing. Desktop/mobile captures and the full/focused comparisons above were refreshed after this change and opened together with the selected source. No new actionable P0/P1/P2 differences were found.
- Focused typography, hero and icon-strip comparison: [hero after fixes](docs/services-evidence/hero-after.jpg).
- Responsive adaptation: [390-pixel mobile](docs/services-evidence/mobile.jpg). No separate mobile target was supplied; copy stacks above imagery with readable type and horizontally scrollable service navigation. Browser geometry also checked at 360, 768 and 1440 pixels.

## Findings and comparison history

1. [P2, resolved] Initial hero copy sat too low, store title was oversized, and featured section began too low. Evidence: iteration 1. Changed hero asymmetric padding and paragraph spacing, reduced store/secondary title sizes, and reduced icon-strip and featured padding. Recaptured and compared iteration 2 plus the focused hero. Header, hero boundary, icon strip, and featured image now follow the selected proportions; no actionable P0/P1/P2 remains.
2. [Expected] Real catalog descriptions and the configured website price (500 QAR monthly) are retained. The website row is taller than the illustrative mock. Store price comes from the existing Qatar configuration (3,000 QAR annually). No competitor-only capabilities, metrics or product lines were added.
3. [Expected] Generated device photographs reproduce the selected subject, lighting, travertine, leaves and palette; tiny content inside device screens differs. Images are labeled illustrative. Existing Lusail logo is preserved; standard Heroicons SVG assets include their license.

## Required fidelity surfaces

- Fonts/typography: existing IBM Plex Sans Arabic, 700 display weight and readable body/UI weights; two-line hero heading preserved, correct RTL order, no clipping. Minor font-outline differences from generated reference remain P3.
- Spacing/layout: ivory masthead, full-bleed hero, five-item strip, right-edge store photo, left copy, then open editorial rows with landscape thumbnails. Mobile stacks content; body scrollWidth equals clientWidth at 360/390/768/1440.
- Colors/tokens: forest `#12392b`, ivory `#faf8f4`, bronze `#91652e`; readable dark copy and white primary-button labels. No added gradients or synthetic art.
- Images/assets: six WebP photographs, correct crop/aspect ratio, responsive sizes, preloaded hero and lazy supporting images. No broken images, placeholders or custom vector drawings.
- Copy/content: five existing services, correct request/detail URLs, Qatar pricing, illustrative-image note and process steps. No invented customers, reviews or integration-success claims.

## Interaction and accessibility checks

- Hero/process anchors and all five service-anchor targets exist; process CTA navigates to its section.
- Website request CTA opens the correct existing assistant; choosing a website type advances from 0 to 1 of 10 answers. No final order submitted.
- Semantic headings/landmarks, image alternatives, descriptive request link labels, visible focus styles and reduced-motion support are present.
- Browser console check found no errors. Next dev emitted an existing smooth-scroll advisory during route transition, outside this catalog-only change.
- Database delivery/admin tracking remain separate from visual acceptance and depend on previously pending Supabase/Turnstile configuration.

## Implementation checklist

- [x] Implement selected first design on existing route.
- [x] Preserve service data, prices and request/detail navigation.
- [x] Compare full view and focused regions; fix P2 differences and recapture.
- [x] Check desktop, tablet, mobile, image loading and assistant entry.

## Follow-up polish

- [P3] Generated reference font contours and arrow details differ slightly from installed typeface/current buttons; hierarchy and usability are preserved.

final result: passed
