# Changelog

## Build 01.41 — Verified Finder layout, consistent icons, image detail (2026-12-17)

- Replace mismatched Unicode navigation symbols with cohesive 24×24 inline SVG icons (no font dependency), matching active-state glow and clickable focus behavior.
- Correct Dashboard title to two intentional lines across desktop widths and improve hero/card framing, contrast, typography and component spacing.
- Make Find Your Sens a balanced vertically centered two-column tool page, retaining every active control and compact method/metrics explainer. Automatic browser captures verified document scroll height equals viewport at 1366×768, 1920×1080 and 1100×740; mobile uses normal vertical stacking. No hidden test steps.
- Add smoke tests for production visual layers and `spec.md` handoff update. Keep the rendered arena gun overlays disabled.
- Image source sharpness is a separate manual acceptance gate: do not claim photorealistic parity just because an upscaled file is larger.

## Build 01.40 — UI layout/UX readability and continuity handoff (2026-12-17)

- Add `assets/ux-quality.css` and `assets/ux-quality.js` after existing visual layers, isolated from gameplay scoring.
- Give all five playable Aim Training modes distinct preview scenes: Flick center transitions, Micro precision magnifier, Tracking trajectory, HP Switching, Moving Switching X. Real start buttons and engine unchanged; no low-quality gun overlays.
- Fill the formerly empty Find Your Sens viewport with a four-stage illustrated methodology panel explaining tasks, evidence, uncertainty and limitations; strengthen setup/mode cards and CTA.
- Improve Dashboard proportions, typography, card focus/click affordance and responsive behavior; add accessible collapsed navigation instead of horizontal scrolling at narrow widths and high browser zoom.
- Refresh `spec.md` with current-state vs planned-V2 details and explicit next-chat handoff/checklist. **Open:** existing thumbnail-sized WebPs still limit actual photo sharpness; replace with adequate-resolution assets and visually verify the website before claiming parity with the supplied reference.
- Automated tests check integration and gameplay invariants; actual-browser visual review is a separate acceptance requirement.

## Build 01.39 — Whole-card navigation (2026-12-17)

- Remove standalone arrow buttons from the three Dashboard cards and let users open modules by clicking anywhere on each card. Remove irrelevant symbols alongside DPI/eDPI.

## Build 01.38 — Reference-matched cinematic graphics and gun removal (2026-12-17)

- Add bundled original WebP scene artwork to the real homepage: sunset/floating-city training range, silver-haired tactical character Sens card, glowing range Aim Training card, and an illuminated Crosshair Studio desk. Replace visible flat SVG cards and procedural 3D stage.
- Refine the dark purple sidebar, hero background overlay, Sens card, CTA, three feature cards, mobile breakpoints, and live-data Progress & History treatment in a dedicated CSS layer.
- Hide both low-quality procedural and fallback SVG weapon overlays in Aim Training/Warm-up. The gun setting remains stored but does not draw the rejected viewmodels. Continue to leave Finder gun-free.
- Add regression checks for WebP assets, visual CSS wiring and disabled cosmetic overlays. Core aim tests and Sens algorithms remain unchanged.
- Visual browser quality still requires acceptance on a real screen; automated Node checks alone do not prove pixel equivalence to the submitted reference.

## Build 01.37 — Cinematic visual dashboard and original interactive 3D weapon presentation (2026-12-17)

- Recreate the approved premium dashboard composition: fixed left-hand navigation, atmospheric pink/purple range scene, Find Your Sens/Refine Your Aim hero, a sensitivity+DPI/eDPI card, three illustrated feature tiles and a progress strip. The site draws real settings and stored history; if there are no sessions, the graph honestly shows no data.
- Add three self-contained SVG graphics, including a glowing sunset range with floating sci-fi citadel. The new artworks are project originals; no third-party game assets, images or fonts are downloaded.
- Build original Ghost-inspired and Phantom-inspired 3D weapon geometry with hands/forearms. A dependency-free perspective polygon renderer supports pointer orbit in the Crosshair feature card and cosmetic first-person models during Aim Training/Warm-up. Existing SVG weapons remain fallback, and Sens Finder stays unobstructed.
- Scope all logic changes to presentation hooks; leave hit-testing, mouse calibration, coaching, target movement, and sensitivity candidate rules intact. Add presentation regression tests.
- Treat screenshots and browser parity as visual review tasks; automated tests do not validate frame-by-frame appearance or real VALORANT feel.

