# VALORANT // SENS LAB V2

**Find Your Sens. Refine Your Aim.**

An experimental browser-based VALORANT sensitivity finder and aim training prototype, not affiliated with Riot Games.

## Latest visual refresh

- **Build 01.41 — evidence-led visual and Finder layout correction:** cohesive crisp inline SVG navigation icons, a two-line Dashboard hero title and corrected art framing, stronger three-card type and contrast, a centered two-column Finder setup that fits a 1366×768 or 1920×1080 browser viewport without document scrolling (verified in Chromium), and preserved responsive/mobile layout. No simulated scores, game logic changes or low-poly weapons. See `spec.md` for QA acceptance criteria and limitations.
- **Build 01.40 (UX readability / visual differentiation):** larger, responsive Dashboard typography/cards; five original and distinct Aim Training SVG previews; an informative visual four-stage Sens Finder guide beneath the active test controls; a collapsed, accessible menu at narrow viewports and high browser zoom. This is a UI enhancement, **not a claim that compressed raster imagery has achieved reference fidelity**. See `spec.md` for the current implementation and remaining image-quality gate.
- **Build 01.39 (navigation cleanup):** full-card clickable Dashboard features, no little arrow buttons, no decorative icons alongside DPI/eDPI.
- **Build 01.38 (visual quality correction):** replace the earlier flat illustration surfaces with four original bundled cinematic WebP graphics for the shooting-range hero, sensitivity card, aim-training card, and crosshair station. The website now uses the actual graphics rather than a standalone image mockup. Tighten reference-inspired dark-purple layout, lighting, type hierarchy, spacing and glow. No invented performance metrics are shown.
- **Weapon visuals paused:** low-quality placeholder 3D and SVG held-weapon overlays are hidden in training until a convincingly detailed, tested asset is available. Aim input, hits and Sens analysis are unchanged.
- **Build 01.37 (reference-inspired dashboard):** desktop left sidebar, pink/violet sunset training-range hero, live sensitivity/eDPI panel, three premium feature cards (Find Sens, Aim Training, Crosshair Studio) and real-data Progress & History chart. The hero and two illustrated cards are locally hosted original SVG graphics; no screenshot overlay is used.
- **Interactive 3D weapons:** original Ghost-style suppressed pistol and Phantom-style rifle are constructed from XYZ polygon geometry and perspective-rendered on a canvas. Drag to orbit the dashboard showcase and switch weapons; a lightweight decorative held-weapon view appears in supported Aim Training/Warm-up modes, with existing SVGs retained as fallback. 3D viewmodels are illustrative, not Riot weapon assets or validated game visual parity. Sens Finder remains gun-free.
- **Data integrity:** homepage values come from this browser's settings and completed local history; unavailable metrics are shown as missing, not made-up scores. Training logic, scoring, and Pointer Lock behavior are unchanged.
- **Build 01.36 (Aimlabs-informed viewmodel sizing):** compact, original Ghost-style 3/4-perspective pistol and Phantom-style two-handed rifle replaced the oversized wide side-view art. Viewmodels remain in the bottom-right with the muzzle visually farther away than the grip, and are only cosmetic. Responsive sizing uses both viewport width and height, keeping the center and most targets unobstructed.
- **Arena finish:** soften panel lines behind the center reticle, brighten slate-blue room surfaces, and introduce cached soft violet ambient illumination. Gameplay shapes and Sens calculations are unchanged. Matching the reference is about framing/feel; no Aimlabs game models or textures were copied.

- **Concept 01 / Modern Tactical Lab:** cinematic violet/blue training-range home page, refined premium navigation, 4 primary home cards, clearer Sens setup panels, five Aim Training cards, results and Settings. The theme uses the project's original illustrations (not exported third-party game art).
- **First-person Aim Training viewmodels:** original Ghost-inspired silenced sidearm for Flick/Micro/Tracking and Gridshot Warm-up; Phantom-inspired rifle for Switching and Moving Switching X. The two SVGs have more obvious grip, tactical sleeve, foreshortened barrel, lighting and short *cosmetic-only* firing movement. No game weapon damage, recoil, bullets or scoring changes are modeled.
- **Visual immersion:** the range has an open skylight, perspective floor panels and understated violet wall lighting. While the arena is running, page scrolling is disabled and the HUD/READY overlay is easier to read. Settings → Training & Audio includes an option to hide the gun for an unobstructed crosshair. The Sens Finder remains gun-free.
- The live page and visual/mouse feel still require review on an actual device; code checks cannot prove pixel-identical mockup appearance.

## Run locally

Open `index.html` in a modern desktop browser (Chrome or Edge recommended). The game uses Pointer Lock; click to activate the training arena. Settings are stored locally in your browser.

