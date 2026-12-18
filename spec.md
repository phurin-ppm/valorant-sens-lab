> **Dashboard 01.57 targeted optical repair:** User rejected the previous 01.56 color treatment, prefers the dark 01.55 card style, and highlighted an *inner vertical frame* appearing over the exterior Neon on Aim Training (card 2) and Crosshair Studio (card 3). Fade only the first 15px of each original art wrapper on desktop while retaining ONE original image, the existing image bottom fade, the external card border and every original card dimension. Keep card 1 unchanged. This is NOT an invitation to change backgrounds, typography, responsive layout, Hero or Sens/Progress. Review true Chromium output, and do not claim complete removal if the second rim is painted much further into the art. See [visual QA lessons](docs/visual-qa-lessons.md).

> **Rollback accepted visual baseline:** Build **01.56** was rejected by the user because its brighter purple/crimson card footers looked worse. Restore **exactly Build 01.55** layout/styles/tests/badge as the live site. Do not increase footer saturation/brightness to hide the faint image seam; no alternative patch without an actual code-rendered preview that the user approves. Incident documented in [docs/visual-qa-lessons.md](docs/visual-qa-lessons.md).

> Dashboard 01.55: Replace the remaining photo-to-text hard bands with a single card-wide dark-crimson background and one original photo with a gradual alpha mask. Disable the explicit Settings separator line on the Dashboard Sidebar. Eliminate the independent art ::after veil and opaque copy panel. Preserve all layout dimensions, source images, border styling, hero, Sens and Progress metrics. Require visual screenshots, not CI alone, before merging. Refer to docs/design-acceptance-0155.md and docs/visual-qa-lessons.md.

> **Dashboard 01.54 sidebar seam addendum (2026-12-18).** The user's latest left-sidebar photo shows a horizontal image layer edge. Do not duplicate artwork. Scope the fix to existing `#site-header::before`: clear its inherited top border and apply a gradual alpha mask at >=801px while retaining the current single fortress image, crop and navigation. In the same PR #18, ensure tablet/zoom Crosshair photo feather actually overlaps its text by extending only the original ratio-safe art wrapper 36px; check real Chromium 960px screenshot. Documented in [docs/visual-qa-lessons.md](docs/visual-qa-lessons.md).

> **Dashboard 01.54 — zoom-responsive card seam repair (2026-12-18).** User reported an abrupt dark edge still present in Build 01.53. The screenshot clearly reveals two-column **Crosshair Studio** card at enlarged browser zoom (CSS width falls into 631–1099px tablet media query). This breakpoint retained a rectangular image left and a hard opaque content pane right; the previous >=1100px fade never addressed it. Make **no layout or dimensional changes** outside this breakpoint: feather the existing single 436×220 image horizontally into transparent text contrast, and soften first-two card bottom fades. Do not duplicate the photo, make it a `cover` background, distort aspect ratios, or resize hero/nav/progress. Verify actual 1024×768 and 960×780 browser screenshots as well as existing desktop/mobile cases; inspect visual output, not just test result. Preserve all historical failure lessons in [docs/visual-qa-lessons.md](docs/visual-qa-lessons.md).

> **Dashboard 01.53 final QA correction (2026-12-18):** After the first candidate layout passed 1672/1440 Chromium geometry, the 1366×768 screenshot test caught Thai description text too close to the artwork. The overlap is now reduced from 38px to 33px and the fading overlays adjusted to avoid a visible dark horizontal strip without duplicating or stretching the source artwork. At 1100–1499px, verify both image/text separation and readability. This does **not** change full-width cards, outer gutters, hero, Progress, or any other menu. Cross-module failure log: [docs/visual-qa-lessons.md](docs/visual-qa-lessons.md).

> **Dashboard 01.53 — two localized fixes, 2026-12-18 (pending browser visual acceptance).** The user reported visible *outer side gutters* around the 01.52 card row (especially with browser zoom) and the *hard dark cut* where the illustration meets the card text. The user explicitly reconfirmed that a card's artwork must **never be rendered twice** (01.51 previously repeated the same photo as an image and full-card CSS background). Corrective patch **only** changes `assets/dashboard-recovery-0152.css`: card grid now uses `width:100%; max-width:none; margin-left/right:0` within the existing Dashboard container, with only intentional **inter-card** gaps; do not resize Hero, sidebar, Progress, sensitivity panel, or other modules. Each card has exactly one original 436×220 `<img>` with a longer single-layer alpha mask, a transparent→translucent crimson bridge under text, and no second `url(...)` image on card background or hard opaque dark strip. Preserve readable Thai text and imagery without stretching or duplicating it. New browser QA explicitly compares both outside card edges to full-width Progress, checks no photo background duplication, all typography and click behavior, and screens at seven viewports. User approval requires rendered comparison, **not** just passing CI. Details and cumulative errors are in [docs/visual-qa-lessons.md](docs/visual-qa-lessons.md).

> **Dashboard 01.52 — targeted correction of rejected 01.51 (2026-12-18; pending visual QA/user acceptance).** User-provided live screenshots prove 01.51 is **not design-approved**, even though its CI was green: its 1288px capped grid introduced excessive side whitespace, original images appeared smaller, and rendering each artwork twice (img and cover background) placed image subjects behind live text. Return to **01.50** as the design baseline by removing `dashboard-unified-0151.css` from active HTML. Load only component-scoped `dashboard-recovery-0152.css` after 01.50: modest card shrink, slightly increased gaps without big outer gutters, one original 436:220 image per tile, safe readable text transition, removal of only hero-bottom dividing border. Do not change Reyna scale/position, Sens values, Progress width, navigation, or 3D/testing logic. Require actual branch Chromium visual inspection before merge. **Reusable failure log, preventive workflow and release gates for every module:** [docs/visual-qa-lessons.md](docs/visual-qa-lessons.md). Historical 01.51 CSS may remain in source control but MUST NOT load.

> **Dashboard 01.51 visual tuning (2026-12-18, user request; acceptance pending).** Build 01.50 is close but the three menu cards are still too large/elongated, and the full-width horizontal edge where Reyna's hero meets the menu row feels like two separate panels rather than one integrated cinematic page. Do not revert the clear card titles, live data, edge glow or non-distorted artwork fixed in 01.50. New dashboard-only `assets/dashboard-unified-0151.css`: center desktop feature row with max-width 1288px, preserve 436:220 original art and natural text height rather than stretching boxes; gently overlap image and copy; a separate full-card background layer reuses each original illustration behind both real heading and description, with a translucent shading gradient (max 48%) and text shadows instead of an opaque black band; remove hero's bottom border and fade the original-ratio Reyna art through a masked pseudo-layer onto a shared red/black dashboard background, without changing character proportions. Progress row aligns to the curated column on desktop. Tablet no longer stretches a third menu tile sideways across the whole page; it remains a centered, normal-aspect card. Tablet Reyna scene additionally fades to the shared backdrop *before* the photographic image ends, preventing a hard horizontal image edge behind the Sens panel. Keep whole-card click/keyboard navigation, accurate source values, no arrow badges, original game/Finder code. Chromium evidence and negative overflow checks at 1672×941, 1672×812, 1440×810, 1366×768, 1100×740, tablet 768×900 and phone 390×844 are mandatory. Review actual screenshots for **seamless page continuity** and typography (not just geometry) before merging.

