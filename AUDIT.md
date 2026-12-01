# Audit status — implementation updated 1 December 2026

The source inventory below records the original backup feature. The approved prototype has now been rebuilt. See DESIGN-SYSTEM.md for the verified active-theme extraction, RESEARCH.md for avatar decisions, and TEST-REPORT.md for current checks. Earlier proposed-work paragraphs are historical, not a statement that implementation is still pending.

# Custom Design Order — read-only audit

Date: 30 November 2026. Status: Step 1 complete; implementation awaits approval.

## Scope and evidence

The backup at C:/Users/HP/Local Sites/youlivetofly was read only. No WordPress/PHP process, database, local site, live site or staging site was started or accessed. Only this new external folder was created. This is a source-code audit, not a claim of browser-tested existing behavior.

Source paths below are relative to app/public/wp-content/ in the backup:

- plugins/wcsp-v7/assets/js/wcsp-product.js — authoritative product-popup steps, fields, tips, validation, SVG, conversion and outbound JSON.
- plugins/wcsp-v7/assets/css/wcsp-modal.css and templates/popup-form.php — actual popup styling and markup.
- plugins/wcsp-v7/includes/class-wcsp-frontend.php — product entry point, copy and asset loading.
- plugins/wcsp-v7/includes/class-wcsp-cart-order.php — AJAX handler and cart/order storage.
- plugins/wcsp-v7/includes/class-wcsp-profile-store.php — sanitization and separate profile storage.
- plugins/wcsp-v7/includes/class-wcsp-ajax.php — separate account profile endpoints.
- plugins/wcsp-v7/includes/class-wcsp-custom-order.php and assets/css/wcsp-custom-order.css — separate shortcode-page implementation; not the primary popup. Its wording and behavior differ in places.
- themes/esmee/style.css and assets/css/main.css — Esmée theme metadata and actual theme styles. Other installed themes include OceanWP; installed files alone do not prove the active theme or all database-configured overrides.
- uploads/wc-imports/product-wc-product-export-24-10-2025-1761290140274-ztlvj2ldno.csv — existing public product copy and image mapping. No customer records were needed.

## Five steps and exact introductory wording

| Step / internal ID | Heading | Supporting copy |
| --- | --- | --- |
| Profile / who | Whose profile is this? | Give it a name so we can cut your order to these exact numbers. |
| Body / basics | Body basics | These set the block your pattern starts from. |
| Upper body / upper | Upper body | Stand relaxed, arms down, breathing normally. |
| Lower body / lower | Lower body | Shoes off, feet together, thin trousers or none. |
| Fit & review / fit | How you want it to sit | Two people with the same measurements can want very different silhouettes. |

Popup heading: “Your body profile”. Eyebrow: “You Live to Fly · Custom Design Order”.
Introduction: “Every custom piece is cut from these numbers. Measure over underwear or a thin top, tape snug but not tight.”

## Profile, body and fit fields

These keys are internal form-state keys; outbound names are mapped below. “No range” means no explicit length or numeric limits are defined.

