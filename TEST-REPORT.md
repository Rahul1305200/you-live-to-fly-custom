# Verification report — 1 December 2026

## Result

The static prototype opens directly in Chrome from index.html. It is ready to upload to GitHub Pages with no build step. No GitHub deployment was performed, so a deployed Pages origin is not claimed as tested.

The WordPress backup was used only as a read-only source. No live/staging site, WordPress process or database was run. Changes are confined to the separate Desktop prototype and temporary preparation files.

## Automated checks

12 data/package checks and 62 geometry checks passed with Node. Re-run from this folder:

```
node assets/tests/core.test.cjs
node assets/tests/geometry.test.cjs
```

Coverage:

- 14 upper-body definitions and 9 lower-body definitions; original required-field sets.
- Women, Men and Unisex in inches and centimetres; profile JSON contract, omitted blanks and case-sensitive tWaist.
- Conversion without drift over 100 display-unit switches; invalid input handling; malformed/version-mismatched saved state; optional email warning.
- Nonblocking range and cross-field warnings; unusual values preserved.
- GLB headers, lengths, quantized position count and byte-identical embedded copies.
- No external HTML resources, AJAX calls, fetch calls, beacons or server endpoints in application code.
- All 45 combinations of cut, build and posture at the screenshot's short/slim dimensions remain finite.
- Individual morph response, coupled solving, neutral reset determinism and extreme-value bounding.
- Representative 13-measurement fit reaches all requested measurements within 0.8cm; observed residuals were below 0.002cm for this numerical fixture. This checks the mesh's own ruler calculation, not anatomical accuracy against a real person.
- The reproduced Men / Slim / 47.65in / 60lb / shoulders-forward case has maximum neighbouring-edge stretch about 1.30x; the wrist/hand subset stays below 1.11x. No abrupt wrist discontinuity from the previous region-scaling algorithm remains.
- Representative solver time was about 43–47ms in Node on this laptop after allocation reduction. This is not a phone performance guarantee.

Additional static inspection: all 9 runtime JavaScript files parse; referenced local HTML assets exist; no empty binary assets. All runtime URLs are relative/local. Shape targets and fonts are packaged locally with license/provenance documentation.

## Chrome checks

Used an isolated Incognito session with synthetic data (“Demo profile”) so the user's existing saved prototype profile was not overwritten.

- Opened file:// index.html and completed the five-step Women flow.
- Entered height 66.93in and weight 143.3lb; switching to cm/kg displayed 170cm and 65kg. Canonical values retained their precision.
- Populated all 23 measurements, refreshed mid-way and reopened. Step, units and values returned correctly.
- Switched Women / Men / Unisex in the UI and verified matching preview labels and geometry. Automated tests cover the complete six cut/unit combinations.
- Tested posture selection, drag rotation, field-directed view and measuring tape, manual 2D fallback and returning to 3D.
- Review table retained numbers; its Height edit link focused the correct field and supplied Return to review.
- Add to cart displayed the expected profile JSON, with no network submission. Optional email remained null in synthetic output.
- Checked desktop at approximately 1536×703 and at 1440×1000 in Chrome's responsive viewport.
- Checked phone at 390×844: full-screen dialog, readable two-column fields, large controls, preview expansion/collapse, typing collapse, fixed navigation, and refresh restoration.
- Checked Escape closes the modal and returns to the product page.
- Final DevTools Console: no errors and no warnings. A verbose forced-reflow performance diagnostic appeared; it was not a JavaScript failure. Hidden phone preview updates were subsequently deferred and solver allocations reduced.

Reduced-motion handling, native dialog semantics, input keyboard hints, accessible names and help/error associations were inspected in source. A physical phone, screen reader, older browser and unavailable-WebGL hardware were not available; those are not represented as completed device tests.

## Size and screenshots

- Female + male GLBs, embedded GLB copies and compressed morph pack: **1,647,553 bytes**.
- Including local three.js and GLTFLoader: **2,358,648 bytes**, below the approximately 3MB avatar budget.
- Complete folder is approximately 4.8MB including product photographs, fonts, documentation, tests and screenshots.
- `assets/desktop.png`: 1440×1000 CSS viewport, captured at 2× (2880×2000 PNG).
- `assets/phone.png`: expanded avatar at 390×844, captured at 2×.
- `assets/phone-typing.png`: collapsed preview and measurement entry at 390×844, captured at 2×.

## Remaining limits

The avatar is approximate. Thirteen measurements drive authored anatomical morphs; other fields have guide-only treatment or documented waist/hip aliases. Beyond-range values remain in the JSON while the preview is bounded. This is not a calibrated body scan, sewing-pattern system or fit simulation. See RESEARCH.md for the exact mapping.

The cart is intentionally mocked. No checkout, account, payment, backend integration or real order creation is present. The supplied product shell and assets are static.

## Local cart update — 2026-12-01

Replaced the JSON modal with a local cart. Node checks cover adding, independent measurement snapshots, duplicate increments, valid quantity bounds, editing without duplication, persisted reload, removal and blocked storage. Chrome file:// checks confirmed Add to cart opens the cart and Edit measurements / Update cart preserves one item. No checkout or payment is implemented. Previous JSON-screen screenshots are historical.

## Standalone hardening and neutral mannequin — 2026-12-01

- 20 cart tests: canonical profile snapshots; duplicate handling; quantity bounds; stale/removed edit rejection; storage restoration, corruption and migration; cross-instance refresh; failed writes; draft edit identity; input limits; cm/kg data contract.
- 12 core checks and 62 geometry checks pass.
- Neutral mannequin check passes: 160 localized vertices, maximum 9.31 mm adjustment in the reference mesh, unchanged male mesh, female/unisex blending, finite output, unchanged profile data.
- Chrome Incognito file://: filled synthetic profile through all five steps; changed to cm; entered required upper/lower values; added to cart; edited item; refreshed mid-edit; reopened with Update cart; updated at 390 × 844 with exactly one cart item.
- Native Chrome Console reported zero errors and zero warnings during the exercised flow. The single DevTools improvement was missing intrinsic dimensions on the lazy-loaded product image; explicit width/height attributes were added with responsive aspect-ratio styling. This is not a complete accessibility audit.
- Female mannequin surface visually inspected. Current captures: assets/phone-cart.png and assets/desktop-review.png. Older images record earlier iterations.
- Not verified: physical low-end phones, actual mobile keyboard behavior, non-Chrome browsers, deployed Pages origin, atomic concurrent writes in browsers without Web Locks. Checkout/payment remains intentionally outside the selected scope.
