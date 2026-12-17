# Visual QA — failure log and release rules (all VALO // SENS LAB modules)

Status: **mandatory for future changes**. The visual work is not user-approved merely because GitHub Actions reports green. Dashboard Build 01.50 is the near-accepted reference for recovery from 01.51. This record must be read before editing **Dashboard, Find Your Sensitivity, Aim Training, Warm-up, Crosshair Studio, Progress & History, or Settings**.

## Confirmed mistakes and causes

| Build | Mistake / user-visible effect | Technical cause | Preventive rule |
| --- | --- | --- | --- |
| 01.49 | Reyna stretched; cards crowded/clipped and text too small | Forced the 1422×356 hero image through \`background-size:100% 100%\`; card heights and negative overlaps conflicted | Preserve image aspect, verify the *actual rendering*, test text geometry |
| 01.50 | Most of the Dashboard recovered; user said it was close, but asked for a **small** reduction to card dimensions, a **slightly larger gap**, and softer section transition | Existing cards still large; original art/text fade had scope for small refinement | Treat 01.50 as baseline; preserve all unmentioned sections |
| 01.51 | Giant blank side gutters, smaller-feeling artwork, card title/descriptions colliding with the subjects and duplicated visual details | Added \`max-width:1288px\` to the **entire grid**; aligned Progress with reduced grid; changed full dashboard/hero; reused each card artwork as **both** image and full-size \`background-image\` (\`cover\`) beneath live text; negative content overlap increased | Never shrink an entire layout to meet a local card request. **One rendering of each photo**; content-safe area near image bottom; no background \`cover\` duplicate |
| 01.51 QA | CI and screenshot QA passed despite obvious design regression | Assertions mainly checked missing overflow, files loading, image ratios, and geometry; failed to check blank-side-space ratios, text overlap with artwork, duplicate-image layers, unrequested changes, and reference-to-live fidelity | A test pass is a technical signal, not visual approval. Add **negative visual/geometry gates** and review actual screenshots *before* merge |
| Multi-version CSS | Later overrides sometimes silently undid earlier fixes | Accumulated \`!important\` stylesheet layers and tests that asserted old arbitrary pixel geometry | Scope new overrides narrowly, remove rejected active layers from \`index.html\`, keep historical sources only for documentation |

## Build 01.52 follow-up / Build 01.53 guardrails

The 01.52 live screenshot still had very large **outside** gutters around the three menu cards at the user's Chrome zoom; cause: `max-width:1348px` and `margin:auto` on the card grid, which is especially visible when viewport CSS width grows at browser zoom below 100%. The card art also had a sharp dark band below its photo: the alpha mask faded only over the last 14% and the description wrapper rapidly became nearly opaque. User reconfirmed that repeated-photo layering (as tried in 01.51) is expressly forbidden. In 01.53, use the entire existing content width for the card grid, preserve only **between-card** gap, fade a **single** original `<img>` gradually into a *translucent* color field, and verify both left and right grid edges relative to the unchanged Progress section in real Chromium. Add a no-`url(...)` image-background check to stop double-rendered artwork. Never mistake CSS geometry CI for visual acceptance.

**Build 01.53 Chromium regression:** Desktop 1366×768 initially failed `Description covers photograph 0` while 1440 and 1672 passed. Root cause: combining a -38px overlap with compact-desktop 9px top padding and 22.54px heading moved the description only ~4px below the image boundary. Corrective action: reduce overlap to -33px while softening the mismatched image-bottom and copy-top overlays (previous .48 vs .17) into a continuous colored fade. Do not weaken/remove the layout assertion; apply it to desktop across breakpoints. Keep one `<img>` per menu tile and no CSS photographic background.

## Build 01.54 zoom-responsive vertical seam (2026-12-18)

User screenshot at high Chrome zoom revealed a previously untested **vertical hard-cut** on the third Crosshair Studio card: CSS at **631–1099px** from Build 01.50 used a two-column editorial grid, with a complete rectangular image on the left and a distinct dark opaque text pane on the right. Earlier 01.53 fixes applied mainly at >=1100px, so the defect persisted when browser zoom reduced the CSS viewport width. Fix **only** the tablet/zoom card-art transition: one original `img` with a gradual right-edge mask and small real overlap under a translucent text pane, and gentle bottom-edge fade for the first two cards. Never render the same art twice as background images. Add browser visual cases 1024×768 and 960×780 (simulating zoom CSS viewport) and verify card 3 right-edge feather + overlapping geometry in Chromium. Keep all approved 01.53 hero/nav/desktop spacing/Progress/engine unchanged. Avoid conflating "CI pass" with confirmed design quality.

## Non-negotiable change workflow (all modules)

1. **Translate the requested delta** into a short written edit scope: (a) elements allowed to change; (b) elements explicitly frozen; (c) target visual behavior; (d) real-browser viewport sizes. No unsolicited redesign, re-layout, image replacement or altered metrics.
2. **Choose a baseline**: the latest user-approved/near-approved functioning build, not necessarily the latest commit. Compare to the actual old site and supplied reference image.
3. **If interpretation matters**, provide a reference **before production**. It must be generated from the **same branch HTML/CSS/assets/fonts and responsive breakpoints that will actually be merged**, not an image mockup that would be impossible or different in-browser. Ask for feedback before changing production.
4. **Keep the patch localized.** Use narrow component-specific CSS or code changes; inspect the GitHub diff for unrequested selectors and logic changes. Do not touch algorithms, routes or saved history for visual-only requests.
5. **Real Chromium/browser evidence**, not just static mockups, at least 1672×941, 1672×812 (short Chrome window), 1440×810, 1366×768, 1100×740, 768×900, 390×844. Install Thai fonts. Capture full-page as appropriate, compare to the baseline at *identical* viewport/settings; inspect the actual target and adjacent regions.
6. **Negative quality checks**: measure left/right unused gutter and compact-card bounds, image intrinsic ratios, duplicate photo backgrounds, title/description entering busy-image area, bottom fade/opaque slabs, unnecessary section seams, text cutoffs, usable keyboard/card click, and no horizontal scroll. Do not optimize arbitrary screenshot-pixel matches at the expense of composition.
7. **Separate gates**: (A) core regression tests; (B) geometry/layout tests; (C) actual visual inspection; (D) reference fidelity/user confirmation when uncertain. Record each separately; do not call a design complete merely for green CI.
8. **Release safely**: branch + PR, screenshots and an explicit QA record, then merge and verify GitHub Pages deployed the **same commit**. No blind auto-merge while visually uncertain. After deployment, verify build badge and provide link with cache-busting parameter.
9. **Record every newly observed failure** (symptom, screenshot size, root cause, corrective patch, prevention) here and add scoped regression tests before working on another area.

## Build 01.52 Dashboard recovery scope

- **Keep from 01.50**: hero image placement/scale (\`auto 100%\`), sensitivity panel placement, side navigation, three independent 436×220 menu artworks, headings and Thai copy sizes, neon borders and click behavior, full-width Progress & History.
- **Change only**: modest card size reduction (no giant outer gutters), a little more space **between** cards, move text off meaningful illustrated subjects while retaining a subtle art-to-copy fade, and remove the narrow hard dividing rule beneath hero. No second \`cover\` photo layered below text.
- **Reject active 01.51 stylesheet**: \`dashboard-unified-0151.css\` stays in Git history but must **not** load in the page. The visual 01.52 repair is intentionally a small override after 01.50.
- **Never interpret “smaller card” as “shrink the whole Dashboard.”** The user's actual screenshot of 01.51 is the *negative* example.

## Future module checklist before approving a new change

For Finder, test engine, training, Warm-up, Crosshair, Progress, and Settings, explicitly compare before-and-after for only the user-requested subcomponent. Check that **neighboring pages and routes** look and behave as before. For any art-dependent design, verify the image aspect and text safe area on both wide/short desktop and phone/tablet. If the user asks for a reference, deliver the **actual code-rendered design**, then merge only that version after acceptance.