## Build 01.36 — Compact Aimlabs-style viewmodel composition and complete visual polish (2026-12-17)

- Respond to real gameplay screenshots showing a pistol overlay occupying too much of the screen. Replace both SVG source assets (not just shrink the old art): the new Ghost-inspired pistol is foreshortened with a short tapered suppressor, visible muzzle front, three-quarter slide and attached gloved right hand/forearm; the Phantom-inspired rifle shows two gloved arms, stock, magazine and scaled-down barrel in a two-handed first-person pose.
- Match the **composition principles** of Aimlabs screenshots: weapon and hands sit in the lower-right, the barrel converges toward the forward training range, and the center aim point remains clear. These are original vector illustrations and are not exact copies, official VALORANT models or a full 3D renderer.
- Responsive CSS caps Ghost's displayed width at min(30vw,56vh,475px) and Phantom at min(37vw,70vh,650px), about 40–50% less dominant than the previous wide overlays in representative desktop layouts; dedicated mobile and short-viewport rules keep them off the aim center. Reduce cosmetic recoil movement, without changing input or game movement.
- Improve visible graphics across the arena: soften purple ambient light, slightly brighten the matte walls/floor, remove major seams crossing the central aim point, and preserve the original Modern Tactical Lab landing page / navigation / Aim Coach dashboard treatment.
- Version asset URLs to `?v=01.36` so existing clients do not load cached 01.35 models and CSS. The Settings gun visibility switch, existing training modes and 100ms Switching HP rule are unchanged.
- Update visual presentation regression tests, original SVG checks, and expected viewport footprint. Automated checks are not a substitute for final manual browser and pointer-lock validation.


## Build 01.35 — Reference-one visual polishing and held-weapon improvement (2026-12-17)

- Improve the existing premium violet/blue Concept 01 skin toward the chosen mockups: card depth, focus/hover, darker glass navigation, better page contrast, more consistent results/AI panel appearance and a cleaner playfield overlay.
- Refine both original first-person SVGs with increased perspective tilt, enhanced grip/finger stitching, wrist and forearm detail, light-reflecting gun parts and larger framing so the firearm feels held rather than pinned to the bottom-right. Ghost-style remains for Aim Training Flick/Micro/Tracking and Warm-up; Phantom-style for Switching/MovingSwitch. Both remain cosmetic original illustrations rather than actual 3D weapon rigs or copied VALORANT assets.
- Add small cosmetic kick during a shot, disabled when the viewmodel is hidden or the browser lacks the animation API. Add Settings → Training & Audio option to show/hide the weapon; it never blocks mouse/pointer events. Finder tests do not show a weapon.
- Improve the fixed 3D arena background with a skylight, floor perspective grid, back-wall divisions and subtle violet trims on non-competitive backgrounds only. Do not change target spawn positions, hit regions, FOV geometry, pointer conversion, 0.10s Switching hold or Sens scoring.
- Lock page scroll while training so a browser scrollbar does not show over the full-window playfield; restore on exit. Polish HUD typography, dark overlays, and small-screen scaling; respect prefers-reduced-motion.
- Version presentation asset URLs to avoid stale browser caches (`?v=01.35`), extend regression coverage of the arena scroll state, viewmodel position/size, cosmetic toggle and loaded artwork. Node tests passing is not equal to subjective visual or real-mouse acceptance testing.

## Build 01.34 — Concept 01 premium UI and original viewmodels (2026-12-17)

- Introduce a top navigation/header, original cinematic SVG training range hero, violet/blue premium design tokens and four prominent dashboard cards.
- Rework Find Sens calibration, Aim Training five-card grid, Warm-up, Settings, and Progress presentation while preserving the existing workflows and metrics.
- Add original Ghost-inspired pistol and Phantom-inspired rifle SVGs visible in the applicable Aim Training rounds. Add responsive presentation stylesheet `assets/premium-ui.css`.


