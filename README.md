# APEX DRIVE

An original, mobile-first 3D open-world racing game for Android, built with Unity 6 LTS, C# and URP.

**This is the dedicated game repository.** It is separate from Kvara Global Group and all AI website code.

## Project documents
- [Complete game requirements](GAME_DESIGN.md)
- [Android build and device QA plan](BUILD_AND_TEST.md)
- [Generated city map reference and asset notes](Assets/Reference/README.md)

## Current structure
- `UnityProject/Assets/Scripts/` — Unity gameplay controller scaffolding.
- `Legacy-Prototype/` — previous Three.js browser prototype source, retained for reference.
- `Assets/Reference/` — approved generated city atlas reference.

## Target
Android APK; offline single-player free roam and AI races; online racing/private lobbies when connected. Keep the initial install optimized and content-driven. The 2.5–3 GB figure is only an upper possibility if genuine assets justify it; do not add filler.

## Status
Repository and consolidated requirements are created. The project is **not yet a complete Unity game or a tested APK**. Scenes, original 3D assets, complete physics/drivetrain integration, UI wiring, AI, map geometry, build and real-device QA remain to be done.