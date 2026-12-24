# APEX DRIVE — Game Design

The approved city-map reference is the previously generated Apex Drive Ultra City Atlas: an original island city with coastal beaches, mountain pass, park/lakes, hillside residences, downtown skyscrapers, industrial district, airport, docks, stadium, bridges/highways, a Nürburgring-inspired circuit and drag strip. The 16 km² dimension is a design target, not a measured map. Recreate as an original world, not a GTA V map copy.

## Platform and principles
- Unity 6 LTS, C#, URP, Android APK, mobile-first.
- Offline single-player free roam and AI races; online racing/private lobbies require internet.
- Unlimited Coins and Silver initially. No mod system.
- Original fictional car brands, logos, vehicle designs and world assets; no unlicensed exact replicas or copied game maps/UI.
- Content-driven size; do not pad. 2.5–3 GB is only a possible upper target if real content justifies it; prefer compact base install plus optional downloadable asset packs.

## Main menu and navigation
- The menu must look premium, polished and detailed without becoming confusing. Use clear labels, strong visual hierarchy, readable typography, consistent iconography, generous spacing and obvious back/home navigation.
- Keep the primary choices immediately understandable: Play, Garage, Parts Shop, Tuning, Map, Map Editor, Vinyl Studio, Settings and Profile.
- Play should lead to clearly named modes: Free Roam, Quick Race, Custom Race, Drift, Drag, AI Race, Online Racing and Private Lobby. Clearly mark online-only options and do not mix them with offline modes.
- Use a visually rich but uncluttered home screen: featured car and environment, concise mode cards, player currency/profile area and a small number of useful shortcuts. Avoid tiny text, overloaded panels and hidden essential actions.
- Menus and vehicle selection must adapt cleanly to small Android screens, portrait/landscape layouts where supported, and touch input. Every important action should be discoverable without needing a tutorial.
- Original premium racing UI; do not copy another game's exact layout, artwork, icons or branding.

## Cars and fictional marques
- Build 12 fictional marques inspired by broad, recognizable design languages from Porsche, BMW, Mercedes-Benz, Audi, Lamborghini, Bentley, Ferrari, Rolls-Royce, Chevrolet, Nissan, Toyota and Mazda.
- Each fictional marque has its own original short name, emblem, typography, visual identity and five models (60 models in the planned roster). Do not use the real manufacturers' names, logos, badges, exact model names or one-to-one body replicas in the shipped game. Inspiration references below are internal design shorthand only.
- Cars should be realistic, detailed 3D vehicles: coherent proportions, modeled body panels, glass, lights, wheels, tires, brakes, mirrors, interiors and materials; avoid placeholder blocks or generic low-detail shapes. Each model must be visually distinguishable and have its own performance/handling profile.
- The following five-model families define the intended variety. Fictional names are provisional and can be refined during 3D production:
  - Porsche-inspired marque **Veyronix**: **Veyronix S9** (rear-engine sports coupe / Turbo S character), **Veyronix R7** (track-focused GT3 character), **Veyronix R7 Clubsport** (more extreme track variant / GT3 RS character), **Veyronix Grandline** (sport luxury four-door / Panamera character), **Veyronix E-Tour** (electric grand-tourer / Taycan character).
  - BMW-inspired marque **Bavaro**: **Bavaro 320** (compact executive sedan), **Bavaro M4R** (performance coupe), **Bavaro M5X** (high-performance sedan), **Bavaro X7** (luxury SUV), **Bavaro ZR** (two-seat roadster).
  - Mercedes-inspired marque **Silber**: **Silber C-Line** (executive sedan), **Silber GT-R** (grand-touring performance coupe), **Silber S-Classa** (flagship luxury sedan), **Silber G-Rock** (boxy off-road SUV), **Silber Veloce** (luxury four-door coupe).
  - Audi-inspired marque **Auron**: **Auron A4** (compact executive sedan), **Auron A6** (midsize executive sedan), **Auron RSQ** (performance sportback), **Auron Q8** (luxury SUV), **Auron R8X** (mid-engine supercar).
  - Lamborghini-inspired marque **Torvani**: **Torvani V12** (dramatic V12 supercar), **Torvani Aventra** (mid-engine supercar), **Torvani Sesto** (lightweight track special), **Torvani Urbis** (high-performance SUV), **Torvani Revora** (hybrid hypercar).
  - Bentley-inspired marque **Bellington**: **Bellington Continental** (luxury grand tourer), **Bellington Flying S** (sport luxury sedan), **Bellington Brook** (classic luxury saloon), **Bellington Bentay** (luxury SUV), **Bellington Mullor** (bespoke flagship coupe).
  - Ferrari-inspired marque **Ferano**: **Ferano F8** (mid-engine supercar), **Ferano 812R** (front-engine V12 grand tourer), **Ferano Romae** (elegant GT coupe), **Ferano SF-X** (track-focused special), **Ferano Puros** (performance luxury SUV).
  - Rolls-Royce-inspired marque **Royale**: **Royale Phantomor** (ultra-luxury flagship saloon), **Royale Ghosten** (understated luxury sedan), **Royale Wraithor** (luxury fastback coupe), **Royale Dawnlight** (convertible grand tourer), **Royale Cullor** (luxury SUV).
  - Chevrolet-inspired marque **Chevran**: **Chevran Stingray** (front-engine American sports car), **Chevran Camaroid** (muscle coupe), **Chevran Silverado** (full-size pickup), **Chevran Corvex** (track sports car), **Chevran Tahoe** (large SUV).
  - Nissan-inspired marque **Nissaro**: **Nissaro ZR** (rear-drive sports coupe), **Nissaro Skyline** (sport sedan), **Nissaro GT-X** (AWD performance coupe), **Nissaro Silvia** (lightweight drift coupe), **Nissaro Patrol** (off-road SUV).
  - Toyota-inspired marque **Toyora**: **Toyora Suprax** (sports coupe), **Toyora GR-86R** (lightweight rear-drive coupe), **Toyora Crownet** (executive sedan), **Toyora Landcruis** (off-road SUV), **Toyora Yaris R** (compact hot hatch).
  - Mazda-inspired marque **Mazaro**: **Mazaro MX-5R** (lightweight roadster), **Mazaro RX-V** (rotary-inspired sports coupe), **Mazaro 3M** (sport compact hatch), **Mazaro 6GT** (sport sedan), **Mazaro CX-90** (premium SUV).