## Build status — 01.41

- Finder modes: Quick, Beginner, Advanced, Sens Duel.
- All finder modes cover Flick, Micro Adjustment, Tracking, and Target Switching.
- Between rounds, choose Ready/Next Round and complete a 5-second countdown.
- Crosshair Studio and mouse sensitivity settings are separate.
- Sensitivity Check for comparing two different values.\n- Click-based 360° mouse calibration with preview of the proposed multiplier.\n- Simpler dashboard and a clearer "Compare 2 Sens" label.
- Visual hit flashes and distinct hit/miss sounds, with independent toggles.
- Four preset target colors instead of an unrestricted picker.
- Detailed Progress & History with skill-level performance, suggested practice drills, and expandable per-round records (new sessions).
- An original tactical practice range illustration on the Dashboard instead of repeating the sensitivity mouse card.
- Quality-gated candidate comparisons, matched by skill/repetition, with provisional results and explicit inconclusive outcomes.
- Automatic restart of interrupted rounds and rejection of unstable frame samples for sensitivity selection.
- **Moving Switching · X:** an Aim Training-only fifth drill with three moving HP targets. Each target continuously oscillates along the original arena X-axis while its height (Y) and depth (Z) remain fixed. Hold the mouse on the actual moving target for 0.10 s to drain HP, then only that target respawns. Practice results are saved separately in Progress & History and do not alter Sens Finder's four-skill plan.
- **AI Aim Coach beta (on-device pattern detector):** captures short angular aim-to-target samples during drills / Sens Finder. Reports angular RMS error, on-target proportion, detectable Flick overshoots, small-direction reversals and practice suggestions. Saves up to six short schematic replay traces per session in local History. Replay opens from Progress & History; Chrome/Edge can optionally export the 2D analysis replay as WebM with Canvas Capture + MediaRecorder. These are transparent rules, NOT a pretrained AI/ML model, not webcam/gameplay capture, and not validated sensitivity prescriptions; no data or API key leaves the browser. Older sessions without trace data still work.
- **Shared Switching rule:** Aim Training, Quick/Beginner/Advanced Sens Finder, and Compare 2 Sens all use the same 0.10-second left-mouse hold to deplete each target's HP. Only depleted targets respawn; untouched targets and their HP persist. Results track completed targets versus engagements rather than treating holds as individual clicks.
- **Aim Training (five drills, original implementations):** Center Flick / Micro Precision / Smooth Tracking / Static Switching / **Moving Switching · X**, plus a separate **3-target Gridshot Warm-up**. Micro stays inside the fixed arena; Tracking follows a smooth two-axis X/Y path and highlights contact in green; Switching and Gridshot replace only successfully shot targets. No target teleports just because the mouse turns.
- **Warm-up menu:** a dedicated navigation item opens the Gridshot card with Start, rules and Personal Best; also available from Aim Training.
- **Gridshot 5 × 5 Grid:** exactly three same-size targets drawn from 25 compact positions at constant distance, with a larger ~61px target diameter at 1920px viewport width / 103° FOV and non-overlapping adaptive spacing. Based on published Aimlabs Gridshot training principles, with original 3D rendering.
- **Warm-up scoring:** +100 per hit, -25 per miss (minimum 0). Score, best combo, accuracy, and history are stored locally in Progress; completed sessions set personal bests. Warm-up scores are not sensitivity recommendations.\n- **Flick center → side → center loop:** after READY countdown, the clearly outlined center target is visible first. A brief 700 ms click-safety window prevents accidental first hits when entering the round. Hit center intentionally, then the randomly placed peripheral target, then return to center. The center remains visible as a non-clickable reference during the peripheral step. The side target stays inside the fixed room and never teleports with camera movement. Side shots are analyzed separately from easy center shots. Settings → Training Background → Auto chooses Competitive for Sens Finder and Range for Aim Training.

**Limitations:** True in-game VALORANT mouse-feel equivalence and recommendation accuracy are not validated. Adaptive fine search and independent final validation are still planned. Browser testing on the user's PC is outstanding.

## Regression checks

From the repository root with Node.js installed:

```bash
node --test tests/*.test.js
```

These tests check code parsing and Sens-selection rules using synthetic data; they do not verify real browser input latency, Valorant mouse parity, or statistically valid human testing.

## Publish the site

In this repository open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save. The project URL will be `https://phurin-ppm.github.io/valorant-sens-lab/` after GitHub Pages deployment completes.

## Versioning

The `main` branch holds the current version. Git history preserves prior versions; use commits or release tags to restore an earlier build. See `CHANGELOG.md` for milestone notes. Future updates should be committed or proposed by pull requests, not distributed as a new download each time.
