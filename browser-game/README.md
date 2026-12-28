# Apex Drive — Browser Physics Build

**Language:** JavaScript (ES modules)  
**Renderer:** Three.js / WebGL  
**Status:** investor-demo prototype; automated browser race test is being validated, not a finished commercial game.

## Run locally

This project uses browser ES modules, so serve the folder over HTTP rather than opening `index.html` as a `file://` URL.

1. Install Node.js or Python on a computer.
2. From the `browser-game` directory run either:
   - `python -m http.server 8000`
   - or `npx serve .`
3. Open `http://localhost:8000` (or the URL printed by `serve`) in a modern WebGL2 browser.

Three.js is loaded from jsDelivr through an import map; an internet connection is required. No bundler or build step is required.

## Controls

- W / Up: throttle
- S / Down: brake
- A / D or Left / Right: steering
- Space: handbrake
- R: reset car to the circuit
- Escape: return to setup
- Gamepad: left stick steering, right/left triggers throttle/brake where exposed by the browser
- Touch: on-screen steering and pedals on touch devices
- Projector mode: fullscreen request, landscape-orientation request, and a portrait warning; actual mirroring depends on the phone/projector
- Audio: synthesized engine and tire-noise cues generated with the Web Audio API; enable audio from the top bar

## Included

- One closed coastal club circuit, generated in code.
- Six-car race field: player plus five AI opponents.
- Sixteen configurable vehicle profiles inspired by the requested manufacturer categories.
- Race setup for car, lap count and dry/wet/gravel surface.
- Speed, gear, RPM, lap, timer and position HUD; finish panel with best-lap and position summary.
- Garage menu with selected-car 3D preview and vehicle specifications.
- Improved procedural body details, wheel rims/discs/spokes, lighting, brake-light response and speed-sensitive chase camera.
- Lightweight tire-smoke particles during high-slip driving.
- One-lap quick-demo option for a shorter presentation.
- Fixed 1/120 s simulation step with accumulator and frame-rate-independent rendering.

## Physics model and assumptions

The tuning data is centralized at the top of `src/main.js` in `CARS`, `SURFACES`, and the constants `CG`, `TIRE_C`, `BRAKE_MAX`, `AIR`, and `DT`.

- **Tire slip:** front and rear slip angles are computed from lateral velocity, yaw rate, axle distance and steering angle. Each wheel has an independent angular-speed state; longitudinal slip ratio drives a friction-limited longitudinal tire force. Lateral and longitudinal forces share a friction-circle cap. This is still a simplified model, not a calibrated Pacejka/MF-Tyre implementation.
- **Weight transfer:** longitudinal acceleration shifts axle normal load; lateral acceleration shifts load between the inside and outside tires. A load-sensitive exponent approximates the reduction in total axle grip from load transfer.
- **Suspension:** four spring-damper travel states respond to acceleration and lateral load. They drive visible body pitch and roll. The current build does not solve full wheel-ground contact, unsprung mass or suspension geometry.
- **Powertrain:** per-car power and redline data feed a smooth torque curve; gear ratios and final drive determine wheel torque. Automatic up/down shifts are included. Profiles distinguish rear-wheel drive and selected all-wheel-drive vehicles; wheel torque is split across driven wheels. This remains a simplified open-differential approximation, not a detailed clutch-pack or torque-vectoring differential.
- **Aerodynamics:** quadratic drag and downforce use dynamic pressure, frontal area and per-car coefficients.
- **Collision:** track barriers constrain the vehicle and apply a normal-velocity impulse with a simple restitution coefficient. Damage is a visual/performance scalar; mesh deformation and multi-body crash impulse exchange are not implemented yet.
- **Surfaces:** dry, wet and gravel alter friction coefficient and rolling resistance.
- **Determinism:** the vehicle simulation advances at fixed 1/120 s steps. Rendering and camera smoothing use real frame time.

## Ambiguous-choice assumptions

- The manufacturer list is represented by original, procedurally generated vehicle meshes with additional body, glass, lighting and wheel details. They remain placeholders, not authored production-grade car models or official manufacturer assets.
- Vehicle mass, power, drag, gearing and grip values are plausible prototype tuning estimates, not verified factory specifications.
- Most profiles are rear-wheel drive; rally-inspired and SUV profiles are marked all-wheel drive. A front-wheel-drive profile and detailed axle torque-bias tuning remain future work.
- AI opponents use a look-ahead path follower and target-speed controller. They are functional race traffic, not advanced racing-line or overtaking agents.
- The circuit and scenery are generated primitives; no external art, track scan or licensed audio is included. Engine and tire sounds are synthesized cues, not recordings of real cars.

## Known limitations

This is a runnable browser racing prototype, not the complete feature set described in the broader Apex Drive design. It does not yet contain calibrated combined-slip tire curves, full suspension geometry, detailed differential behavior, detailed damage deformation, pit systems, online multiplayer, career progression, an open world, on-foot characters, full vehicle customization, production-grade car assets, or Android APK packaging. A full 3D model per manufacturer would require authored or properly licensed asset files; the procedural meshes here remain placeholders.

## Repository

The browser project is isolated in `browser-game/`. Existing `CustomEngine/`, `UnityProject/`, and other repository content is preserved.


## Automated check

GitHub Actions runs `node --check` and a Chromium browser smoke test. The browser test starts a one-lap race in test autopilot mode and verifies that the finish panel and race time appear. A successful CI run is required before treating this as verified; it does not replace hands-on testing on the Redmi 15C, projector, and real touch input.


## Hosted demo

The browser build is published at https://apex-drive-demo.pages.dev/.
