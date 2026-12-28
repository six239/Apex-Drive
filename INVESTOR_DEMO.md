# Apex Drive — Investor Demonstration Plan

**Target meeting:** Saturday, 2 January 2027  
**Build:** Browser physics demonstrator, JavaScript + Three.js  
**Purpose:** Demonstrate the driving concept, the technical direction, and a credible production roadmap.

## What the current demonstrator can show

- A real-time 3D circuit scene and chase camera.
- Six-car race field with five path-following AI opponents.
- Sixteen configurable vehicle profiles.
- Car, lap-count, and surface selection.
- Fixed-step vehicle simulation, slip-angle tire forces, wheel rotational states, approximate load transfer, suspension response, aero drag/downforce, and surface-dependent grip.
- Rear-wheel-drive and all-wheel-drive profile layouts.
- Keyboard, gamepad, and touch input.
- Live speed, gear, RPM, lap, position, and race-time HUD.

## What must not be represented as finished

This is not yet the full open-world Android game and is not a production-certified vehicle simulator. The tire model, suspension, differential, collision/damage, AI, vehicle geometry, and environment remain simplified. There is no packaged Android APK, online multiplayer, full open world, career system, licensed vehicle content, or production audio yet. Browser syntax checks do not prove device performance or gameplay correctness.

## Suggested live demonstration sequence

1. Open the game on a laptop or desktop with a stable internet connection.
2. Select two visibly different vehicle profiles and explain that the catalogue is data-driven.
3. Run a short dry circuit race; show steering, acceleration, braking, AI traffic, lap HUD, and finish screen.
4. Restart on wet asphalt and compare the reduced grip.
5. Show the touch controls on a phone only after testing the browser on that exact device.
6. Explain the next funded milestones: validated physics, authored vehicle assets, optimized mobile build, open-world vertical slice, then online features.

## Critical pre-meeting verification

- Test the current build in at least one desktop Chromium browser.
- Test on the actual presentation phone and network.
- Confirm the first load works when the Three.js CDN is reachable.
- Check all menu controls, reset, pause/menu, restart, race completion, and touch controls.
- Record a short backup gameplay video in case the live network or browser fails.
- Do not promise an APK or production-ready open-world build until one exists and has been tested.

## Delivery roadmap after the demonstration

1. **Physics validation:** wheel-level tire forces, combined-slip calibration, drivetrain torque distribution, differential behavior, braking, suspension geometry, and repeatable test cases.
2. **Vehicle vertical slice:** one fully authored vehicle with proper wheels, suspension, materials, audio, and damage presentation.
3. **Mobile vertical slice:** Android packaging, thermal/performance profiling, graphics tiers, touch remapping, and device compatibility testing.
4. **World vertical slice:** a small, polished open-world district with roads, traffic, landmarks, race events, and map navigation.
5. **Production systems:** garage, tuning, customization, progression, save data, economy, multiplayer services, moderation, and release pipeline.

## Investor discussion framing

Present the current software as an early technical demonstrator that proves the team can assemble a browser-based 3D driving loop and iterate on vehicle dynamics. Funding would accelerate the transition from this demonstrator to a tested mobile vertical slice and then to the full open-world product. Distinguish completed work, prototype systems, and planned work on every slide.
