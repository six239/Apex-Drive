# Apex Drive — Agent and Engineering Rules

## Project identity
- Apex Drive is an original mobile-first racing game.
- The intended native game target is Unity 6 LTS, C#, URP and Android.
- `browser-game/` is a separate Three.js investor-demo prototype. It is not the Unity game and must not be described as a completed native build.
- `Legacy-Prototype/` is retained only for historical reference. Do not silently route current builds to it.
- Keep Apex Drive separate from Kvara Global Group.

## Non-negotiable engineering rules
1. Inspect the current implementation before changing it. Preserve working behavior and avoid replacing a project with a one-file rewrite.
2. Implement one coherent feature slice at a time. Do not add menus, tracks or progression on top of a broken driving loop.
3. Do not use TODOs, fake buttons, mock success states or empty feature claims as substitutes for implementation.
4. Keep gameplay parameters centralized and named. Treat tuning values as provisional until repeatable playtests validate them.
5. Use original fictional marques, vehicle names, emblems, tracks, UI and assets. Broad genre inspiration is acceptable; do not copy protected branding, exact vehicle designs, maps or another game's UI.
6. Optimize for Android touch, readable UI, stable frame pacing and memory limits. Provide keyboard controls for browser testing.
7. Do not add filler assets to inflate APK size. Use optional asset delivery only when real content warrants it.
8. Never claim an APK, hosted demo, test, or feature is working unless its build/test/deployment result has been checked.

## Definition of done for every feature
- Exact user-visible behavior is implemented.
- Keyboard and touch behavior are checked where applicable.
- No new browser console errors or Unity console errors.
- Automated checks pass.
- Edge cases and reset/restart paths are checked.
- Documentation lists changed files, validation performed and known limitations.

## Browser prototype rules
- Keep the browser prototype runnable independently from Unity.
- Use the existing Three.js module architecture and existing UI unless a scoped change requires otherwise.
- A race smoke test must complete a one-lap race in Chromium; a syntax-only pass is insufficient.
- Never make the test pass by bypassing the actual simulation or directly setting the finish state.

## Native Unity rules
- Treat Unity scenes, prefabs, materials, input bindings, physics and Android build settings as first-class project assets.
- Do not claim the native game is playable until a real Unity scene is built, compiled and installed/tested on Android.
- Prefer a compact playable vertical slice over disconnected feature scripts.