## Build 01.33 — AI Aim Coach beta and short replay videos (2026-12-17)

- Add an **on-device, explainable Aim Coach prototype** that samples angular mouse movement versus each real world-fixed or moving target during gameplay. Existing mouse input, scoring, calibration, reaction timing and Sens Finder task sequence remain unchanged; gameplay receives no aim assistance.
- Stream bounded 40ms samples during a round and aggregate angular RMS error, on-target ratio, horizontally signed overshoots, near-target directional corrections, near-target jitter, and accumulated mouse angular travel. The report gives preliminary practice feedback without claiming that any individual behavior diagnoses a specific optimal Sens value.
- Capture one compact schematic cursor-to-target trace per round (at most 90 samples), choose at most six stored clips per session, and preserve only summarized metrics + selected clips in local browser History. No full raw mouse stream, screen recording, video file or biometric data is transmitted to a server.
- Progress & History includes a new **AI Aim Coach · Beta** panel explaining the current key issue, suggested correction, sample quality, and key metrics. Users can open a short animated replay of their own angular path; previous History items with a saved trace have a Replay button.
- The replay displays a fixed target and relative angular crosshair path with labels, not actual rendered gameplay footage. On browsers supporting Canvas `captureStream()` and `MediaRecorder`, users may export the generated schematic replay as a local WebM video. Unsupported browsers retain animated replay without export.
- Rules are an experimental on-device statistical pattern detector, **not a trained AI model**, externally hosted LLM, calibrated neuroscience instrument, verified mouse-tracking dataset, or automatic diagnosis of high/low Sens. No extra dependencies or user accounts. Explicitly note that precision and replay behavior need validation on a real mouse/browser.
- Add dedicated tests for sampled angle paths, overshoot analysis, local serialization, bounded traces, graceful handling of old History, distinct existing task modes, replay rendering and WebM export capability checks.


## Build 01.32 — Moving Switching · X as fifth Aim Training drill (2026-12-17)

- Add **Moving Switching · X** as the fifth selectable card in Aim Training, with a distinct horizontally moving three-target illustration and a normal 60-second round. The separate Gridshot Warm-up card is unchanged.
- Spawn three HP targets in the original bounded front training stage. All three move smoothly and independently left/right, with their individual Y and Z coordinates held exactly constant; position changes are computed from the original world-fixed anchor, not the current camera direction. Targets cannot move outside the fixed arena.
- Reuse Switching's established 0.10-second continuous left-mouse hold and green HP bars; hit collision checks the *moving* position. HP stops draining when the reticle moves away or the mouse is released, and partial HP damage persists. Only a fully depleted target respawns at full HP; untouched targets are not replaced.
- Save Moving Switching sessions to Progress & History with cleared targets, engaged targets, hold time, exact HP duration, and `movingAxis: 'x'`. Display a dedicated skill result and specific practice feedback, not a misleading click-accuracy metric.
- Keep the new drill out of Quick/Beginner/Advanced Sens Finder and the two-sensitivity comparison, preserving the existing four-skill sensitivity scoring and other task behaviors.
- Add regression tests for fifth-mode navigation, fixed-Y/Z movement, front-range containment across screen ratios and FOVs, moving collision, HP damage/respawn, and new session history. The Node test suite passes; a real-browser mouse-feel check remains needed.


## Build 01.31 — 100ms Switching HP hold (2026-12-17)

- Reduce Switching hold-to-clear time from **250ms to 100ms (0.10s)** in Aim Training, Quick/Beginner/Advanced Sens Finder and Compare 2 Sens, keeping all paths identical.
- HP continues to drain only while left mouse is held and aim overlaps a target. Releasing or looking away pauses damage, while untouched targets and their remaining HP persist.
- Adjust Sens Finder Switching round quality threshold to at least three completed HP targets and 0.30 seconds total on-target hold, consistent with the new target HP requirement.
- Save `switchHoldSeconds: 0.1` on new round snapshots; preserve old records and distinguish them by their stored hold threshold. Target geometry, Gridshot Warm-up and other training modes are unchanged.
- Update regression tests for partial holds, 100ms depletion, consistent behavior and sensitivity-scoring threshold.


