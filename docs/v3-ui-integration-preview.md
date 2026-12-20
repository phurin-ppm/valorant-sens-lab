# V3 UI Integration Preview — isolated from production

**Status:** working UI-shell bridge / experimental preview. **Not a completed V3 release.**

Use `ui-v3-preview.html` at the same GitHub Pages origin as the existing `index.html`. The V3 page does not change the live 01.57 index or engine. The browser-local `vsl-settings` and `vsl-history` keys are shared because they are on the same origin.

Connected to existing tested engine APIs: `go()`, `findSens()`, `selectFinderMode()`, `startGridshot()`, `startAimTraining()`. The legacy game opens in a same-origin embedded frame when supported; it retains its own READY click, Pointer Lock, telemetry, hit feedback and session logic.

**Important limitations:** the 24 individual V3 drills, 7 tactical bot drills, personalized routines, true 3/5/10-minute warm-up and cross-game parity are not implemented just by displaying their UI. The current engine supports only its existing general modes; unsupported buttons state this explicitly. No fake statistics or dummy sessions are written.

Local QA (Chromium) passed ten routes at 4 viewport sizes with no horizontal overflow. Engine calls were exercised with function doubles, not the full live WebGL implementation. The real same-origin browser integration must be verified on GitHub Pages before V3 can replace the original. Keep production default untouched.
