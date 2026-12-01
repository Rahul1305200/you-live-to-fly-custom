# Avatar research and implementation decisions

Reviewed official documentation on 1 December 2026. These are interaction references, not proprietary assets reused in this prototype.

| Reference | Observed behaviour in official documentation | Applied here |
| --- | --- | --- |
| [CLO — Adjust Avatar Size](https://support.clo3d.com/hc/en-us/articles/360013257553-Adjust-Avatar-Size) | Overall shape before detailed measurements; measurement error is visible; detailed adjustments can be unnatural | Height/build first, bounded morphs, honest preview-limit message |
| [Browzwear — Editing New Parametric Avatars](https://help.browzwear.com/en/articles/13065629-editing-new-parametric-avatars) | Focusing a numeric field highlights its measurement; mannequin appearance and rotation aid inspection | Field-linked gold tape, orientation changes, drag and keyboard rotation |
| [MakeHuman — Targets](https://static.makehumancommunity.org/mpfb/docs/assets/concept_targets.html) | Authored vertex displacement targets produce body shape variations | Official CC0 macro and measurement targets, replacing discontinuous coordinate-based scaling |
| [MakeHuman — Modeling](https://www.makehumancommunity.org/mpfb/docs/characters/modeling.html) | Overall and detailed body controls share a common topology | Compatible female/male mesh topology; Unisex is a 50/50 blend |

## What changed from the first prototype

The old viewer changed vertices using abrupt tests such as “arm if x is beyond a threshold.” Neighbouring vertices could receive unrelated transforms, which tore the wrists in the supplied example. It also drew arbitrary measurement ellipses.

The replacement uses:

1. CC0 adult female/male MakeHuman base shapes, including the appropriate average macro target.
2. Authored slim/full/athletic targets. Weight makes a bounded contribution to overall build; individual measurements take precedence.
3. A fresh bounded numerical solver over authored measurement targets. Coupled measurements are revisited five times.
4. Surface-intersection paths derived from the body triangles, so circumference tapes follow the actual deformed surface. Shoulder and sleeve paths use geometry nearest authored rig landmarks.
5. Authored skin weights aggregated through the skeleton hierarchy for modest spine/clavicle posture rotations. Neutral posture is recomputed from baseline every time.
6. Local quantized GLBs plus exact embedded copies, and a gzip-compressed morph/weight pack. Embedded copies avoid file:// fetch restrictions.

## Scope and limits

Height, build, weight, posture, shoulder, sleeve, neck, chest, underbust, natural waist, hip, bicep, wrist, thigh, knee, calf and ankle influence geometry. Trouser waist/low hip provide a waist/hip input only when the corresponding body measurement is absent. Unisex blends the two base shapes; it is not a third scanned dataset.

Stomach, back width, armhole, nape-to-waist, garment length, rise, inseam and outseam have illustrative guide positions, not an independently calibrated anatomical morph. Entered values remain in the profile exactly according to the unit-conversion/export rules. Garment length is not used to stretch a person's torso.

A value beyond a target's attainable shape range stays unchanged in the order data. The avatar stops at its authored bound and explains this. A residual over 0.8cm triggers the limit message. The displayed body is an approximation, not a body scan, sewing-pattern generator, fit guarantee or clothing simulation.

CLO's statistical scan database is not recreated here. No SMPL asset, library or proprietary avatar was used. The MakeHuman Python measurement implementation was consulted for concepts; its code and ruler lists were not copied. Surface paths and the JavaScript solver were independently implemented.
