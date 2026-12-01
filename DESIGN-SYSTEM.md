# Design system — extracted from the backup

Read-only sources, verified 1 December 2026. No live or staging site was opened.

## What is actually active

The latest backup database archive identifies both `template` and `stylesheet` as `esmee`. The archive was decompressed in memory only, never imported or executed. Its `esmee_core_options` contains a 1300px content width, 100px / 150px desktop page padding, 100px / 95px mobile padding, and a #f7f8f9 page-title background. Font overrides were not found in that option.

The backup contains **two typographic systems**. The storefront theme uses Arsenal and Jost; the custom-order plugin uses Instrument Serif and Archivo. Treating the plugin heading as the font for the entire storefront was incorrect.

| Element | Extracted source value | Prototype application |
| --- | --- | --- |
| Theme body | Jost, 19px, weight 300, 1.42 line height | Product copy uses these proportions; form text is weight 400 for legibility |
| Theme h1 | Arsenal, 60px, weight 400, .05em tracking, 1.13 line height; 50px on small screens | Product title |
| Popup title | Instrument Serif / Georgia, weight 400, 28–44px | Compact 30–34px dialog title, 31–32px step heading |
| Theme button | Jost, 13px, weight 500, uppercase, .35em tracking, 15px 40px padding | Square black/white controls; tracking reduced to .20em and .15em on phones to fit labels |
| Plugin labels | Gold #A98A4B, small uppercase, .14–.22em tracking | Section labels and measuring tape only |
| Theme neutrals | Black text, white surface, #f7f8f9 title surface | Black/white interface with light neutral preview panel |
| Rules and corners | Thin rules; theme buttons radius 0 | 1px rules and square controls throughout |
| Theme rhythm | Large page gutters and section spacing | 80px product gap on desktop; 20–32px form padding; 14–22px field gaps |

## Exact source locations

All paths below are relative to the read-only WordPress backup:

- `app/public/wp-content/themes/esmee/assets/css/main.css`: body, h1, button typography and neutral palette.
- `app/public/wp-content/uploads/elementor/css/post-19.css`: homepage product-list styling and section spacing.
- `app/public/wp-content/plugins/wcsp-v7/assets/css/`: original popup styling and label treatment, inventoried in AUDIT.md.
- `app/public/wp-content/plugins/wcsp-v7/assets/js/wcsp-product.js`: step titles, help text and measurement labels.
- `app/public/wp-content/plugins/wcsp-v7/includes/class-wcsp-frontend.php`: custom-order accordion/button and terms.
- `app/public/wp-content/updraft/backup_2026-11-30-0332_You_Live_to_Fly_e5e8e64ca413-db.gz`: active-theme identity and theme options only.

## Deliberate improvements

- The storefront uses the real theme fonts, not the popup serif throughout the page.
- The popup retains the original serif/gold identity. Repeated step counters were removed from the content; the rail carries progress.
- Continue/Back stays visible while measurements scroll. Help is associated with each field and the active preview.
- On phones the dialog occupies the viewport; the preview collapses during typing. All principal controls are at least 44px high.
- The review table precedes optional notes. Inputs, warnings and export retain the original field semantics.
- No new brand colours, rounded cards, invented product descriptions, prices, stock claims or decorative marketing sections.

Local fonts: Jost and Arsenal from the official Google Fonts repository, Instrument Serif retained from the first prototype. License texts are in assets/. No runtime font or analytics requests.