| Step | Key / label | Choices, default or range | Required / validation | Existing help |
| --- | --- | --- | --- | --- |
| Profile | profileName / Profile name | Text, no length limit; blank initially | Required on Continue; whitespace is not trimmed | No tip; placeholder “e.g. Nadia — evening” |
| Profile | email / Email | Email, no length limit; blank initially | Optional; intended regex validation is ineffective because its wrapper lacks data-key | “optional — receive a copy”; placeholder “you@example.com”; no measuring tip |
| Profile | fit / Which block should we cut from? | women: Women; men: Men; unisex: Unisex. Default women | Radio selection; no additional check | No tip |
| Profile | unit / Measure in | in: Inches; cm: Centimetres. Default in | Toggle; also shown in Upper and Lower | No additional tip |
| Body | height / Height | 120–220 cm advisory range; input step 0.1 | Required; outliers do not block | Stand against a wall without shoes, heels together, looking straight ahead. |
| Body | weight / Weight | 25–250 kg advisory range; input step 0.5 | Optional; outliers do not block; lb with inches, kg with cm | A rough figure is fine. Helps us read your numbers in proportion. |
| Body | build / Build | slim: Slim; athletic: Athletic; average: Average; curvy: Curvy; full: Full. Default average | No additional check | Pick what's closest. Our cutters use it to set ease across the chest and seat. |
| Body | posture / Posture | straight: Straight; forward: Shoulders forward; upright: Upright / arched. Default straight | No additional check | Stand naturally and glance in a mirror from the side. |
| Fit & review | fitpref / How close to the body? | close: Close; tailored: Tailored; relaxed: Relaxed. Default tailored | No additional check | Close skims the body. Tailored is our house cut. Relaxed leaves room to move. |
| Fit & review | notes / Anything our cutter should know | Textarea, no length limit | Optional | No tip |

Weight help exists in TIPS but its input lacks data-tip, so focusing Weight does not show it. Build, posture and fit preference show their tips on focus/change.

## Upper body — 14 field definitions

All ranges below are centimetres and advisory, inclusive at their endpoints. All measurement inputs have step=0.1, inputmode=decimal, no HTML min/max, and no default value. Their guide identifier equals their key. “Required” means the current Continue button blocks an empty value. Other measurements can be left blank.

Under bust is visible for Women and Unisex, hidden for Men: Women/Unisex show 14 upper fields, Men show 13. All other fields appear for all three blocks.

| Key | Label | Range (cm) | Required | Exact tip |
| --- | --- | --- | --- | --- |
| neck | Neck | 25–60 | Yes | Around the base of your neck where a collar sits. |
| shoulder | Shoulder width | 30–60 | Yes | From shoulder point to shoulder point across the back. |
| chest | Chest / bust | 60–160 | Yes | Around the fullest part, level all the way round. |
| underbust | Under bust | 55–150 | No | Directly under the bust, snug against the ribcage. |
| waist | Natural waist | 50–160 | Yes | The narrowest part of your torso, just above the navel. |
| stomach | Stomach | 55–175 | No | Around the fullest part of your stomach, ~8 cm below waist. |
| hip | Hip / seat | 60–175 | Yes | Around the fullest part of the hips and seat, feet together. |
| backwidth | Back width | 25–60 | No | Across the back from armhole crease to armhole crease. |
| armhole | Armhole | 30–72 | No | Around the top of the arm and through the armpit. |
| sleeve | Sleeve length | 45–85 | Yes | Shoulder point to wrist bone, arm slightly bent. |
| bicep | Bicep | 20–60 | No | Around the fullest part of the upper arm, arm relaxed. |
| wrist | Wrist | 12–30 | No | Around the wrist bone, tape flat. |
| napewaist | Nape to waist | 30–60 | No | Base of neck straight down spine to natural waist. |
| length | Garment length | 40–170 | Yes | Neck base down the back to where the hem should finish. |

## Lower body — 9 fields

Same input and validation rules as Upper body. All nine appear for Women, Men and Unisex.

| Key | Label | Range (cm) | Required | Exact tip |
| --- | --- | --- | --- | --- |
| tWaist | Trouser waist | 50–165 | Yes | Around where you want the waistband to sit. |
| lowhip | Low hip | 60–175 | Yes | About 20 cm below the waistband, fullest part of seat. |
| rise | Rise | 18–48 | No | Sit on a hard chair — waistband side down to the seat. |
| thigh | Thigh | 35–95 | Yes | Around the fullest part of the upper thigh. |
| knee | Knee | 25–68 | No | Around the knee cap, leg straight. |
| calf | Calf | 22–62 | No | Around the widest part of the calf. |
| ankle | Ankle | 15–42 | No | Around the ankle bone. |
| inseam | Inseam | 50–105 | Yes | Crotch seam straight down the inside of the leg to the hem. |
| outseam | Outseam | 75–135 | Yes | Waistband top, down the outside of the leg to the hem. |