- Names above are working fictional names, not final trademarks; check availability before public release. The real-world inspiration labels are not to appear as in-game manufacturers.
- Motorsport categories: original GT, GT3-style, open-wheel formula-style and stock-car-style vehicles. Do not reproduce licensed racing liveries or protected team marks.

## Menus and modes
- Play menu shows open-world locations inspired by Los Angeles, Tokyo, Shanghai, Dubai, Monaco, Swiss Alps and Georgia; original Los Santos-inspired city; Nürburgring-inspired circuit; Drag Strip; Quick Race, Custom Race, Drift Race, Drag Race, AI Race, Online Racing and Private Lobby.

## World and map
- Districts: downtown, wealthy and ordinary residential areas, coastline/beaches, marina, mountain roads/pass, forest/national park/lakes, industrial/warehouse zone, airport, port/docks, stadium, underground parking, highways, bridges, tunnels, parking areas, race zones, garages and shops.
- Map itself pans/drags and pinch-zooms on touch; mouse drag and wheel zoom on PC. Mark Location mode lets player tap a point to place a pin; support clearing pins.
- Full map editor: terrain sculpting, hills/mountains/beaches/rivers/lakes/forests; highways, circuits, drift tracks, drag strips, mountain roads, bridges/tunnels; place/rotate/scale buildings, garages, warehouses, shops, parking structures, streetlights, trees, signs, barriers, billboards and road markings; checkpoints, routes, AI traffic placement, weather/time settings, test, save/load and online sharing.

## Cars and simulation
- Each vehicle has unique speed, acceleration, braking, weight and handling. Final top-speed values will be supplied later.
- Drivetrains: FWD/RWD/AWD/4WD; conversions only when compatible. Real-time physics: rigidbody, tire grip, traction, suspension, weight transfer, braking, collisions and surface grip.
- Drift mode/scoring by angle, duration, combos and multipliers. Nitrous with activation, capacity gauge, upgrade and visual effect. Single/twin/triple turbos, Procharger and supercharger/blower.
- Aero: speed-based downforce and drag, Cd affecting acceleration/top speed, front/rear balance, active wings, air resistance, ground effect, crosswind and drift aero; calculate physical forces from speed/air density/Cd.
- Manual and automatic transmissions required. Automatic shifts from RPM; manual up/down; reverse and neutral. Gear ratios must affect actual engine RPM and wheel torque.
- Camera modes: chase, hood, cockpit, bumper, cinematic and wheel. “Gap camera” requested as a purchasable/selectable mode; its exact meaning remains to be clarified.

