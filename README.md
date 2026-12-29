# APEX DRIVE

An original, mobile-first 3D open-world racing game planned for Android, using Unity 6 LTS, C# and URP.

**Dedicated game repository:** this project is separate from Kvara Global Group and its AI website code.

## Project documents
- [Complete game requirements](GAME_DESIGN.md)
- [Engineering rules and done criteria](AGENTS.md)
- [Staged roadmap for the January 20 demo](DEMO_ROADMAP.md)
- [Android build and device QA plan](BUILD_AND_TEST.md)
- [Unity integration/setup guide](UnityProject/UNITY_SETUP.md)
- [Generated city map reference and asset notes](Assets/Reference/README.md)

## Current implementation
- `UnityProject/Assets/Scripts/` — starter controllers for walking, transmission, vehicle physics, entering/exiting vehicles, mobile vehicle input, map panning/zooming, map pins and smoke/skid toggles.
- `UnityProject/UNITY_SETUP.md` — required Inspector wiring and current integration limits.
- `Legacy-Prototype/` — previous browser prototype retained for reference.
- `Assets/Reference/` — generated city atlas reference.

## Target
Offline single-player free roam and AI races, with online racing/private lobbies when connected. The city, cars, characters, audio and gameplay assets must be original or properly licensed. Keep the install content-driven: 2.5–3 GB is an upper possibility only if genuine game content justifies it. Do not add filler files to inflate the size.

## Status — not final
The repository now has additional gameplay foundation scripts, but it is **not a complete playable Unity game and there is no verified Unity APK**. Production scenes, terrain and roads, original 3D assets, UI, complete and tuned physics, AI races, map/vinyl editors, audio, progression, online services, build integration and real-device QA remain outstanding.

The existing Android GitHub Actions workflow builds the legacy browser prototype; it does **not** compile the Unity project. A Unity 6 LTS editor/build environment with Android modules is required. Do not label any build as final or Play Store-ready until the Unity build is installed and tested on Android.
