# Design QA: Minimal social design service

Route: /services/social-design. User-selected visual: first displayed image in the Minimal refinement set. Previous catalog QA is retained in [the catalog report](docs/services-catalog-design-qa.md).

## Evidence and normalization

Source visual truth: [selected Minimal reference](docs/social-design-evidence/reference.jpg), originally C:/Users/User/.codex/generated_images/01a2268d-09c5-7691-8a3d-e8b926d48625/exec-9d3d128a-30e2-42f3-876b-553325483896.png (772 × 2036; prompt specified 1440px desktop width).

Implementation: localhost Next.js route, captured with Codex in-app browser. CSS viewport 1440 × 1000; native full-page screenshot 1424 × 4547, CSS content width 1424.8, approximately 1× density with scrollbar excluded. [Full-view combined comparison](docs/social-design-evidence/comparison-full.jpg) proportionally normalizes implementation to 772 × 2465. No aspect ratio stretching or height matching. State: Arabic RTL, light theme, all artwork loaded, six FAQ items closed.

The full-page export was refreshed with a tall logical viewport (browser capped at 4096px) to paint offscreen imagery. It shows an unfocused hidden skip-link export artifact and Next development badge. Read-only DOM verified skip link top -80px and focus false. The separate [neutral hero viewport comparison](docs/social-design-evidence/comparison-hero.jpg) has scrollY 0, BODY focus, and no visible skip link. These artifacts are not production content.

[390px mobile evidence](docs/social-design-evidence/mobile.jpg); 768px tablet and 320px narrow screens were also inspected. No horizontal overflow or unusable controls. At 320px, document scroll width was 305px with browser scrollbar. Original captures and earlier comparisons remain under the task workspace outputs/social-design-*.

## Findings and iteration history

Initial comparison found P2 typography/hierarchy drift: desktop copy, lead and primary actions appeared too small after density normalization; hero copy sat too low. Evidence: workspace outputs/social-design-comparison-full-v1.jpg and comparison-hero-v1.jpg, both combining source and browser capture.

Fix: desktop body 20px, lead 28px, primary/FAQ summary 22px, button minimum height 64px. Explicit hero copy alignment and adjusted hero padding. Smaller-screen overrides preserve readable proportions.

Post-fix full and focused comparisons linked above were opened and reviewed together. Heading wrapping, hero proportions, imagery, restrained surfaces, section sequence and action hierarchy preserve the selected design. No actionable P0/P1/P2 findings remain.

## Required fidelity surfaces

- Fonts: computed IBM Plex Sans Arabic, weights 400–700. H1 78px desktop with responsive scaling; content copy 20px desktop / 16px smaller screens. Arabic wrapping and punctuation remain legible; no truncation.
- Spacing/layout: split hero, three-format gallery, benefit list, deliverable rows, pale four-step band, quote/checklist, FAQ rows and final CTA retained. Mobile stacks with 20px side margins. No nested cards or heavy decorative surfaces.
- Colors/tokens: forest #12392b, near-white #fafaf8, muted #4e544f, neutral rules, restrained bronze step/focus accents. Keyboard outlines visible; reduced motion respected.
- Images: four individual generated WebPs reproduce skincare hero, launch, carousel and architectural story subjects. Embedded artwork typography remains raster. No CSS/div/SVG artwork substitutes. Existing LusailMark and standard Heroicons retained, native asset aspect ratios and descriptive Arabic alternatives provided. All four loaded and were visually inspected.
- Copy: same headings and section roles; scope, optional copy/templates/source files, languages, reviews and quote preparation are intentionally expanded for the user's request for more detail. This lengthens the page without changing the visual system. Examples explicitly illustrative; no invented clients, prices, guarantees, deadlines or results.

## Interactions and verification boundary

- Primary CTA visibly opened /services/request?service=social-design with heading “طلب تصميم منشورات التواصل” and first question about platforms/sizes. No order submitted.
- Format links and “ما الذي تحصل عليه؟” navigate to actual sections.
- FAQ pointer open/close works. Enter sets the first details open attribute; Enter closes it. All six closed for final comparison.
- Console error scan returned an empty array after navigation/interactions. 1440px desktop, 768px tablet, 390px mobile and 320px narrow layouts were inspected.
- Real submission/admin follow-up still depends on earlier Supabase/Turnstile setup and is not claimed as verified by this page change.

## Implementation checklist

- [x] Exact selected visual resolved; individual assets placed.
- [x] Responsive design and detailed credible copy implemented.
- [x] Full and focused combined comparison performed.
- [x] P2 issues fixed, revised comparison reviewed.
- [x] FAQ, anchors, request navigation and console checked.

P3 follow-up: tiny supplied masthead spacing and exact generated artwork lettering differ from the mock. Live brand components and production readability are retained. Build/crawl/performance evidence is recorded separately; visual QA does not assert backend delivery or conversion uplift.

Production follow-up: the neutral 1280px browser viewport revealed a third headline line and a lower first CTA. A font-size-only breakpoint at 1101–1439px now retains the two-line headline in that range; the selected 1440px design and mobile layout are unchanged. Post-fix browser checks at 1280, 1366 and 1440px all showed two heading lines and no overflow. At 1280px the H1 is 64px / 90.88px line height, 181.75px total height; the primary CTA ends at 654px, inside a 720px-high viewport. Evidence: task workspace outputs/social-heading-fit.jpg. This resolves the follow-up P2 finding; no P0/P1/P2 findings remain.

final result: passed