## Validation and navigation behavior

- Required keys: Profile: profileName; Body: height; Upper: neck, shoulder, chest, waist, hip, sleeve, length; Lower: tWaist, lowhip, thigh, inseam, outseam; Fit: none.
- Missing required values show “We need this one to cut your pattern.” and focus the first missing input. Profile name lacks data-key, so wrapper styling is missing and its error is not cleared by validateOne after typing.
- Intended email check: ^[^@\s]+@[^@\s]+\.[^@\s]+$ (the source regex uses single backslashes). Intended error: “Check the email address.” Its early wrapper guard prevents this check from running for the popup email field. The popup is not a submitting HTML form, so native email validation does not rescue this.
- Numeric values use parseFloat; empty numbers become null. Range checks return true even for outliers. Zero and negative measurements are not hard-blocked.
- Measurement/height warning: “Most people land between {lo} and {hi} {unit} here.” Limits display rounded to 0.1 inch or 0.5 cm.
- Weight warning: “That looks unusual — worth a re-check.”
- Review flags: waist > chest; waist > hip + 2; outseam <= inseam. Copy: “Worth a second look: waist is larger than chest; waist is larger than hip; outseam should be longer than inseam.” Only applicable phrases appear. The +2 hip tolerance is in current display units, so it incorrectly changes physical meaning between inches and cm. Truthiness checks skip zero.
- Only the current step is validated on Continue. Earlier steps are not all revalidated at export. Previously visited steps can be clicked. The final “Review & confirm” reveals the cart bar.
- Review includes cut, height, weight, build, posture, fit and visible measurements. Blank values display an em dash. It has no field-level edit links and does not include email/notes as separate summary rows.
- Unit changes convert stored display values: 2.54 cm per inch; 2.20462 lb per kg. Measurements/height round to 0.1 inch or 0.5 cm, weight to 0.1. Repeated toggles can accumulate rounding error.

## AJAX and data contract: important discrepancy

The actual popup does NOT normalize all outgoing values to cm. exportProfile emits the currently selected unit and displayed values; the PHP sanitizer does not convert them either. The requested prototype will retain the outbound keys and normalize lengths to cm and weight to kg, explicitly setting unit="cm" and weight_unit="kg".

The existing POST envelope is:

    action: "wcsp_add_custom_to_cart"
    nonce: WCSP.nonce
    product_id: state.productId
    profile: JSON.stringify(exportProfile())

The endpoint comes from WordPress admin_url('admin-ajax.php'). The prototype will never call it, carry a real nonce, refresh WooCommerce fragments, or redirect to a cart. It will show the profile JSON and explain the envelope.

Full outbound key shape, with synthetic example values only:

    {
      "profile_id": "YLF-DEMO-20261130",
      "profile_name": "Demo",
      "email": null,
      "unit": "cm",
      "weight_unit": "kg",
      "block": "women",
      "height": 170,
      "weight": 65,
      "build": "average",
      "posture": "straight",
      "fit_preference": "tailored",
      "measurements": {
        "neck": 36, "shoulder": 40, "chest": 92, "underbust": 80,
        "waist": 74, "stomach": 82, "hip": 98, "backwidth": 36,
        "armhole": 42, "sleeve": 59, "bicep": 29, "wrist": 16,
        "napewaist": 41, "length": 100, "tWaist": 78, "lowhip": 98,
        "rise": 27, "thigh": 56, "knee": 37, "calf": 35,
        "ankle": 22, "inseam": 78, "outseam": 105
      },
      "notes": null,
      "created_at": "2026-11-30T00:00:00.000Z"
    }

Internal → export mappings: profileName → profile_name; fit → block; fitpref → fit_preference. Other numeric field keys are preserved, including case-sensitive tWaist.