## Parts, customization and tuning
- Parts shop: engine swaps V6/V8/V10/V12/W16; forged pistons/rods, camshafts, intakes, filters, intercoolers, radiators, oil coolers, fuel systems, ECU, turbo options, Procharger, supercharger, nitrous; manual/sequential/DCT gearbox, clutch, flywheel, differential; coilovers, air suspension, springs, dampers, anti-roll bars, camber/toe/ride height, steering-angle/drift kits; carbon-ceramic brakes, racing pads/calipers; slick/semi-slick tires, rims/width; exhausts (straight pipe, cat-back, titanium, stainless, mufflers, tips, sound profiles); aero and body kits.
- Air suspension raise/lower/reset. Tuning: gear ratios, boost, ECU, suspension stiffness/height, differential, brake balance, tire pressure, clutch, nitrous and aero balance.
- Body parts: bumpers, splitters, diffusers, skirts, canards, hoods/vents, wings/spoilers, carbon fiber, widebody.
- Paint: matte/gloss/metallic/chrome/pearlescent/RGB; rims, tire width, tint, exhaust tips, plates, headlights/taillights/interior lighting.
- RGB or single-color underglow, animated patterns, brightness and front/rear/side zones. Custom smoke color.
- Vinyl editor: draw graphics/text/numbers/stripes/shapes/logos, layers, transparency, rotation, resize, apply to doors/hood/roof/trunk, save/share.
- Example in-game prices only: V6 15k, V8 30k, V10 45k, V12 70k, W16 120k; single turbo 8k, twin 15k, Procharger 18k, supercharger 20k, nitrous 10k; ECU 5k, transmission 12k, suspension 7.5k, brakes 5.5k, exhaust 4k, carbon hood 6k.

## On-foot and driving controls — strict separation
- Choose boy/girl character; walk/run; enter/exit compatible cars.
- PlayStation-style virtual joystick is ONLY for on-foot movement: fixed left joystick and right sprint button.
- On foot: hide all driving controls, show joystick/sprint and nearby Enter Vehicle action.
- In car: hide on-foot joystick/sprint; show separate driving UI: steering wheel, arrows or tilt; accelerator/brake pedals; gear controls; nitrous; door/window and camera buttons.
- Customizable button layout, size/transparency, steering/camera sensitivity, touch and gamepad support.

## AI, progression, audio and graphics
- AI levels Beginner, Easy, Normal, Hard, Expert, Pro; vary reactions, speed, cornering, braking, overtaking and racing lines. Select opponent cars/count, difficulty, track, race distance and rules.
- Ranked Bronze III/II/I, Silver III/II/I, Gold III/II/I, Platinum III/II/I, Legend; points, promotion/demotion, seasons, leaderboards, rewards and stats.
- Doors (driver/passenger/rear) open; windows roll down.
- Engine audio profiles V6/V8/V10/V12/W16; turbo spool, supercharger whine, blow-off, exhaust, idle, acceleration, shifts, braking, tire squeal, collisions and ambience. Exhaust upgrades affect sound.
- Graphics presets Low/Medium/High/Ultra. Smoke and skid mark toggles must actually enable/disable effects. Include shadows/reflections/effects/performance settings.

## Build sequence and acceptance
1. First playable vertical slice: one car, compact city block, one character, enter/exit, correct control switching, real drivetrain/physics, gears, camera, one AI race, one garage.
2. Expand city/map, map pan/zoom/pins; vehicle physics and parts; AI/drift/drag/audio/effects; map and vinyl editors; more locations/cars; then multiplayer/ranked.
3. Build Android APK, install on a real device and test. Record Unity version, build, APK size, device, Android version, FPS, memory, crashes and known issues.
4. Offline free roam/AI must work in airplane mode. Driving/on-foot controls must never overlap or remain visible in the wrong state. Smoke/skid toggles, aero, nitrous, doors/windows, gears, map pins and save/load must be verified in-game.
5. All planned 12 marques and 60 vehicles need unique, original emblems, silhouettes, models and tuned handling. Menu usability must be tested on a small Android screen; visual polish must not sacrifice clarity or performance.