> **Dashboard 01.50 visual-legibility correction, 2026-12-17 (PR #14, pending user visual acceptance).** The user rejected the 01.49 live browser image: Reyna was visibly stretched, the three large feature cards felt cramped/clipped, their labels were too small relative to artwork, and crimson luminous borders did not stand out. The root of the distortion was the 01.49 `background-size:100% 100%` forcing a 1422×356 scene into a different canvas shape; cards additionally used conflicting fixed height and negative image/text overlap. The dashboard-scoped 01.50 stylesheet `assets/dashboard-polish-0150.css` loads last and preserves desktop hero artwork at native ratio (`auto 100%`) and a stable desktop hero height, with vertical scroll rather than squeezing short desktop browser windows. Feature images remain source-ratio 436:220 and `object-fit:contain`, card heights grow with HTML copy, headings target 22–27px on standard desktop and descriptions 14–14.5px (13.5px on compact desktop), with stronger neon borders, hover and focus visibility. The entire three cards remain links, no arrow badges or fabricated metrics. Existing Finder/game engine/calibration and history logic are untouched. Real Chromium QA: `tests/dashboard-polish-0150.browser.cjs`, 1672×941, **1672×812**, 1440×810, 1366×768, 1100×740, 768×900 and 390×844; check source aspect and loading, font sizes, border/glow, no overflow/clipping, keyboard/click navigation and image screenshots. **CI pass is not user design approval; compare actual rendered screenshots for readability, composition and spacing before merge.**

> **Build 01.49 — dashboard image source/canvas-ratio regression fix, 2026-12-17 (PR #13).** The approved source hero is **1422×356**, with Reyna's hair starting near its top edge; card artworks are **436×220**. **Root cause**: a desktop rule `@media(min-width:1100px) and (max-height:820px)` shortened the 356px hero to 308px while `background-size:cover` vertically cropped her hair; independent 176–218px art heights plus `object-fit:contain` letterboxed 436×220 cards on short windows and produced an abrupt image/HTML text seam. **Required fix**: keep desktop hero source fully visible at original designed height regardless of available browser window height (scroll instead of squeezing); display card art in true 436:220 ratio; feather its bottom with alpha mask, a gradient and overlapping accessible text in live DOM. Check screenshots **1672×812** (Windows Chrome practical content size) as well as **1672×941**, 1440×810, 1366×768, 1100×740, tablet 768×900 and mobile 390×844. Card links must still be entirely clickable and have NO arrow badges. **For subsequent pages including Finder**: do not solve short-window fit with source-image cropping; do not place artwork inside a fixed-height frame that changes its display aspect; grade composited images into real text panels without hard rectangular seams. CI green alone is not perceptual approval; view actual images before release.

> **2026-12-17 Dashboard 01.48 reference fidelity fix.** The user rejected 01.47 because Reyna was cropped into an oversized head and the sensitivity-analysis mouse lost its lower body. Branch fix/dashboard-final-reference-0148 uses the *latest approved red reference* 1672×941 to make **four art-only WebP files** at the real display dimensions: hero-cinematic-ref-0148.webp (1422×356; Reyna pose, shoulders, torso and violet energy in its original composition with background plate cleaned), plus card-sens-ref-0148.webp, card-aim-ref-0148.webp and card-crosshair-ref-0148.webp (all 436×220). Sens art includes the mouse, target art includes the dummy, crosshair art includes the color/sliders panel. ALL text/statistics/links are live HTML. Never add another independently oversized full-agent portrait, never object-fit:cover or object-fit:fill feature images, never bake fake stats or arrows into clickable cards. Dashboard-final-0148.css is last style; lock sidebar 250px, Hero 356px, cards 442×322, Progress 164px on approved desktop reference. Browser QA tests six viewport sizes incl 1672×941 and mobile; verify subject and mouse visibly before merge. Finder/3D engine/other app untouched.

> **Dashboard 01.47 visual ref correction (2026-12-17) — user-approved 1672×941 image, final reference.** The 01.46 team-screen-based portrait + vector cards was visually rejected; structure passed programmatic QA but art did not match the approved design. Restore primary photographic, soul-energy Reyna art `assets/hero-reyna-red.webp` (already in GitHub), with three different cinematic `card-*-red.webp` source art assets instead of flat vector illustrations. Match screenshot at 1672×941: 270px sidebar; ~363px hero; three ~433×333 feature cards; 167px Progress row. Text, actions, Sens, DPI, eDPI and session stats must remain LIVE DOM. No arrow buttons or overlays on feature cards; whole cards remain clickable. New `assets/dashboard-reference-0147.css` is the last stylesheet. Browser QA `tests/dashboard-reference-0147.browser.cjs` captures six viewport sizes including mobile and asserts reference geometry. **Do not confuse passing automated geometry with visual acceptance:** real screenshots must be inspected visually. The user's priority is to match the approved image, not to create new designs.

> **2026-12-17, Dashboard 01.46 redesign candidate — DO NOT CLAIM VISUAL APPROVAL BEFORE BROWSER QA.**
> Source of truth is the user's approved crimson/red mockup (Reyna front-facing hero, black-red sidebar, three distinct cinematic feature cards, real-data Progress). Build 01.45 was not approved; the *original 01.45 illustrations were screenshot crops* at hero 1500×445 and card 900×345 and the CSS used cover cropping. It did not meet the approved art quality. **Build 01.46 replaces the PRIMARY art entirely**: `assets/dashboard-reyna-portrait-0146.webp` is an independent high-res transparent Reyna portrait sourced from Valorant-API (Riot's character art); `assets/dashboard-fortress-hires-0146.webp` is a separately sourced 1920×750 color-graded game environment (the independent `dashboard-hero-scene-0146.svg` remains an unused backup); three `assets/dashboard-*-art-0146.svg` are *three hand-crafted 1200×600 vector foreground illustrations* (Sens analysis workstation, FPS target arena, crosshair editor) layered onto **three different high-res game map backdrops**: `dashboard-{sens,aim,crosshair}-backdrop-0146.webp`. Each source is independent of the approved UI mockup; none are extracted from the screenshot. Every card art element uses the matching 2:1 aspect ratio + `object-fit: contain`; all heading, copy, action, real metrics, and icons remain independent DOM.
> **Unchanged behavior:** Entire `<a class="cin-feature">` cards navigate via original `go(...)`; NEVER insert arrow buttons, `:after` arrow pseudo-elements or block pointer events on card surfaces. My Sensitivity shows real input DPI, sens and eDPI; Progress is local history, never painted-on placeholder stats; engine, tests, sessions and Finder logic unchanged.
> **Correct release status:** Work on branch `feat/dashboard-fidelity-0146` PR #10. GitHub checks and actual Chromium screenshots are necessary but not sufficient for reference-level visual approval; the user decides whether artwork and layout are close enough. Do not claim fully approved merely from tests. Preserve previous release until PR passes.
> **QA gate:** `tests/dashboard-fidelity-0146.browser.cjs` uses actual Chromium/Playwright at 1672×941, 1440×810, 1366×768, 1100×740 and 390×844. Must prove independent image sources load at full dimensions, feature art displays at 2:1 without crop, readable font minimums, no horizontal overflow, no arrows and keyboard/mouse full-card navigation. Compare screenshot visually against the user-approved reference, not merely check CI green. Deliver visual evidence, note deviations honestly.
> **Design contract for ALL remaining pages:** avoid mockup cropping and lossy downsampling; author high-resolution, aspect-ratio-aware independent art; keep text/controls/metrics in accessible HTML/CSS (never baked into art); reserve >=17px card titles / >=12px descriptions at desktop, stronger standards for headings; use distinct semantic SVG icons; retain approved layouts/flows and test a few real viewport sizes in the browser before merging. `assets/dashboard-fidelity-0146.css` defines shared conceptual tokens `--vsl-red`, `--vsl-red-border`, `--vsl-red-surface`, `--vsl-copy` (do not blindly recolor Finder until its own approved reference is implemented).
> **Artwork note:** Reyna artwork is derived from Riot-owned VALORANT data served through Valorant-API; do not represent it as original character IP, and retain the project's unofficial/non-affiliated distinction.

> **Dashboard 01.45 card clickability hotfix (2026-12-17):** The entire `<a class="cin-feature">` is already clickable and keyboard-focusable. **NEVER add arrows, overlay arrow buttons, or a `::after` / `:after` pseudo-element with a `›` to the three dashboard cards. Build 01.45 accidentally added arrow boxes through `assets/dashboard-red-0145.css`. This hotfix removes that CSS and the reserved right-side text padding, adds a regression test, and busts the stylesheet cache. Preserve this design decision during all future theme changes. The source red art is at 900×345 for cards and 1500×445 for hero; cover-cropping into a 460×245 card hides side content, and 30–68KB WebP compression limits fine detail. Do not claim image fidelity unless image source dimensions, crop and compression are independently validated using real browser captures.

> **Dashboard-only visual QA candidate (2026-12-17, draft PR #6, NOT MERGED).** Branch `fix/dashboard-visual-fidelity-0142` contains `assets/dashboard-0142.css` and `.github/workflows/dashboard-qa.yml`. Automated Node regression checks passed and genuine headless Chrome Dashboard captures were collected at 1100×740, 1440×810 and 1649×820; the second iteration fits the Progress & History section in-frame at 1440×810 and 1649×820. **However the artwork itself is still below the user's cinematic reference. Do NOT call this release complete or merge by default.** Existing 2600×1000 hero ratio ≈2.6:1, while a typical dashboard hero viewport is roughly 3.5–4:1; `background-size: cover` necessarily crops a large vertical portion. Replacing the source with a genuinely high-detail, correctly composed, wide-aspect hero and properly framed card artwork is the remaining visual gate. Do not try to fix missing source detail by multiplying CSS filters or endlessly tweaking `object-position`. The user's explicit instruction is to perfect **Dashboard only** before continuing other pages.

> **Handoff / Continuation (updated 2026-12-17, UI Build 01.45).** Start here when a chat reaches its limit. This file distinguishes the existing implementation from the long-term product specification below. The older V2 requirements remain preserved; they are *not* all implemented.

# CURRENT PROJECT HANDOFF — READ FIRST

## Build 01.45 — Crimson Dashboard with Reyna (2026-12-17)

- **Latest explicit user approval:** Replace the existing violet Dashboard with the last front-facing Reyna red-and-black design concept supplied in chat (glowing violet soul energy, charcoal/crimson neon, very large italic "Dashboard" headline). The reference is an **illustration of intended UI**, not a screenshot of the live code.
- **Scope:** change only Dashboard and its visually connected sidebar while Dashboard is active; do not recolor or rewrite Finder/Aim/Settings in this update. The earlier approved Dashboard 01.43 is retained in Git history as a rollback point.
- **Real assets:** `assets/hero-reyna-red.webp` (wide character/environment, visible frontal Reyna) and **three different illustrations** `assets/card-sens-analytics-red.webp`, `assets/card-aim-range-red.webp`, `assets/card-crosshair-red.webp`, plus `assets/sidebar-ruins-red.webp`. The assets were cropped from the user-reviewed original AI-generated reference art without baking labels, active buttons, or fake stats into the images; the UI renders real text and actions in HTML.
- **Style:** `assets/dashboard-red-0145.css` loads last and is scoped to `.cin-dashboard` or `body:has(#page .cin-dashboard)`. Red sidebar highlighting is Dashboard-only, glass sensitivity panel, original artwork, three full-card clickable navigation cards and red Progress & History frame. The aim and crosshair icons must be visually distinct: Aim Training reticle vs Crosshair Studio editor-monitor icon.
- **Markup:** `assets/cinematic-v2.js` dashboard returns heading "Dashboard" and a subtitle, Thai product copy, original full-card anchors, real sensitivity/DPI/eDPI, real recent-session graph and metrics. Never insert 96.4%, 12 sessions, 2h34m or other demo values from the reference concept; only real local data, or an empty state.
- **QA:** `tests/dashboard-red-0145.test.js` validates images, Dashboard-only scope, icons, and live data; `.github/workflows/dashboard-qa.yml` produces actual Chromium screenshot captures with Thai fonts at 1672×941 (reference dimensions), 1649×820, 1440×810, 1366×768, and 1100×740. Review real screenshot against source, not merely tests. Browser screenshot action does **not** verify interactions; regression checks and manual click-through still matter.
- **Design caveat:** because the user-provided reference was rendered as one flat AI-generated image, independent original-source artwork is obtained by extracting only image-only scene regions with no baked UI. Actual layout, typography and controls are real browser content, so exact pixel parity is not guaranteed.
- **Acceptance:** user determines if this Crimson Dashboard looks like their approved red concept; further design changes must use the actual web screenshot as ground truth, without replacing the site with a mockup.


## Build 01.44 — Find Your Sens matches approved Dashboard (2026-12-17)

- **User feedback:** Dashboard 01.43 is approved as beautiful and clean. The Find Your Sens route looked like a different product because Finder typography was reduced to 8–11px in several controls, while Dashboard uses clear cinematic hierarchy and premium violet glass styling.
- **Design rule:** Dashboard 01.43 remains the visual source of truth. Keep the same font family (Inter/Segoe UI/Noto Sans Thai), 11px uppercase kicker, 34–45px Finder page heading, ~20px panel headers, ~16px test-mode titles, 13px labels, 16px input values and 15px primary action.
- **Implemented:** assets/finder-0144.css, loaded after approved Dashboard CSS, scopes all layout changes to Finder. It top-aligns the view to eliminate oversized blank header, balances DPI/Sens controls with the 3 mode cards, adds clear active states and readable Compare, settings and action controls, and keeps the substantive four-step explanation at the bottom. Desktop uses two columns; tablet/mobile stack.
- **Critical functionality unchanged:** selectFinderMode(), startFinderChoice(), duel(), compareSens(), update('dpi',this), update('sens',this), and the aim engine/telemetry remain untouched. No fake measurements; eDPI is derived from inputs.
- **QA:** tests/finder-0144.test.js plus .github/workflows/finder-qa.yml generate screenshots from an actual Chromium-loaded copy of the site navigated to Finder at 1649×927, 1366×768 and 1100×740; workflow also checks the unchanged Dashboard. It installs Thai font packages on the CI runner so Thai content renders, not square tofu glyphs. Check CTA visibility and horizontal overflow.
- **Acceptance:** user should visually inspect actual Finder browser capture and navigation, then decide if this matches approved Dashboard quality. If not, adjust Finder only; do not redesign approved Dashboard. Do not claim success based on unit tests alone.


## Dashboard-only Build 01.43 — original graphics and screenshot acceptance (2026-12-17)

- User scope: **Dashboard only**. Other routes, gameplay scoring, sensitivity engine, Aim Coach, and session data must remain unchanged.
- The real **original-source AI-rendered images** for this release were taken from the previously generated 1774×887 pink/violet training-range artwork and 2172×724 cinematic triptych rather than the tiny previously compressed dashboard crops. The actual files committed in GitHub are `assets/hero-cinematic-hq.webp`, `assets/card-find-sens-hq.webp`, `assets/card-aim-training-hq.webp`, and `assets/card-crosshair-studio-hq.webp`. These are genuine 1774×887 and 724×374 source-resolution WebP files, not AI upscaling of the old 3–4 KB files.
- `assets/dashboard-0142.css` manages responsive composition; `assets/dashboard-0143.css` contains the final hero crop, integrated photographic feature-card overlays, larger readable titles and descriptions, and single-line Progress & History header.
- The same existing GitHub Actions browser-screenshot workflow also captures real static-site Chrome images at **1672×941 (matching the pixel dimensions of the original visual reference)**, 1649×820, 1440×810, 1366×768, and 1100×740. A passing screenshot workflow only means screenshots were produced; the user should personally judge likeness.
- Visual reference: `a_highly_detailed_cinematic_neon_lit_valorant.png` from the earlier conversation. It is a **mockup**, not a screenshot of the live application. Do **not** claim the implementation reproduces it pixel-perfectly. The reference contains invented example session metrics; the actual site must never fabricate them.
- Dashboard cards are full-surface clickable and keyboard focusable; no small decorative arrow buttons. Custom SVG navigation icons remain. No low-poly gun overlays.
- Dashboard screenshot comparison should always show the **original reference as supplied** next to a **Chromium screenshot of the real running website**, with source labels, identical 1672×941 viewports and an explanation that values like 0.320/0.252 and history differ because the website uses local data.
- If user rejects the Dashboard's graphic standard, **pivot to a cohesive Dark Precision design deliberately feasible with first-party vector/CSS** rather than endlessly adding glow/sharpen filters to compressed art. Do not rewrite core testing engine while changing the dashboard visuals.


## CURRENT PRIORITIES AND QA — Build 01.41

**User's most recent request:** finish visual/graphic polish and re-layout Find Your Sens with balanced left/right and top/bottom placement so desktop setup lives within ONE viewport. The real deployed screenshot, not an image mockup, is the acceptance target.

- **Reference priority:** crisp cinematic purple/pink Dashboard with precise image crop, two-line “Find Your Sens. / Refine Your Aim.” hero, legible feature cards, sidebar with consistent line icons, and no redundant card arrows or unrelated DPI/eDPI symbols.
- **Implemented in 01.41:** `assets/lab-icons.js` creates a consistent SVG icon set for navigation and main headings; `assets/fidelity-0141.css` corrects proportions and provides a balanced 2-column Finder with compact native test controls and the four-step illustrated explainer in the same viewport. Existing Sens tests and mouse/aim engine remain unchanged.
- **Actual automated browser verification (Chromium/Playwright):** at 1366×768, Finder document height = 768px and viewport = 768px; at 1920×1080, both are 1080px; at 1100×740, both are 740px. No horizontal overflow or browser JavaScript errors were observed in these test runs. Smaller mobile screens intentionally scroll vertically.
- **Persistent graphics warning:** upscaling or sharpening existing low-bitrate WebPs can improve presentation but cannot guarantee true original detail. Judge final quality by actual screenshot next to user's reference. A green CI pass alone is insufficient for visual acceptance.
- **QA process:** feature branch `fix/ref-quality-finder-one-screen-0141` generates Chromium screenshots (desktop/mobile) and evaluates viewport metrics; the clean release branch `fix/vsl-quality-release-0141` contains only production-ready source changes and tests. Do not merge screenshot scaffolding/workflow files into production.
- **Explicit user preference:** no placeholder Ghost/Phantom 3D models and no returning to unrelated features while graphics and Finder layout need work; keep the existing arena viewmodel hidden. Do not keep asking for ref again, it was already provided.

## Repository, live site and current direction
- Repository: https://github.com/phurin-ppm/valorant-sens-lab
- Live GitHub Pages: https://phurin-ppm.github.io/valorant-sens-lab/
- Default branch: \`main\`; changes are reviewed in short feature branches/PRs and published by GitHub Pages from \`main\`.
- User-approved visual reference: the dark cinematic violet/pink esports dashboard screenshots supplied in ChatGPT conversation on **2026-12-17**. Sidebar on the left; cinematic sunset training range hero; "Find Your Sens. Refine Your Aim." heading; current Sens/DPI/eDPI panel; 3 immersive navigation tiles (Find Sens, Aim Training, Crosshair Studio); compact real-data Progress & History footer. The original screenshot is **the visual goal**, not the previous generated mockup used as proof of completion.
- **Non-negotiable user preference:** actual website quality must match the visual ambition. Do not send standalone AI mockups instead of verified working-site screenshots; do not claim pixel-identical, photorealistic or finished without browser visual checks. Prefer taking longer and verifying over rushing.
- **User feedback**: earlier hero/tile raster art was heavily compressed (in Build 01.39, \`assets/hero-cinematic.webp\` was ~26 KB, card WebPs ~2.8–4.4 KB), visually blurry when enlarged. Replace with genuinely high-resolution assets and appropriate aspect ratios; no CSS sharpening filter can restore lost detail. Existing work is a baseline, **not user-approved final graphic quality**.
- **No decorative guns:** procedural low-poly "Ghost/Phantom" 3D and SVG viewmodel assets were judged unsatisfactory. Visual overlays are hidden in the arena in \`assets/visual-refine.css\`. Keep them hidden unless the user specifically approves a **high-quality, verified** replacement. Do not block targets or introduce gun simulation.
- Dashboard cards are **whole-card clickable**, keyboard focusable, and have **no small arrow action**. DPI/eDPI values should not have irrelevant icons. Never reintroduce either.
- All visible progress figures must come from actual local history; never use mocked 82.6 / 35.8% / 6h42m as real user data.

## CURRENT ACTUAL IMPLEMENTATION (do not confuse with long-term React/Three.js plan)
- As of Build **01.41**, this is a **static single-page HTML/JavaScript app** at \`index.html\`; it is **not yet a React + Vite + Three.js application**. Main logic, UI templates, and the perspective-projecting Canvas 2D training range reside in the large inline script in \`index.html\`.
- Presentation layers: \`assets/premium-ui.css\` → \`assets/cinematic-v2.css\` and \`assets/cinematic-v2.js\` → \`assets/visual-refine.css\` → new \`assets/ux-quality.css\` and \`assets/ux-quality.js\` in Build 01.40.
- These scripts enhance the rendered DOM **after** the legacy \`render()\` runs. No change to Pointer Lock, mouse sensitivity conversions, firing, collision, tracking, or scoring is needed for a visual update.
- Training modes actually playable: Flick (center → peripheral → center), Micro, Tracking (two-axis path), Switching (0.10-second HP hold), MovingSwitch (horizontal moving HP targets), separate Gridshot warm-up. Finder: Quick, Beginner, Advanced, compare two Sens (Duel). Sessions and settings stored locally.
- On-device heuristic "Aim Coach" and schematic replay are experimental, **not trained AI**; accuracy of recommended Sens against the real VALORANT game is not established.
- The big product matrix in later sections (24 drills, bots, dedicated WebGL engine, full benchmark, React/Vite migration, all advanced routines) remains **future work**, not implemented.
- User has approved a maximum of **30 minutes total** for Finder tests including breaks; Beginner default 18 min; Quick 5–8 min; Advanced typically 15–25 min; Sens Duel 2–3 min. Existing prototype scheduling might differ from targets; do not present aspirational times as independently validated.

## UI FIXES requested on 2026-12-17
1. **Dashboard** — Stop image blur and wrong cropping, keep original image composition: left space for heading, visible right-side target training range, screenshot-like proportions, purple glass panel, 3 crisp immersive cards, compact legible footer. Use source assets with enough pixels and sane WebP quality. Do not use tiny thumbnails stretched to full width. Click anywhere on the three tile surfaces to enter mode.
2. **Aim Training** — Five modes must have **distinct, recognizable illustrations** (not repeated red dots on identical backgrounds), clear headings and a readable start button. Actual mode rules unchanged. Use meaningful differences: center flick vectors, precision magnifier, smooth tracking trail, stationary target HP, horizontally moving targets with HP.
3. **Find Your Sensitivity** — Eliminate the giant empty lower region: keep working DPI/Sens controls and mode buttons; add a visually polished but **informative** test flow, skill explainer and what users get from each test. No fabricated scores or decorative filler pretending to be measurements.
4. **All pages** — desktop layout must not accidentally become a tall horizontally scrolling navigation bar at zoom or narrow widths; support narrow tablet/mobile, visible keyboard focus and \`prefers-reduced-motion\`. Use meaningful icons only. Compare actual 1920×1080 screenshots (also browser zoom 125%/150%) to the provided reference.

## Build 01.40 visual work (current feature branch)
- \`assets/ux-quality.css\`: visual-spacing refinements for hero, 3 dashboard cards, Sens form, 4-step educational panel, 5 distinct Aim Training cards and responsive breakpoints.
- \`assets/ux-quality.js\`: post-render UI enhancement with five distinct SVG drill preview compositions and real information panel for the Sens finder. User-facing cards and existing actions continue to call the same \`go()\` / \`startAimTraining()\` / \`startFinderChoice()\` code.
- These **are implementation steps, not proof of visual acceptance**. Confirm actual browser screenshots and test no regressions before calling release approved.

## Quality and shipping checklist
- Code tests: \`node --test tests/*.test.js\`, GitHub workflow \`.github/workflows/quality.yml\`.
- Manual Chrome/Edge checks: 1920×1080 & 1366×768 desktop, 125%/150% browser zoom, narrow screen ≤ 800px, Dashboard/Find Sens/Aim Training/Settings, Pointer Lock gameplay, EXIT & history, no overlays on targets, no horizontal overflow, lazy image loading, actual visual sharpness.
- Confirm all buttons/whole-card links, keyboard focus, and accurate text/metrics. Check that \`main\` GitHub Pages deployment succeeded; clear cache with versioned asset URLs.
- Do not merge/build-mark complete merely because CI passes; CI tests logic but cannot determine whether screenshots look premium.
- For future chat: read this file, \`README.md\`, \`CHANGELOG.md\`, then review \`index.html\` and the presentation scripts. Continue existing repository; **do not propose rebuilding the entire app from scratch** or ask to reapprove the settled V2 specs.
- If a task is too large for one turn, deliver concrete working commits and honestly state which visual/interaction tests remain unverified. Never promise asynchronous work.

---

# Valorant Sens Lab — V2 Specification

Status: Approved product requirements; implementation and validation pending.
Target: VALORANT only. Slogan: Find Your Sens. Refine Your Aim.

## 1. Product goals
- Browser-based 3D aim training and evidence-based sensitivity recommendations.
- Guest-only, no account; local history. Short, effective sessions; avoid fatigue before competitive play.
- No recoil, spray, spread, reload, weapon simulation, agents or abilities. Single-click hitscan.
- Independent project; no Riot affiliation or guarantee of identical game feel.

## 2. UI and navigation
Modern dark esports theme (black/red/gray), clean layout, modest effects. Approved dashboard concept: left navigation, top utilities, hero, three primary module cards, aim score/radar, current sensitivity, recommendation and recent activity. Mockup numbers are illustrative only; show empty states until real data exists.
- Dashboard: Daily Benchmark, Smart Training / Recommended for Today.
- Sensitivity Lab: Quick, Beginner, Advanced, Sens Duel.
- Aim Training: Aim Routine, Warm-up, Free Practice, Weakness Fix, Recovery Aim.
- Valorant Training: human-shaped bots and tactical drills.
- Crosshair Studio, Progress & History, Settings.
Keep new modes nested rather than adding excessive main navigation. Thai-friendly UI; English drill labels.

## 3. Technology and architecture
React, TypeScript, Vite, Three.js/WebGL, Tailwind CSS, Pointer Lock API, Web Audio API, Recharts, IndexedDB, Vitest, Playwright. Verify availability before setup. Shared modular 3D engine, input/calibration module, drill runner, telemetry, sensitivity search, analysis, persistence and UI. Prefer stable frame timing and low latency; support 60–360 Hz where hardware permits, configurable graphics. Handle WebGL/Pointer Lock failures and focus loss gracefully.

## 4. Sensitivity engine
- Perspective camera, centered crosshair, relative mouse movement via Pointer Lock; request unadjusted movement where supported and disclose fallback. No mouse acceleration or artificial smoothing in engine. Cannot override OS settings reliably.
- Input DPI and in-game sensitivity; eDPI = DPI × sensitivity. Proposed VALORANT yaw 0.07 degrees/count per sensitivity unit; verify against game before claiming equivalence. cm/360 = 914.4 / (DPI × sensitivity × yaw). Example: 800 DPI, 0.327, yaw 0.07 ≈ 49.93 cm/360.
- Store full precision; display sensitivity to 3 decimals. Adjustable FOV; verify horizontal/vertical conversion and aspect ratio against VALORANT. Optional ADS test only after calibration.
- Raycast hits against actual 3D targets, varying depth and movement. Record trajectories, timestamps, target geometry, input conditions and frame timing. Pause invalid trials on focus loss or major frame drops.

## 5. Arenas
1. Precision Arena: spheres, flick and micro tasks, minimal distraction.
2. Movement Arena: moving spheres, tracking and switching.
3. Valorant Range: human-shaped bots at different distances.
4. Tactical Arena: walls/corners for peek reaction and crosshair placement.
Use shared engine and reusable geometry. Sensitivity Lab and general aim training use spheres; human bots are separate Valorant Training content.

## 6. Sensitivity Lab
All tests capped at 30 minutes elapsed including warm-up/rest. Default rounds 30–60 seconds, rests 10–15 seconds. Stop early only when sufficient evidence; if inconclusive at cap, show uncertainty and offer another session rather than forcing a winner.

| Mode | Default | Maximum | Purpose |
|---|---:|---:|---|
| Quick | 5 min | 8 min | Meaningful initial screening across aim skills |
| Beginner | 18 min | 20 min | Establish initial sensitivity without relying on existing preference |
| Advanced | 20 min | 30 min | Detailed adaptive comparisons; typical 15–25 min |
| Sens Duel | 2 min | 3 min | Blinded comparison of two values; preliminary if sample small |

Beginner target schedule (18 min): familiarization 2, broad search 4, skill assessment 4, fine search 4, final validation 3, cumulative rest 1. Adjust actual rest/round allocation within cap; do not claim this schedule is empirically optimal. Start with accessible targets, allow adaptation, emphasize control rather than raw speed. Recommend recheck after 3–7 days of play.

Search: broad low/mid/high range for beginners; for existing sens, candidate offsets e.g. ±5/10%, then refine (example step 0.005). Randomized/blinded balanced ordering, adaptation periods, repeated A/B validation. Match target difficulty and distributions across candidates. Do not adapt difficulty during comparison. Keep current sensitivity if supported; avoid false precision. Report range and uncertainty; insufficient evidence must not produce a definitive recommendation.

Metrics: accuracy, reaction time (onset to movement), acquisition time, tracking RMSE/angular error and time on target, overshoot/undershoot from trajectories (not miss rate), flick error by angle, horizontal/vertical bias, consistency and stability over time. Define event detection and invalid-trial criteria explicitly. Preliminary weighting hypothesis: micro 25%, flick 25%, consistency 20%, acquisition 15%, tracking 10%, switching 5%; validate before production use. Confidence must derive from repeatability/sample quality, not fabricated percentages. Confirm in actual Practice Range/Deathmatch; browser results are not proof of in-game superiority.

Results: three sections: recommended sensitivity/range (copy, eDPI, cm/360, uncertainty); current vs candidate measured analysis; practical improvement suggestions and personalized routine. Explain insufficient data and limitations.

## 7. General Aim Training
24 sphere drills × 3 difficulty levels (Easy/Normal/Hard) = 72 configurations.

| Skill | Drills |
|---|---|
| Flick | Short, Wide, Vertical, Random |
| Micro | Micro Precision, Head Correction, Micro Switching, Moving Micro |
| Tracking | Smooth, Reactive, Speed, Strafe |
| Switching | Close, Wide, Headshot, Dynamic |
| Reaction & Acquisition | Random Spawn, Peek Reaction, Timed Target, Selective Reaction |
| Precision & Stability | Static Precision, Controlled Flick, Hold Stability, Repeated Precision |

- Aim Routine: personalized 5–15 min, 2–4 relevant drills.
- Warm-up: 3/5/10 min, default 5 min, low/moderate intensity.
- Free Practice: 1–5 min, user-selected drill/difficulty.
- Weakness Fix: 3–5 min from measured weaknesses.
- Recovery Aim: 2–3 min gentle control, only if not already fatigued; rest instead if discomfort.
- Daily Benchmark: 3 min, equivalent standardized conditions, comparable history.
- Smart Training: recommend a routine from recent results and available 3/5/10/15 min budget; include rests in displayed total. No invented recommendation if no data; offer generic warm-up.
- Adaptive difficulty permitted for training only. Separate training progress from sensitivity search; no automatic sensitivity changes from routine fluctuations.
- Fatigue management: avoid prolonged high-intensity flicks; offer rest/stop on declining performance, not a medical diagnosis. Allow stopping and saving partial results.

## 8. Valorant Training 3D
5–10 minute sessions; six core drills: Headshot Precision, Crosshair Placement, Strafe Shooting, Peek Reaction, Multi-Bot Switching, Distance Control. Add First Shot Precision (2–3 min), focused on initial shot acquisition and correction. No recoil simulation.
Human-shaped bots: calibrate proportions/angular size against actual VALORANT Practice Range references at known distances. Exact official hitbox dimensions unverified; do not invent. Separate mesh and hitbox; outline must not enlarge hitbox. Enemy highlights: Red Default, Purple Tritanopia, Yellow Deuteranopia, Yellow Protanopia; approximate until verified. Use outline, not full-body fill.

## 9. Customization and persistence
Crosshair Studio: color, inner/outer lines, center dot, thickness, length, offset, outline, opacity, presets, JSON export/import; no claim of official Riot share code compatibility. Configurable sphere colors. Crisp low-latency hit sound only on confirmed hit, volume/mute, optional tracking sound, countdown/end sounds. Local settings and history via IndexedDB; no login. Allow reset/export of local data.

## 10. Implementation roadmap (priority order)
1. Verify tools/dependencies and initialize repository; dashboard/navigation matching approved concept.
2. Build playable shared 3D engine and sensitivity calibration; verify math and input behavior.
3. Implement Quick/Beginner/Advanced/Sens Duel and telemetry.
4. Implement adaptive analysis, uncertainty and results UI.
5. Implement all aim drills, routines, warm-up, benchmark and smart training.
6. Implement Valorant bots and tactical drills; calibrate visual proportions.
7. Crosshair, audio, settings, history and polish.
8. Unit/integration/browser tests, performance profiling, build and usage documentation.
First milestone: playable dashboard → arena → sensitivity settings → real target hits → measured result. Do not delay playable milestone for decorative assets. Deliver incremental working versions; clearly label incomplete features. No guarantee of full completion in one day.

## 11. Acceptance criteria
- Project installs, builds and runs with documented commands; no broken navigation.
- Real 3D camera movement, depth, hits and configurable sensitivity; verified conversion unit tests.
- All four sensitivity modes obey elapsed time limits and can stop safely; real measured results only.
- Fair candidate comparisons and explicit inconclusive outcomes; no fabricated confidence or score.
- All 24 drills and three difficulty settings, six core bot drills plus First Shot Precision, and approved auxiliary modes are functional before declaring V2 complete.
- Crosshair and settings persist; guest history works; audio can be muted.
- Handle pointer lock exit, focus loss, invalid input and frame drops; test on desktop browsers.
- Document remaining calibration, performance and validation limitations; do not claim exact VALORANT parity without evidence.

## 12. Instructions for Codex
Inspect existing repository before editing. Preserve working code where appropriate. Treat this file as product requirements, not evidence of existing implementation. Build the first playable milestone, run tests/build, report actual results and remaining gaps, then proceed incrementally. Do not substitute mock UI or hard-coded statistics for working features. Ask only for genuinely blocking decisions. The approved visual mockup is not embedded in this file; use the written dashboard description or request the original image if exact visual matching is required.

## UI clarification (Build 01.3)
Crosshair Studio must be a separate navigation page, with live preview and no DPI/sensitivity controls. Settings contains mouse, FOV, calibration, audio and target color only.


## Build 01.4 — Crosshair usability
Five one-click presets (Dot, Classic, Small Cross, Cross + Dot, Plus), independent line/dot toggles, contextual sliders, color swatches, reset and Micro practice shortcut. Shared SVG renderer and local settings retained. Sensitivity engine unchanged.


## Build 01.5
Corrected vertical mouse pitch sign: positive movementY looks down. Sensitivity scaling and crosshair unchanged.

Build 01.6 implementation note: Find Your Sensitivity navigation and preliminary multi-candidate comparisons; full adaptive analyzer pending.

## Round transitions
Require explicit Ready / Next Round click and five-second countdown before each round. Release pointer lock between rounds; exclude countdown from scoring. Preserve session time cap.

Build 01.8: tracking time on target and angular RMS; equal normalized task scores; visible sensitivity check; provisional recommendations only.

## Build 01.9
All finder modes use Flick, Micro, Tracking, Switching. Quick 3 candidates x 4 x 25s; Beginner 5 x 4 x 2 x 22s; Advanced 5 x 4 x 2 x 34s. Duel 2 x 4 x 20s. Adaptive refinement and independent validation remain roadmap items.

## Build 01.10 — usability and 360-degree calibration fix
- Dashboard uses a short primary action and three navigation tiles instead of lengthy explanatory cards.
- Finder's two-value comparison is displayed as "Compare 2 Sens" (formerly Sens Duel).
- 360-degree calibration uses left-click/Enter/Space once to mark the measurement start and again after moving the same physical mouse distance as one actual 360-degree rotation in VALORANT. It displays measured yaw and a suggested calibration multiplier, applied only after user clicks Apply.
- Physical mouse parity is unvalidated; a proposed calibration factor is meaningful only when the distance used for both tests is the same.


## Build 01.12 — aiming feedback controls
- Confirmed target hits render a short (<200ms) outline ring and small spark at the projected hit location, separate from sound (works when muted).
- Fire input on target hits plays a brief higher-frequency tone; misses play a lower-frequency tone. The sound volume and on/off toggle are separate from the visual hit feedback toggle.
- Targets use four quick presets (red #ff4655, purple #bb72ff, yellow #ffdf4e, cyan #48dcf2); selected color persists locally. Crosshair color remains separate.
- Hit and miss audio do not alter shot/hit counts. Calibration and Tracking modes remain unaffected by click-based firing feedback.


## Build 01.13 — Progress & History upgrade
- Latest session report displays accuracy (where shots exist), attempts/second, active duration, complete/partial status, and an actionable next step.
- Four separate skill panels: Flick, Micro, Tracking and Switching. Shooting modes show accuracy/attempts/acquisition delay; Tracking shows fraction of measured time centered on target and angular RMSE. Missing or insufficient data is explicitly marked.
- Heuristic coaching cues suggest limited drills, not proven causes. Incomplete sessions must not be used to select sensitivity, and multi-sensitivity results must not be conflated with a single-sensitivity baseline.
- All subsequent sessions save per-round mode, sensitivity, hits/shots, active seconds, Tracking on-target duration and squared-error accumulators, mean target-to-hit delay and longest miss streak. Browser localStorage remains the storage mechanism.
- Legacy records lack per-skill details and remain visible without fabricated statistics. Overshoot/undershoot, true reaction time, horizontal/vertical bias, stability and statistically valid confidence are still not implemented or validated.


## Build 01.14 — Dashboard hero visual
- The large Dashboard hero art is an original lightweight inline SVG tactical training-range scene (target dummies, cover, angular architecture) to evoke VALORANT training without using Riot copyrighted game artwork or declaring affiliation.
- Secondary module cards retain distinct mouse, aim targets, and crosshair images; no functional changes.


## Build 01.15 — Sens input quality & analysis update
- Interrupted rounds due to Pointer Lock loss or hidden tab restart with counters cleared. Severe timing gaps are tracked per round, causing the comparison to be marked insufficient if the sample is unreliable. The total wall-time limit continues counting.
- Calibration rejects measurements with over 15% additional absolute horizontal travel compared with net yaw displacement, implying significant reversal. The pointer-lock request may not establish confirmed raw input; cm/360 is labeled an estimate until verified against the actual game and mouse hardware.
- Candidate ranking computes matched skill-by-repetition scores: shooting speed × accuracy^0.75, and tracking time-on-target fraction divided by (1 + angular RMSE in degrees / 2). Scores are normalized to the best score for each comparable mode/repeat and then averaged across blocks. All formula weights and heuristic thresholds are preliminary and not validated.
- Quick and Compare 2 Sens do not independently recommend a new setting. Beginner/Advanced can return a provisional candidate only for complete two-repeat, four-skill results with >=10 shooting samples per trial, >=15 seconds tracking, acceptable frame continuity, >=7% improvement over current, at least 6/8 matched block wins, >=3 skill wins, agreement across both repeats and at least 2.5 percentage-point separation from the runner-up. Otherwise keep current value or mark insufficient data.
- Save candidate score comparison and result status to local history. Report explicitly that scores are relative, not confidence probabilities. Independent final validation and controlled human-playtesting remain required before production recommendations.


## Build 01.16 — Focused range visuals
- Arena default is Minimal Dark: near-flat dark gradient plus subtle vignette; no grid, wall segments, or horizon lines. Targets and crosshair render above the background.
- Settings exposes three saved background styles: Minimal (no grid), Standard (faint horizon/floor), Immersive (very low-opacity perspective grid). This is a cosmetic setting and must not change target size/position, sensitivity, input telemetry, or scoring.
- Canvas gradients are cached and invalidated on resize or mode change. Any unknown persisted preset defaults to Minimal.
- Verify visual contrast and frame latency on the user's hardware. Sens movement calibration remains independent from backgrounds.


## Build 01.17 — FOV-safe spawning and bounded target range
- Spawn target centers using viewport-normalized coordinates and inverse camera projection for the current horizontal FOV and aspect ratio. Limit complete target circles at spawn to within approximately 78% horizontal / 70% vertical screen-half extents. Preserve varied target distances and distinct movement/size for Flick, Micro, Tracking and Switching.
- Tracking is animated within the safe sector relative to the view at which it spawned, independent of current player aim rotation. The camera is NOT forcibly clamped and a player can intentionally turn away from stationary world targets.
- New hit targets spawn in the current camera's field of view, with initial Switching targets separated. Resize canvas before spawning a session.
- Display neutral room walls, floor, ceiling, far training bay using camera-projected quads. Environmental shapes are visual only, not physical blockers, and are deliberately low-contrast relative to target colors.
- Auto background selection: Competitive for Sens Finder / calibration, Range for Aim Training; manual Competitive, Range, Immersive options. Previous Minimal maps to Auto, Standard maps to Range, and legacy Immersive remains recognized.
- Add automated Node tests for FOV/spawn calculations over multiple window ratios and FOVs. Validate visually on actual desktop hardware before asserting final comfort or performance.


## Build 01.18 — Runtime target view bounds (follow-up to Build 01.17)
- User screenshots showed a target leaving the central training bay as the player turned the camera: the spawn-time inverse projection stayed valid, but old targets are anchored in world space as yaw/pitch change.
- Limit new target centers to tighter near-center FOV bands, expand the rectangular rear-bay visual geometry, and reduce Tracking lateral movement so targets do not drift into corners under stationary view.
- Each active training frame checks the actual projected target circle against a central region (approximately 54% horizontal and 47% vertical of the viewport half-extent). If outside for 280 ms, reposition to a new location relative to the current camera. Do not clamp camera yaw/pitch, distort sensitivity calculations, or fabricate shots/hits.
- Maintain per-round repositions and out-of-view time. Comparison quality-gates reject runs with more than two reposition events or 1.4 seconds outside. Preserve existing scoring and local history compatibility.
- The redrawn target resets acquisition timing for the new target. Brief offscreen periods are possible for real camera movement; the intent is to avoid stranded targets that require searching outside the visible training area.
- Regression test with deliberate camera rotations, aiming mode transitions and stationary Tracking to ensure visibility and no false Hit/Miss events. Real game-feel validation remains outstanding.


## Build 01.19 — Flick 180° fixed forward hemisphere (supersedes camera-relative spawning from Build 01.17/01.18)
- Fixed world target volume for the full round: angle around original forward direction (+Z) must remain within the front 180° hemisphere (with inset), z in front of the player and before the far wall, and physical x/y bounds inside the room. Validate full target sphere radius against the surfaces.
- Candidate generation may use the camera view for a visible target *only when the resulting world position also passes the room bounds*. Camera movement never shifts the fixed world bounds. If the player looks behind, there is no valid visible front-range location; new targets are parked safely inside the room rather than spawned behind it.
- Offscreen target recovery tries to reposition inside the intersection of screen visibility and fixed world range. It does not count a click/hit, and it does not relocate outside the arena just to keep a target on-screen. Flick HUD indicates returning to the front when looking backwards.
- Tracking's animated target positions are constrained to the same physical world volume. Deep camera-turn cases skip unnecessary per-frame candidate searches.
- Automated tests check containment across wide camera yaw, screen aspect ratios and FOVs; human visual assessment remains needed.


## Build 01.20 — Center/side Flick rhythm (supersedes unconstrained individual Flick spawning)
- Each Flick round starts with a single fixed center target at world position (0, 0, 14), in the front training room. After a successful center hit, show exactly one randomized peripheral target within the original forward-facing room. After a successful peripheral hit, return to the original center target. Repeat until the round ends. Misses do not advance the step.
- Peripheral samples come from a moderate range of horizontal and vertical offsets in the **initial** field of view, respect full spherical collision bounds and room limits, and use the existing seeded random generator so Sens candidate comparisons retain comparable task distributions. Never follow arbitrary player camera yaw or auto-teleport Flick targets into view.
- Store center hits/shots, peripheral hits/shots and completed center→side cycles separately. Capture acquisition time on peripheral hits only. Overall session Hit/Shot totals still count both genuine targets, but Flick sensitivity ranking and per-skill accuracy are based on peripheral shots and time; require sufficient peripheral attempts before making a recommendation.
- Keep current pointer-lock/yaw mapping, existing FOV setup, hit collision logic, target colors, audio and visual feedback. Explain step order in HUD and Ready overlay. No automatic firing or fake hits. Old local history remains readable.
- Regression-test loop transitions, missing, physical bounds, fixed target persistence, per-round telemetry and side-only sensitivity scoring. Validate by playing with real mouse before claiming finished UX.


## Build 01.22 — Clearly visible Flick center and countdown click safety
- The initial Flick target must be a clearly outlined world-fixed center target at (0,0,14), visually distinct from the crosshair. Center remains visible as a non-clickable reference during the side-target phase and returns to active after the side is hit.
- On transitioning from the 5-second READY countdown to active Flick gameplay, ignore firing input during the first 700 ms (no Hit/Shot/Miss) so an accidental mouse-capture/start click cannot instantly advance to a side target. Other drills and calibration remain unchanged.
- Explicit READY guidance and in-game CENTER · HIT / CENTER · NEXT labels clarify which stage is active; role-gated collision means shooting the inactive anchor cannot award a hit.
- Add tests to verify center-first start, input-arming grace interval and subsequent intentional transition. Requires a real-browser usability check on user's machine.


## Build 01.23 — Shared bounds for Aim Training (and sensitivity rounds)
- Direct Aim Training buttons (Flick, Micro, Tracking, Switching) use `startAimTraining(mode)`, with ordinary 60-second practice rounds; Finder continues to use its multi-candidate plan.
- The original spawn routine followed current yaw/pitch for Micro, Tracking and Switching. It now generates targets in the stationary front training bay aligned with yaw=0/pitch=0 at round start, not the user's later mouse rotation. The bay fits within horizontal 0.48 and vertical 0.36 of the initial screen half-view including the target radius, and physically remains inside the world-space training room (front 180° hemisphere with wall/ceiling/floor margin).
- Tracking oscillations and corrective positions must also satisfy both world and projected stage bounds. Switching uses the same envelope while retaining multiple separated targets; Flick retains its persistent center anchor and bounded side targets.
- Changing mouse yaw/pitch remains unrestricted. A player can look away from a world-fixed target, but a newly generated target must never chase the mouse behind the room or outside the original practice bay. Target colors, audio, scoring and FPS control math remain unchanged.
- Automated tests specifically cover Aim Training entry and bounds across multiple resolutions, three FOV values, and 60 seconds of Tracking. Validate the user's real viewport on-device; browser UI deployment and mouse-feel still require manual playtesting.


## Build 01.25 — Aimlabs-inspired drills and persistent-target contract
- The Aim Training page names four foundation exercises: Center Flick (stationary center anchor + peripheral flick), Micro Precision (small target, world-fixed front training lane, change only on successful hit), Smooth Tracking (moving fixed-world target, crosshair contact highlights it green using the same sphere-based collision test as the tracking metric), and Static Switching (three concurrent stationary targets, only the clicked/hit target is replaced). Brief, low-text descriptions guide player choice.
- Aimlabs official task categories and exercises are references for interaction design, not copied assets, exact task packs, UI trade dress, code, graphics or implied affiliation. Retain original VALORANT SENS LAB range visuals.
- Remove old camera-triggered auto-respawn from all Aim Training drills. Rotating away can naturally take targets offscreen but must never randomize an unclicked target or shift the training space toward the crosshair. Continuous Tracking remains moving smoothly without jumps caused by camera turning.
- Entire Node test suite executes on push/PR (tests/*.test.js) rather than just core.test.js; previous tests expecting historical auto-return teleport behavior are revised to match current rules. Verify with physical mouse and normal Chrome/Edge once deployed.


## Build 01.26 — Two-axis Smooth Tracking and a three-target scored Gridshot Warm-up
- Smooth Tracking moves each existing world-fixed target smoothly across horizontal (X) and vertical (Y) axes with independent continuous frequencies and substantial vertical amplitude. The calculated moving sphere remains inside the established original forward stage and physical training room. Green contact feedback and time-on-target scoring use the existing shared contact test. Turning the mouse never teleports target positions.
- Aim Training includes a separate Gridshot Warm-up card with a 60-second session and exactly three simultaneous stationary targets in the fixed front room. Successful hit only replaces the clicked target; misses keep all three targets. This is an independently designed fundamentals drill using the three-target concept; no third-party graphic or code assets.
- Gridshot scoring: 100 points per hit, minus 25 points on each miss, floored at zero. Current combo increments on hits and resets on misses; best combo persists through a run. HUD displays score/combo/hits in real time.
- `snapshotRound`/`finish` save Gridshot score, best combo, hits, shots, active time and partial state into localStorage history. Progress & History displays four warm-up metrics (score, accuracy, best combo, hits/sec), Personal Best from completed runs only, historical scores and short practice recommendations. Warm-up stats never affect the four-skill Sens Finder or sensitivity selection.
- Node tests cover both-axis movement and no camera chasing, exact three-target initial count, only-hit replacement, scoring/miss floor/combo, session persistence and PB exclusion for partial runs. Real device/browser verification remains to be done.


## Build 01.29 — Shared Switching HP hold mechanic for Aim Training and Sens Finder
- Every round with `mode === 'Switching'` (including Quick/Beginner/Advanced, candidate comparisons and standalone Aim Training) uses identical damage-over-time logic. Aim the crosshair at a target, hold left mouse button for a cumulative 0.8s of on-target time to remove its HP. Move the crosshair away or release to stop damage. Target HP persists; the depleted target alone respawns with HP 1. Other two targets retain their positions and HP.
- Inputs and visualization are uniform: same 3 fixed targets, same health bars, same ready prompt and same HUD counters. Pointer-lock loss clears the held state and a restarted candidate round gets fresh targets. FPS mouse rotation values and other drill rules stay unchanged.
- `shots` in new Switching rounds means unique targets *engaged*, and `hits` means fully depleted targets; `switchEngagements`, `switchKills`, `switchHoldTime` and `switchHoldMode` in snapshots permit clear labeling and retrospective compatibility. Do not call this literal click accuracy. Sens comparison uses kills/second adjusted by engagement completion rate, with 3+ completions and at least 2.4s on-target hold time to count as a valid round.
- Compare candidates only within this same HP-hold Switching task and do not treat old one-click Switching scores as directly comparable. Old history displays remain readable. Add integration regression tests for both entry paths, target HP and persistence, and rendering/input isolation from other modes.


## Build 01.30 — Faster HP Switching and adaptive Gridshot geometry
- The sole shared Switching HP hold duration is reduced from 0.8s to **0.25s**. All modes use the same threshold, damage accrues only while the left button is down and the reticle overlaps an HP target, and damage accumulates across multiple holds. Preserve no-reset HP and untouched targets' positions. Switching Sens candidate quality requires at least 3 cleared targets, 3 engagements and 0.75s cumulative on-target time; comparison scoring remains clears/sec adjusted by completion rate.
- Include `switchHoldSeconds: 0.25` on new Switching round snapshots and bump overall result `metricsVersion` to 5. Legacy history lacks this field and is left unchanged; old and new Switching scores should not be treated as directly comparable.
- Gridshot uses a dedicated original `gridshotTarget` generator: exactly three concurrent spheres, 25 eligible positions in a 5×5 fixed world-space array on the front stage, uniform depth=14, same target radius for each, and grid cell identity to prevent duplicate targets. Newly hit orbs alone respawn, other two stay fixed.
- At 1920×1080 / 103° FOV, Gridshot target circle diameter is ~61px (roughly twice the earlier ~31px) and adjacent grid centers are ~91px horizontal and ~78px vertical. Scale sphere size relative to viewport, capped by viewport height on ultrawide, and scale vertical cell spacing to fit all 25 positions without overlap across 60–130° FOV, 16:9, ultrawide and portrait.
- Design research: published Aim Lab Gridshot task uses three same-size targets, replaced one after each hit, spawned from 25 positions arranged in 5×5 grid; see https://pmc.ncbi.nlm.nih.gov/articles/PMC9744923/. The research reports target visual angle around 1.3–1.7° under study conditions; this browser implementation intentionally calibrates for comfortable on-screen pixel size, not an exact reproduction of Aimlabs or a hardware-independent visual-angle guarantee.
- Regression tests must verify that target diameter, each 25-cell position, spacing, constant depth, HP time, target persistence and sensitivity score gates hold. Verify visual appearance and real-mouse handling in the user's browser.


## Build 01.31 — Rapid Switching 100ms trial
- Use a single global Switching HP hold duration of **0.10 seconds**, down from 0.25 seconds in Build 01.30. Applies equally to standalone Aim Training, Sens Finder candidates and two-value comparisons.
- Hold left mouse and aim at the same target to drain HP; partial damage is retained. Releasing mouse or moving off target stops damage. Only a depleted target is replaced, and any untouched targets retain their positions and HP.
- Valid Switching Sens comparison rounds require three completed HP targets, at least three engagements, and at least 0.30 seconds accumulated on-target holding. Round snapshots store `switchHoldSeconds: 0.1` for data provenance. Earlier records remain readable but are not directly comparable on speed.
- This is a trial gameplay tuning setting; validate on a real mouse in the browser for perceived switching speed and 100ms hit timing.


## Build 01.32 — Fifth Aim Training drill: Moving Switching · X
- Add a fifth 60-second exercise accessible only from Aim Training. Three independently moving HP spheres occupy the fixed front stage (not a camera-relative region). Spawn positions have independent depths/heights and random motion phases, while each target follows a smooth sinusoidal horizontal path bounded by the original room/stage.
- **X-only invariant:** on every rendered/aim-tested frame, only target world X may change. Preserve original world Y and Z exactly; retain radius, identity, HP and all target properties. Rotating the player camera never moves the target anchor.
- Reuse the same 100ms cumulative HP hold as the existing stationary Switching drill. Mouse-down enables damage while pointer-locked and playing; cursor overlap with a target's *current moving position* depletes HP. Releasing or moving off target pauses depletion. Fully depleted targets alone are replaced and their HP is reset to one; unhit targets continue their smooth movement with their accumulated HP intact.
- Add a distinct art/card/READY label; show HP and target-count HUD. Save rounds with mode `MovingSwitch`, `movingAxis: 'x'`, `switchHoldSeconds: 0.1`, `switchKills`, `switchEngagements`, `switchHoldTime`, hits/attempts and active time. The Progress report shows the new mode as a separate HP-based exercise rather than an extra required Sens skill.
- Keep Sens Finder Quick/Beginner/Advanced and two-candidate comparison exactly four-skill: Flick/Micro/Tracking/Switching. MovingSwitch is never included in the Finder task list, does not alter candidate comparisons, and existing sessions stay readable.
- Automated tests validate frame-to-frame X-only motion, 3 targets, containment, 100ms moving collisions, target persistence, reporting, and unchanged Finder list; real-mouse browser validation remains necessary.


## Build 01.33 — Aim Coach beta: local motion insights + schematic replay export
- During active pointer-locked rounds, sample yaw/pitch relative to the current target center at up to ~25Hz and derive angular error, target radius, approximate on-target time, horizontal/vertical bias, correction reversals, overshoot and near-target jitter. Do not apply aim assist or change existing scoring. Capture currently moving world positions with `pos(target)` and distinguish Flick active center/side target.
- Keep a strict 90-sample per-target trace buffer; store only one short best example per round and preserve a maximum of six clips per session to avoid excessive localStorage growth. Each clip stores relative timestamps, horizontal/vertical angular deviation, and target angular radius. Discard raw high-frequency mouse events; save numeric summary metrics for all rounds in `rounds[].coach`.
- Analyze completed sessions in `Progress & History`, showing a key heuristic issue with practice advice, angular RMS error in degrees, overshoot count, correction reversal count, and sampled on-target percentage. Sample quality must be labeled preliminary; no unearned confidence claims, automatic sensitivity adjustment or high/low sensitivity diagnosis.
- Support animated clips drawn in an original Canvas view: target fixed at center, player crosshair/trajectory relative to target, angle annotations and timeline. The clip is a reconstructed analytical visualization and **not a recording of the game**. Use optional HTMLCanvasElement.captureStream + MediaRecorder in compatible browsers to save a local video/webm; expose honest unsupported fallback. Keep playback usable without recording support.
- This beta is not genuinely trained machine learning: it is a local interpretable pattern-detection algorithm. It sends no mouse data to third-party services and requires no API token, API bill or cloud processing. A future true model would require consent, dataset, validation, model versioning and calibration.
- Old history records lacking `coach` must remain readable; existing Flick, Micro, Tracking, HP Switching, MovingSwitch and Gridshot input/hit mechanics and Sens Finder matching are unchanged. Add Node regression tests for path sampling, clips/diagnostics, legacy compatibility and reporting. Confirm live mouse input performance and WebM playback/export manually in a real browser.


## Builds 01.34–01.35 — Modern Tactical Lab visual treatment and FPS-view weapon overlays
- Match chosen Concept 01 mockups as a design direction: cinematic purple-blue range, top navigation, premium glass-style cards, clear Sens setup workflow, five Aim Training cards and understated results/Coach visuals. Illustrations are original and not a promise of pixel-identical proprietary game assets.
- Only Aim Training and Warm-up display an original decorative viewmodel: Ghost-inspired sidearm for Flick/Micro/Tracking/Gridshot and Phantom-inspired rifle for Switching/MovingSwitch. The enlarged illustrated forearms and grip are designed to read as a held FPS model; images are not animated 3D meshes. Both are explicitly cosmetic: target collision, camera movement, recoil physics (none), scoring and timing remain exactly as before. A short visual firing animation is allowed and has no game logic effect. The setting `weaponView` toggles the illustration, persisted locally.
- During sessions, `body.arena-running` disables document scrolling. On finish, release the style and hide the viewmodel. Never let decorative elements intercept pointer/keyboard input. Keep the canvas and crosshair above the decoration with explicit layering.
- Range/Immersive visual backgrounds can include perspective floor, open skylight and wall lights; `competitive` stays visually minimal. All polygonal decor is behind targets and never contributes to aiming math.
- Presentation assets use build-version URL cache busting; maintain a `prefers-reduced-motion` fallback and responsive widths. Verify in-device appearance and actual FPS mouse-feel separately; unit CI cannot assert photorealistic fidelity to supplied concept imagery.


## Build 01.36 — Reference-proportioned weapon viewmodels and stage polish
- Aimlabs screenshots supply a compositional reference only: lower-right held arm, receding muzzle, scaled perspective and generous target/reticle space. Replace the previous wide side views with original Ghost-style foreshortened sidearm and Phantom-style two-handed rifle SVGs. There is no proprietary game mesh, borrowed gun skin, or copied Aimlabs asset; the outcome remains a 2D vector approximation of FPS depth, not actual viewmodel 3D geometry.
- Base desktop Ghost footprint `width:min(30vw,56vh,475px);right:-.6vw;bottom:-8vh;transform:rotate(1.5deg)`, Phantom `width:min(37vw,70vh,650px);right:-2vw;bottom:-8vh;transform:rotate(1.5deg)`. Override for narrow/short viewports, preserve pointer-events:none, retain hide-gun setting and short cosmetic-only recoil.
- Reduce distracting arena wall seams directly behind the center target, adjust the matte stage colors, and introduce softly cached violet lighting on non-competitive backgrounds. Do not alter target geometry, hold duration, tracking path, Pointer Lock, Coach samples, scoring or Finder tasks.
- Cache-bust illustration + stylesheet URLs with Build 01.36. Ensure automated tests validate original art, CSS footprint and existing modes, plus a full manual browser evaluation of visual dimensions and mouse feel before making claims of pixel-perfect Aimlabs parity.