## Build 01.30 — Rapid 250ms Switching and larger, compact Gridshot (2026-12-17)

- Reduce **Hold Switching HP time from 0.8 seconds to 0.25 seconds (250ms)** in *all* Switching rounds: Aim Training, Quick/Beginner/Advanced Finder, and Compare 2 Sens. Holding for less than the threshold only partially drains HP; release or move off-target to pause damage without resetting remaining health. Keep untouched targets fixed.
- Update Switching sensitivity quality gates to reflect the new threshold: at least 3 completed HP targets and 0.75 seconds total on-target hold, with completion-rate-adjusted clears/second. New result snapshots record `switchHoldSeconds: 0.25` and `metricsVersion: 5` so history can distinguish versions; earlier history stays readable.
- Rework Gridshot using an original **5 × 5 array of 25 possible target positions** at one fixed depth, with three simultaneous equal-size targets and no overlaps; respawn only the successfully hit target. This follows the *exercise structure* described in published research on Aim Lab Gridshot, not copied assets.
- Increase Gridshot target diameter to about **61 pixels on a 1920 px wide viewport** (at 103° FOV), roughly twice the old orbs, and keep a compact cluster with about **91 px horizontal / 78 px vertical neighboring center spacing** at 1920 × 1080. Scale the geometry for ultrawide, portrait and changed FOV, adjusting vertical layout and size to keep all 25 grid cells inside the existing range and avoid overlap.
- Reference: Donovan et al., *Assessment of human expertise and movement kinematics in first-person shooter games* (2022), https://pmc.ncbi.nlm.nih.gov/articles/PMC9744923/ ; Gridshot shown with three same-size targets randomized across 25 positions. Exact Aimlabs pixels are not standardized across hardware, so these are responsive implementation dimensions, not a claim of pixel-perfect cloning.
- Add regression tests for 250ms HP behavior, hold threshold metadata, 25 reachable Gridshot positions and non-overlap on different FOV/resolution pairs, and non-target replacement. Existing warm-up scoring and History remain unchanged.


## Build 01.29 — Unified HP Hold Switching across all entry points (2026-12-17)

- Apply the exact same Switching behavior to Aim Training, Quick/Beginner/Advanced Sens Finder, and Compare 2 Sens: hold the left mouse button over a target for roughly 0.8 s to drain HP. Initial and replacement targets have full HP, while untouched targets preserve their positions and remaining HP.
- Pointer lock loss, releasing mouse and restarting a round clear the holding state; click-based Flick, Micro and Gridshot and contact-based Tracking are unchanged.
- Display the same green HP bars, READY instructions and Target Down/Engaged counters in every Switching session. Records for all Switching rounds include completed-target count, number engaged, and actual on-target hold time.
- Use completed targets per second with a target-completion quality penalty for Switching Sens comparisons, rather than falsely interpreting held mouse events as click accuracy. Require enough completed HP targets before scoring.
- Progress & History now distinguishes HP completion rate and target engagements from click accuracy. New sessions use this display; old click-based records remain available.
- Regression tests verify the 0.8-second threshold, consistent behavior in both training and test rounds, same-HP respawns, untouched targets, and Switching Sens score. Actual mouse feel remains to be checked on-device.


## Build 01.27 — Dedicated Warm-up navigation menu (2026-12-17)

- Add a visible **Warm-up** item in the main navigation, between Aim Training and Valorant Training. Users can launch the 3-target Gridshot directly instead of hunting for the card inside Aim Training.
- The new dedicated Warm-up page displays the 60-second rules, Start button and current personal best. The original Warm-up card inside Aim Training remains available, both reusing the same safe shared UI renderer.
- Scores still save to Progress & History; existing saved warm-up history is preserved. No changes to mouse sensitivity, target physics or scoring.
- Add test assertions for the Warm-up menu and route.


