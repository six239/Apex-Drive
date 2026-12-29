# Apex Drive — Staged Build Roadmap

**Milestone:** investor demonstration target — 20 January 2027  
**Native target:** Unity 6 LTS / C# / URP / Android  
**Supporting prototype:** JavaScript / Three.js browser demo

This roadmap is a scope and acceptance plan, not a claim that the listed features already exist.

## Stage 0 — Stabilize the existing demo
**Goal:** one reliable, repeatable circuit race.

- Fix low-speed steering and track-projection edge cases.
- Validate player car movement, braking, handbrake, reset and camera.
- Validate five AI opponents and one complete one-lap race in Chromium.
- Eliminate console errors and confirm cars render in the garage and race.
- Keep the mobile UI compact, readable and fully interactive.

**Done when:** browser smoke test completes one lap without timeout, NaN geometry warnings or page errors; manual touch test is still required.

## Stage 1 — Investor-ready browser presentation
**Goal:** demonstrate the core racing fantasy without pretending to be the full game.

- Polished garage and car selection.
- Three clearly differentiated demo track presentations, added only after track switching is implemented and tested.
- Race setup, countdown, live HUD, finish summary and restart.
- Consistent car silhouettes, lighting, camera and tire effects.
- A clear demo disclaimer distinguishing prototype systems from planned production systems.

**Done when:** a presenter can launch, select a car, complete a race and return to the garage without broken controls or UI.

## Stage 2 — Native Unity vertical slice
**Goal:** establish the real Android game foundation.

- Unity 6 LTS project opens and builds for Android ARM64.
- One compact district, one original car and one drivable road loop.
- Rigidbody/WheelCollider or a documented custom vehicle controller.
- Touch steering, throttle, brake, handbrake, reverse and gear behavior.
- Follow camera and stable enter/exit vehicle state.
- Offline launch and play.

**Done when:** a debug APK installs and runs on a physical Android device; record APK size, frame rate, memory and known issues.

## Stage 3 — Playable feature slice
- Garage with car selection and a small, original launch roster.
- One AI opponent and one complete race mode.
- Basic tuning with visible, tested performance changes.
- Map screen and one navigable district.
- Persistent settings and player progress.

**Done when:** the complete menu-to-race-to-results loop works after app restart.

## Stage 4 — Content and progression
- Additional districts/tracks, original vehicle assets, audio and effects.
- Career/championship, rewards and upgrade economy.
- Livery customization and save/load.
- Performance tiers and graphics settings.

**Done when:** each shipped item has an asset budget, QA coverage and documented behavior.

## Stage 5 — Online and expanded world
- Online services, matchmaking/private lobbies and reconnect behavior.
- Larger world streaming and optional asset packs.
- Expanded vehicle roster, traffic and on-foot systems.

**Done when:** network failure, offline mode, memory pressure and device performance are tested. Online features must not block offline play.

## Current known constraints
- The Three.js prototype is not the native Unity game.
- Procedural browser cars and scenery are demo geometry, not production vehicle/world assets.
- A complete Unity APK requires a working Unity Android build environment and physical-device QA.
- Do not target a 2.5–3 GB download until genuine content requires it.
