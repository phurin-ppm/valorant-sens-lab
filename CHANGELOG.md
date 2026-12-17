# Changelog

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