## Build 01.26 — Two-axis Tracking and scored 3-target Gridshot Warm-up (2026-12-17)

- Improve Smooth Tracking so its target moves noticeably both horizontally and vertically through a smooth two-frequency motion path. Preserve green crosshair-contact feedback, smooth frame animation and fixed world/arena bounds, with no camera-following teleport.
- Add **Gridshot Warm-up** to Aim Training: a standalone 60-second drill with exactly three concurrent stationary targets. Only a target that was genuinely shot is replaced; unhit targets stay in their original positions.
- Add live HUD points and combo. Original training score rules: +100 points for each confirmed hit, -25 for a miss (floor zero), combo resets on misses and best combo is retained. Scores are separate from Sens Finder and do not change its comparison algorithm.
- Save Gridshot score, best combo, shots, hits, active seconds and per-round details to local Progress & History; display score, accuracy, hits per second, personal best of completed runs, previous warm-up scores and basic practice tips. Interrupted/partial sessions retain their score but do not become personal bests.
- Add a distinctive Gridshot warm-up card and an original lightweight three-target SVG illustration, not copied from Aimlabs.
- Add Node regression tests for target count, target identity after hits, score and combo rules, persistence, personal best filtering, X/Y Tracking range and camera-independent positions. No new build or runtime dependencies.
- Physical mouse-feel and browser visuals still require on-device validation.


## Build 01.25 — Aimlabs-inspired foundational drills and stable targets (2026-12-17)

- Adopt training design patterns from Aimlabs' general Flicking, Precision/Micro, Tracking, and Switching categories while retaining original graphics, names, code and VALORANT SENS LAB branding. No Aimlabs proprietary game assets are copied and the project is not affiliated.
- Update Aim Training cards with distinct, concise drills: Center Flick (return to fixed center between targets), Micro Precision (small targets inside the permanent forward arena), Smooth Tracking (moving target switches to green when precisely under crosshair), and Static Switching (three simultaneous targets; only the successfully shot target is replaced).
- Fix Micro/Switching camera-following behavior by eliminating offscreen target relocation. Extend the same world-fixed discipline to Tracking: moving target continues from its existing world anchor, without surprise teleporting when the player turns away. Shots, hits, mouse yaw and calibration remain unchanged.
- Make green Tracking contact feedback use exactly the same angular sphere-overlap logic as the on-target tracking metric, without needing sound.
- Expand CI to run ALL Node test files (`node --test tests/*.test.js`), including dedicated Aim Training geometry, persistent targets, Switching hit identity, Tracking visual contact, Flick behavior and Sens analysis. Update obsolete FOV recovery tests to reflect the new fixed-world training contract. Full suite passed in GitHub Actions.
- Real mouse input feel and rendered browser visuals on the user's PC remain to be validated.


## Build 01.23 — Consistent front-lane boundaries in Aim Training (2026-12-17)

- Explicitly wire Aim Training's four cards through `startAimTraining(mode)` so the standalone 60-second drills follow a clear, testable entry point rather than relying on sensitivity-finder round setup.
- Fix Micro, Tracking and Switching targets being spawned relative to the mouse's current yaw/pitch (which could place their targets beyond the visible practice-room bay when the player turned). All modes now sample a fixed forward lane aligned with the start of the round (+Z).
- Add `inFrontStage()` enforcing both physical room-wall containment and a conservative camera-independent stage (within approximately 48% of horizontal/36% of vertical initial half-view, including target radius). Preserve varied depth and target separation for Switching.
- Keep Tracking's entire moving trajectory within the same stage and original camera frame, instead of allowing movements behind or outside the training environment.
- Keep Flick's center → side → center interaction, its shot-arming grace period, color/audio effects, sensitivity mapping and hit collision logic unchanged.
- Add regression tests for actual Aim Training buttons, all four modes, extreme 180-degree camera turns, desktop/mobile aspect ratios, FOV 60/103/120 and full 60-second Tracking motion. GitHub Actions checks pass; real-mouse browser visuals still need confirmation.


## Build 01.22 — Flick center target visible before the first deliberate shot (2026-12-17)

