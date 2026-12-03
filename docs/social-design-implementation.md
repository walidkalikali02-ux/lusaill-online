# Social design service — Minimal implementation

The user selected the first displayed image from the Minimal refinement set. Visual source: `exec-9d3d128a-30e2-42f3-876b-553325483896.png` (772 × 2036 raster; design prompt specified 1440px desktop width).

Existing `/services/social-design` is retained. The marketing page uses the same lightweight prerendered Pages Router architecture as `/services` and `/services/stores`, with build-time copy and responsive `getImageProps` attributes. No package, API, form submission, database or admin changes are included. Requests continue to `/services/request?service=social-design`.

Asset inventory: square skincare hero (1024 × 1024), square launch post (1024 × 1024), carousel pair (1024 × 752), vertical story (720 × 1280). Built-in ImageGen produced each raster separately from measured reference crops; outputs are optimized WebP files. Artwork is illustrative and captioned accordingly. Heroicons v2.2.0 supplies check and chevron-down under its retained MIT license; existing supplied LusailMark is reused.

Content follows the selected section order and expands the descriptive copy for the user's requested detail. It identifies scope and quote factors without invented package prices, delivery deadlines, revision counts, client work, testimonials or conversion results. Optional copy, source files, templates and language versions require an agreed scope. Active market metadata comes from existing market configuration (Qatar), rather than a new hardcoded currency or future-market promise.

The verification boundary is service-page rendering, anchors, FAQ operation and navigation to the correctly selected request service. Real request submission and admin follow-up depend on the earlier Supabase/Turnstile setup and are not represented as tested by this change.
