# You Live to Fly — Custom Design Order

A hardened standalone, static version of the five-step custom-order popup, with a Little Black Dress product shell sourced from the read-only WordPress backup.

## Open it

Double-click `index.html` in Chrome. No installation, build command, server, PHP or WordPress is needed. Keep `css/`, `js/` and `assets/` alongside the HTML file. All runtime resources are local; the page makes no network requests.

For GitHub Pages, upload the contents of this folder to the repository root and choose that branch/root as the Pages source. The same relative paths work in a project repository subdirectory. This delivery is ready to upload; it has not been published or tested at a deployed Pages URL.

## What works

- Profile, Body, Upper body, Lower body, Fit & review: all original fields, ranges, tips and required-field rules.
- Women / Men / Unisex, build and posture choices; optional email and notes.
- Canonical centimetres / kilograms internally. Switching display units does not re-round stored values. JSON numbers are rounded to four decimal places at export only.
- Nonblocking range notes, waist/hip and inseam/outseam cross-checks, review table and edit links.
- Versioned localStorage saves measurements, units and step. A refresh followed by reopening resumes progress. Storage may be unavailable under browser privacy policies; in that case the current session still works. Incognito persistence lasts only for that session.
- A lazy-loaded three.js body, drag/arrow-key rotation, field-linked measuring tape, authored MakeHuman shape targets and weighted posture changes.
- Full-screen phone dialog, collapsing preview, numeric input hints, native dialog focus containment, Escape/close restoration and reduced-motion support.
- “Add to cart” adds a product and measurement profile to a persistent local cart. Quantity, remove, edit measurements and empty-cart states work. The original cm/kg profile JSON stays attached to each cart item internally. **Checkout, payment, email and server submission are not implemented.**

## Real versus illustrative

Product title, description, photographs and order terms come from the backup. The storefront uses Esmée theme fonts and spacing; the popup retains its original serif/gold accents. See DESIGN-SYSTEM.md for values and source locations.

The avatar is real mesh geometry from CC0 MakeHuman assets, with authored build/measurement morphs. It is an approximate visual aid, not a scan or clothing-fit simulation. Height, build, weight, posture and thirteen measurements influence geometry. Eight other measurements have illustrative guide paths; trouser waist and low hip use the corresponding body shape only when no natural waist/hip was entered. See RESEARCH.md for the complete mapping and limits.

A bounded solver keeps the preview within the authored morph range. Unusual, contradictory or unattainable numbers are never silently corrected in the profile. No accuracy claim is made beyond the documented geometry regression tests.

The 2D outline is a lightweight alternative. It activates for unavailable WebGL, unsupported decompression, low reported device resources, or repeated slow solves. It is deliberately simpler than the 3D preview. Actual low-end phone hardware was not available for testing.

## File layout

- `index.html`, `css/style.css`: product page, dialog and responsive design.
- `js/fields.js`: 23 measurement definitions; `js/core.js`: units, validation, state and JSON contract.
- `js/app.js`: measurement UI and draft persistence.
- `js/cart-store.js`, `js/cart.js`: validated cart records, local persistence and cart UI.
- `js/body.js`, `js/avatar.js`, `js/mannequin.js`: geometry, three.js view and neutral surface finish.
- `assets/female.glb`, `assets/male.glb`: normalized 16-bit quantized GLBs.
- `assets/models.js`: exact embedded GLB copies for file:// compatibility.
- `assets/morphs.js`: gzip-compressed CC0 targets, skin weights and derived tape landmarks.
- `assets/vendor/`: pinned three.js / GLTFLoader 0.147.0 and MIT license.
- `assets/tests/`: optional Node regression scripts; these are not required to open the prototype.
- `AUDIT.md`, `DESIGN-SYSTEM.md`, `RESEARCH.md`, `TEST-REPORT.md`: source audit, design extraction, research and verification.

## Data and privacy

Only values typed into this browser are stored. No sample customer records, WordPress database, credentials, cookies, analytics or tracking scripts are included. “Clear profile” requires a second click and clears the current draft. Saved cart items remain until removed from the cart. Browser storage does not synchronize across devices or origins.

The export preserves the original JavaScript keys, including `tWaist`, with `unit: "cm"` and `weight_unit: "kg"`. The original plugin itself exports selected units; normalization is an intentional prototype improvement. The WordPress AJAX envelope would use action `wcsp_add_custom_to_cart`, product ID 82 and a server nonce. The prototype never fabricates a nonce or calls that endpoint.

## Licenses and ownership

MakeHuman core mesh, morphs and rig weights: CC0, with source hashes in `assets/PROVENANCE.txt`. Three.js: MIT. Fonts: open-font license texts included. Product photos/copy remain the site's content; they are not declared CC0. No SMPL data or code was used.

The WordPress backup stayed read-only throughout. This cart update makes no live or staging requests.

## Standalone hardening

The cart validates and normalizes saved records, reconstructs profile JSON from the canonical measurement state, migrates the previous array format, rejects stale edit revisions and handles missing/deleted items. Quantity is an integer from 1 to 99; the cart supports up to 100 distinct profiles. Bad records are skipped with a recovery notice. Failed storage writes keep the active session usable and show an error only when saving is unavailable.

Drafts preserve the cart item identity and revision while editing, including across refresh. Same-origin tabs synchronize cart changes. Browsers with Web Locks serialize cart mutations; browsers without Web Locks use read-before-write fallback, which cannot guarantee atomic simultaneous writes across tabs. Local storage can always be edited or cleared by the browser user and is not a trusted order database.

Runtime resources are local and the page Content Security Policy blocks network connections, external scripts and form submission. There is no tracking, authentication, checkout or payment. No customer information is included in the launch archive.

The female and unisex previews use a localized neutral mannequin finish to smooth nipple relief. It does not change entered measurements or exported profile values. Original CC0 model files remain unchanged.

## Verify changes

Optional development checks require Node, but opening the site does not. Run from this folder:

```text
node assets/tests/core.test.cjs
node assets/tests/cart.test.cjs
node assets/tests/geometry.test.cjs
node assets/tests/mannequin.test.cjs
```

This release was checked in Chrome on Windows using file://, desktop and a 390 × 844 phone viewport. Native iOS/Android hardware, Safari/Firefox, and a deployed GitHub Pages origin have not been tested. See TEST-REPORT.md for exact coverage.