- Follow-up to user screenshot showing HITS 1/1 with the side target on display: a mouse click immediately after entering the active round can hit the automatically centered initial anchor before the player perceives the required center-first step.
- Preserve the center target visually through the entire Flick cycle (added in Build 01.21), with a distinct cyan outline and CENTER · HIT / CENTER · NEXT indicator; while the side target is active, the center remains visible but cannot be scored again.
- Add a short 700 ms protection interval after the READY countdown for Flick shots only, so the initial mouse-capture/starting click cannot instantly skip the first center target. The timer does not modify mouse motion, yaw/pitch, target positions, or other training modes.
- Flick starts with only the center target as the active hittable target; a separate intentional hit then reveals the side target. Misses retain the current step and side accuracy remains separate from center-anchor accuracy.
- Add regression tests ensuring an immediate click does not hit center, that the next deliberate click advances exactly one step, and that the countdown arms this guard. Browser playtesting is still pending.


## Build 01.20 — Center → side Flick loop (2026-12-17)

- Flick drills now start with one fixed center target. Hitting it reveals a single peripheral target; hitting that returns the center. Repeat center → side → center throughout the active round.
- Missing a shot keeps the current target and phase. The center always stays at (0, 0, 14) in the original forward-facing room; side targets are drawn at bounded random left/right/up/down positions within the same room and initial FOV, not spawned relative to current camera yaw.
- Flick targets no longer teleport due to the generic offscreen recovery logic. Turn back toward the target to finish the cycle. Other modes keep their existing target behavior.
- HUD, practice-card description and pre-round guidance explain the new two-step rhythm. Existing target color, Hit/Miss audio and hit effects remain enabled.
- Record center shots/hits, peripheral shots/hits, complete cycles and side-only acquisition times separately. The Sens Finder's Flick comparison uses only peripheral precision and throughput, preventing the easier center shot from inflating rankings. Progress & History displays the new Flick details; older saved history remains readable.
- Added dedicated Node tests for first target, stage transitions, misses, fixed room bounds, lack of camera-following teleport, side-only scoring and round snapshots. Automated tests passed. Real-mouse usability has not yet been verified.


## Build 01.19 — Fixed 180° forward range for Flick (2026-12-17)

- Stop letting mouse rotation carry new Flick target spawns outside the fixed physical training room. The previous logic sampled relative to the current camera and could place targets beyond side/rear scenery despite spawn-time screen checks.
- Enforce a world-space target boundary: front-facing 180° hemisphere of the round's original forward direction, with an inset safety margin, plus x/y/z room bounds (including target radius) so no target can appear behind the back wall or outside the side walls, floor or ceiling.
- Keep onscreen spawns close to the central stage whenever a valid position exists. When looking away from the front hemisphere, park any new target safely inside the range rather than following the camera outside; show a directional HUD hint in Flick.
- Offscreen recovery now requests only a spawn that is both in the fixed physical range and currently visible; if none exists, retain the existing world target and prompt the user to face the range. Do not generate synthetic shots or hits.
- Clamp Tracking motion to the same room and skip expensive recovery searches when the camera is facing away from the permitted forward hemisphere.
- Preserve yaw/pitch input scaling, actual collision/hit scoring, target distance variation and previous user settings/history.
- Added regression tests for many yaw angles (including ±180°), FOVs and aspect ratios, rear-facing attempts, and Tracking room containment. Physical mouse and actual-browser visual confirmation remains pending.


## Build 01.18 — Fix targets slipping outside visible FOV (2026-12-17)

- Address an on-device report where targets stay in the old 3D world position after the user rotates the mouse. Previous FOV guarantees applied only at spawn and did not cover camera movement.
- Narrow initial target locations to the central aiming lane and slightly reduce Tracking oscillation. Expand the visible back-wall target bay so targets appear in the main training region more consistently.
- Introduce camera-relative visibility checks every active frame. A target that remains outside the central view limits for at least 280 ms re-spawns inside the current camera view. Camera movement, yaw and Sens mapping are never clamped.
- Auto-recovery does not award hits, add missed shots, or alter target collision radius. Track repositions/offscreen time per round for telemetry. Excessive offscreen data invalidates a provisional Sens recommendation.
- Regression-test camera turns, target re-entry, Tracking stability, hit/miss count preservation, and the new comparison quality checks. All existing tests and new tests passed in CI on the implementation commit.
- This is a usability fix, not a guarantee that an intentionally abandoned stationary world target cannot leave the FOV briefly. Manual test with real mouse/browser remains necessary.