profile_id uses YLF- + first four ASCII alphanumeric characters of name, uppercased (fallback YLF) + local YYYYMMDD. It is regenerated at export and is not guaranteed unique. created_at is an ISO UTC timestamp generated at export. Unentered measurement keys are omitted, not zero-filled. Empty name/email/notes become null; height/weight use value || null, so zero becomes null. Export iterates all definitions, so a previously entered underbust remains exported after changing to Men, even though hidden.

Server behavior (read from source, never executed):

1. Checks nonce, product ID, decoded array and nonempty measurements, then product existence.
2. For variable products chooses the first in-stock visible variation, falling back to the first available variation.
3. Sanitizes profile, places it in wcsp_pending_profile in the WooCommerce session, and adds quantity 1.
4. Attaches sanitized data as wcsp_measurements; may attach wcsp_fee and a unique_key. Clears the pending session value after success/failure.
5. Cart displays a summary and chest/waist/hip/sleeve/length plus notes. Order line stores full _wcsp_measurements_json and readable measurement metadata.
6. Sanitizer preserves unit selection, casts numeric fields, sanitizes text/email, drops created_at and adds updated_at. sanitize_key lowercases tWaist to twaist, which conflicts with the mixed-case label dictionary. The prototype should preserve the actual JS request key tWaist rather than imitate this server-side defect.

Account save/get/delete endpoints and comments about guest caching exist elsewhere, but wcsp-product.js does not call them or localStorage. They do not provide refresh recovery for this popup.

## Current problems verified in source

### Avatar and measuring guidance

FIG contains exactly three fixed parameter sets (women, men, unisex). renderFig selects by cut block only. Height, weight, build, posture and measurements never change those parameters. Number input handlers validate values but never reshape the SVG. It is front-view only, with no rotation or field-directed camera. Tape guides are fixed SVG paths.

### Persistence and correctness

All working state lives in JavaScript memory. Refresh loses it. Reopening retains values only within the current page session, resets visited steps, and does not reset done flags. Conversion repeatedly rounds the source values. Hidden measurements can remain in exports. Review corrections are cumbersome. User strings are interpolated into HTML attributes/textarea/review markup without escaping; the prototype should use DOM text/value APIs.

### Phones and accessibility

- At 820px the avatar stacks above the form, retaining up to 340px height plus help. It does not collapse on typing.
- Overlay keeps outer padding/margins and is not a purpose-built full-screen mobile dialog. No dynamic viewport/safe-area/keyboard handling.
- Five-column progress rail remains at phone widths; labels can become cramped.
- Numeric keyboard hints already exist, but 14px inputs can cause mobile zoom and small chips/unit controls lack a 44px minimum target.
- Dialog role, aria-modal, accessible close label and Escape support already exist.
- No focus trap, initial dialog focus, focus restoration or background inertness.
- Rail items use role=button and tabindex=0 but only have a click handler; Enter/Space do not navigate in the product-popup JS.
- Hidden radio inputs have no visible keyboard-focus style.
- SVG has role=img but no accessible name. Help and errors are not linked with aria-describedby; no aria-invalid/live announcement handling.
- jQuery fade/slide and CSS transitions do not honor reduced motion.
- Required status is not conveyed clearly up front. Many labels/help texts are only 10–13.5px.

## Design inventory

The source contains two related visual systems, rather than a single uniform one:

- Esmée theme: Jost body (19px, weight 300, line-height 1.42); Arsenal headings (h1 60px, weight 400, letter-spacing .05em). Arsenal is sans-serif, not the popup's serif.
- Popup: Instrument Serif/Georgia title, clamp(28px,4vw,44px), weight 400, line-height 1; Archivo/Helvetica Neue/Arial form body. The separate shortcode page explicitly links Google fonts; popup CSS naming a font does not by itself guarantee it is loaded.
- Product accordion: Jost body/buttons and Arsenal label. Proceed button black with white uppercase text, .06em spacing.
- Theme buttons: Jost, 13px, weight 500, uppercase, .35em tracking, 15px 40px padding, black/white, border-radius 0.
- Popup gold labels: #A98A4B, generally 11px uppercase with .14–.22em tracking.
- Popup neutrals: #1A1618 text, #6B6470 muted text, #DAD5E0 thin borders, #fff cards, #F3F1F5 surround, #FCFBFD inputs.
- Existing popup also uses burgundy #B3123C (hover #8E0E30), pink focus fill #F6E3E9, brown #8A5A12 warnings, and green completion accents. These are existing plugin colors, but the requested improved version will follow the specified black/white/grey/gold palette.
- Layout: 1060px popup maximum; 280px figure column; 24–28px main padding; 22px card padding; measurement grid gaps 12px × 16px; fieldsets separated by 22px; 1px rules.
- Existing popup radii are 2–4px; theme buttons are square. The prototype will use square corners as requested and larger readable labels/tap targets while retaining the restrained hierarchy.

## Verified product-content source for the planned shell

Candidate: Little Black Dress, product ID 82 in the uploads CSV. This identifies existing product copy; custom-order enablement for this exact product has not been established from database settings.

Exact description (HTML spacing artifacts removed only):

“The stunning little black dress features a jeweled neckline and a softly ruffled hem of sheer organza. Also features attached extra long sash made of organza at the neckline which can be tied into a bow or worn loosely around the neck like a scarf. Body of dress made of semi-sheer knit with random velvet lines across fabric. Wear this with heels to your next event and make a statement.”

Matching local image files under uploads/2016/08/:
- Little-Black-Dressv2.png
- cannonIMG_0092littleblackdressflat.png
- IphoneIMG_07511Littleblackdressfrontbowlook.png
- Little-Black-Dress-v3-1.png

Only selected public product assets will be copied into the prototype after approval. Original remote image URLs will not be used. The plugin's existing custom-order terms and button copy are available in class-wcsp-frontend.php. No price, availability or marketing copy will be invented.

## Original proposed build plan (subsequently approved)

1. Create index.html, css/, js/ and assets/ here, with relative paths and no build/runtime server dependency. Use the verified local product text/photos and the requested serif/gold/monochrome treatment.
2. Implement the same five steps and field definitions, explicit per-field help, accessible dialog/navigation, required-field guidance, nonblocking range/cross-check warnings and a review table with edit links.
3. Keep canonical cm/kg values to prevent conversion drift; persist versioned progress locally with a clear reset control and graceful storage-failure handling. Export the same request keys in cm/kg and display JSON only.
4. Source female/male MakeHuman CC0 exports, verify actual asset provenance/license, then prepare compressed morphable GLBs with a combined target below approximately 3 MB. No SMPL. Unisex will use a neutral blend if compatible topology permits. Verify compatibility before committing to a morph pipeline; generated primitives will not be presented as the requested realistic model.
5. Lazy-load pinned/local three.js resources, add measurement-driven morphs/posture, drag rotation, field-directed camera and tape overlays. Provide a responsive 2D fallback for unavailable WebGL, failed loads or insufficient performance.
6. Ensure direct file opening works: local file fetch/module restrictions require a file-compatible loader strategy (for example classic local scripts plus embedded binary data parsed in memory) in addition to ordinary relative GLB loading on GitHub Pages. Any duplicate embedded asset representation must be included in size reporting. No server is required of the user.
7. Verify Chrome desktop and phone viewports across Women/Men/Unisex, inches/cm, refresh midway, keyboard/reduced motion, warnings, WebGL fallback and JSON conversion. Check console errors and asset sizes. Actual phone hardware performance and a deployed Pages origin will be reported separately from viewport/local tests.
8. Deliver README.md, license/provenance notes, desktop/phone screenshots and a short verification report. No GitHub upload or publishing is part of this approval.

Current implementation and verification are documented in README.md and TEST-REPORT.md.
