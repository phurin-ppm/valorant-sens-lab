# Changelog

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