## Build 01.17 — FOV-safe targets and a bounded 3D training lane (2026-12-17)

- Replace world-angle target spawning with inverse-camera projection into the current viewport. Target circles (including their visible radius) initially spawn inside roughly 78% of horizontal and 70% of vertical screen half-extent, accounting for actual configured horizontal FOV, canvas aspect ratio, distance and target size.
- Tracking target movement remains in the same safe angular sector relative to its original spawn view. Normal camera movement is still free; turning away can naturally take a world-fixed target offscreen.
- Recenter newly spawned targets around the current camera direction; space out initial Target Switching targets so they do not overlap. Ensure canvas resize occurs before initial spawn projection.
- Replace the unbounded flat background with a neutral, low-contrast 3D training enclosure: far wall, side walls, ceiling and floor. Keep targets red/purple/yellow/cyan legible without bright red background clutter.
- Settings background presets: Auto, Competitive, Range, Immersive. Auto uses Competitive for Sens Finder/Calibration and Range for ordinary Aim Training; older Minimal/Standard values remain supported via fallback mapping.
- No changes to yaw, sensitivity scaling, shooting collision checks or how hits are counted. Room geometry is decorative; it does not block aim shots.
- Added regression coverage for multiple viewports, FOV values, tracking movement, target separation, and background auto-mapping. On-device gameplay and visual evaluation still needed.


## Build 01.16 — Focused training background (2026-12-17)

- Make Minimal Dark the default arena background: soft dark gradient, subtle vignette and **no perspective grid lines**. Targets and crosshair draw above the backdrop without altering scoring.
- Add Settings → Training Background: Minimal (no grid), Standard (faint floor/horizon), Immersive (dim perspective grid). Save preference in local storage; unknown old values fall back to Minimal.
- Cache canvas gradients to avoid rebuilding every frame, and reset the cache when resizing or changing background.
- Keep Dashboard artwork, target color presets, calibration, sensitivity mapping and training logic unchanged.
- Add automated checks ensuring the Minimal background calls no grid renderer, plus settings and safe fallback checks.
- Visual output still needs on-device inspection; contrast preference is subjective.


## Build 01.15 — Input quality and conservative Sens analysis (2026-12-17)

- When pointer lock is lost or the tab is hidden during an active round, discard that incomplete round's counters and require a new Ready/countdown, preserving the session's wall-clock cap.
- Track severe frame stalls per round and exclude those trials from recommendations; mark incomplete and insufficient sample groups rather than silently scoring them.
- Reject 360-degree Calibration results with substantial opposite-direction mouse travel; present raw-input mode as requested rather than guaranteed.
- Use matched mode-and-repeat blocks for candidate scores. Shooting score uses hit rate, hit throughput, and active time; Tracking uses time on target and angular RMS. Normalize candidate scores within the same task and repetition, not across different tasks.
- Quick Test and Compare 2 Sens remain exploratory only. For Beginner/Advanced, a provisional candidate requires two repeats, all four skills, valid trial samples, consistent advantage over the current setting in multiple skills/repeats, and separation from the runner-up; otherwise preserve existing sensitivity.
- Persist the measured candidate comparison and explanatory warnings in Progress & History. Never label normalized scores as confidence percentages.
- Add dependency-free Node regression tests at `tests/core.test.js` (run `node --test tests/core.test.js`). Analyzer functions checked with synthetic complete, quick, partial, frame-stall, equal-score, and insufficient cases. Full on-device browser parity and real-player statistical validation remain outstanding.


## Build 01.14 — New tactical practice range hero (2026-12-17)

- Replace the repeated large dashboard mouse artwork with an original futuristic tactical FPS practice-range scene inspired by VALORANT's angular architecture and red/black palette (not Riot game assets).
- Illustrate a perspective training range with target bots, angular cover, red target outlines, architectural depth and subtle targeting HUD elements.
- Keep the smaller dashboard module art distinct (mouse for sensitivity, sphere targets for aim training, reticle for crosshair).
- Render artwork as lightweight inline SVG without external image downloads. No changes to gameplay logic or existing saved data.
- JS syntax checked; browser visual inspection on the user's device remains pending.


## Build 01.13 — Progress analysis and coaching (2026-12-17)

- Replaced the single-line Progress & History view with a full session overview: accuracy, attempts per second, active duration, and completion status.
- Added an actionable next-step panel and separate Flick, Micro, Tracking, and Switching skill panels with evidence-based (heuristic) practice suggestions.
- New training sessions save per-round hits/shots, active seconds, tracking time on target and RMS accumulators, average hit-acquisition delay, and longest miss streak. These snapshots are saved locally and kept in the expandable history view.
- Preserves older aggregate-only session records; makes missing data and partial-session uncertainty explicit instead of inventing metrics.
- Makes clear that acquisition delay is not independently measured reaction time, and thresholds are provisional coaching rules, not validated diagnostic cutoffs.
- Fixed partial multi-round saves to include available skill/mode detail and accurate active-time totals.
- Unit-tested representative legacy partial session (68/70 in 48s), newly completed Flick, completed Tracking, and empty history; full real-browser test not yet completed.


## Build 01.12 — Hit feedback and color presets (2026-12-17)

- Add a brief (<200ms) ring-and-spark effect at confirmed hit location; visual feedback remains available when sounds are disabled.
- Play different short synthesized tones for hit versus missed shots; no external audio downloads.
- Separate sound enable switch, sound volume, and visual hit-effect switch; persist settings in local storage.
- Replace the free-form target color input with four one-click presets: Red, Purple, Yellow, Cyan.
- Preserve hit/miss scoring semantics; Tracking and Calibration remain click-free/non-scoring as before.
- Verified JS syntax and isolated tests for hit, miss, mute, drawing, and target color selection. Full user-device browser test remains pending.


## Build 01.11 — Visual UI

- Added original inline SVG illustrations to dashboard hero, navigation cards, sensitivity tests and aim drills.
- No external image requests or changes to training logic.
- Browser visual validation pending.


## Build 01.10 — Calibration click flow and clearer dashboard (2026-12-17)

- Fixed 360° Calibration mode so left-click works: first click marks the start of measurement, second click saves the measured yaw; Enter/Space can also mark clicks while locked.
- Added in-page calibration result, guided instructions, optional application of calculated calibration multiplier, and safeguards for very short measurements.
- Simplified Dashboard to three clear actions and a compact current-sensitivity summary.
- Renamed the confusing user-facing “Sens Duel” label to “Compare 2 Sens”; underlying comparison behavior is unchanged.
- Verified HTML JavaScript syntax and tested the calibration workflow and real pointer lock in headless Chromium. Physical mouse/VALORANT parity still needs an on-device test.

**Calibration caution:** Only apply the proposed multiplier after moving the mouse physically the same distance as a 360° turn inside VALORANT. No automatic cross-application calibration or accuracy guarantee.

# Changelog

## Build 01.9 — initial GitHub baseline (2026-12-17)

- Uploaded the existing Build 01.9 HTML implementation and project specification as the repository baseline.
- Unified Flick, Micro Adjustment, Tracking, and Target Switching across all sensitivity finder modes.
- Finder test modes differ primarily in round count, run duration, and number of sensitivity candidates.
- Earlier prototypes 01.2–01.8 were distributed separately; they are not yet imported into this repository's Git history.

### Known limitations

- Mouse sensitivity parity with VALORANT has not been verified in browser on the user's device.
- Sensitivity recommendations are preliminary; adaptive refinement, independent final validation, and statistically grounded confidence remain unfinished.
- No full end-to-end browser tests have yet been run.

Future changes should be recorded as Git commits and summarized here.
