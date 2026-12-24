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
- The launch roster is 60 vehicles: five distinct fictional models for each marque. Model names below are original working names; none use real production model names.
- **Veyronix** (Porsche-inspired):
  1. **Veyronix S9** — rear-engine turbo sports coupe; low rounded nose, wide rear haunches, oval-inspired but original four-element lamps, active rear spoiler.
  2. **Veyronix R7** — naturally aspirated track GT; wider front intakes, center-lock wheels, fixed swan-neck wing, functional front dive planes.
  3. **Veyronix R7 Clubsport** — extreme lightweight track derivative; vented fenders, larger splitter, exposed aero supports, stripped race cabin.
  4. **Veyronix Grandline** — four-door fastback grand tourer; long wheelbase, sloping roof, muscular rear shoulders, refined cabin.
  5. **Veyronix E-Tour** — electric performance sedan; smooth nose, full-width light signature, short overhangs, sculpted underbody and aero wheels.
- **Bavaro** (BMW-inspired):
  1. **Bavaro 320** — compact executive sedan; long bonnet, short rear deck, upright twin-part grille motif and crisp shoulder line.
  2. **Bavaro M4R** — wide performance coupe; low roof, flared arches, aggressive front intakes and broad rear track.
  3. **Bavaro M5X** — high-performance four-door; restrained executive body with large brakes, subtle aero and quad exhaust outlets.
  4. **Bavaro X7** — full-size luxury SUV; tall stance, long cabin, broad grille and sculpted rear shoulders.
  5. **Bavaro ZR** — two-seat roadster; long front deck, rear-set cabin, short tail and compact folding roof.
- **Silber** (Mercedes-Benz-inspired):
  1. **Silber C-Line** — premium compact sedan; clean arching roof, precise LED lamps and balanced three-box proportions.
  2. **Silber GT-R** — front-engine grand-touring coupe; long bonnet, fastback rear, wide grille and muscular rear haunches.
  3. **Silber S-Classa** — flagship luxury saloon; long wheelbase, formal upright grille, restrained chrome and quiet luxury interior.
  4. **Silber G-Rock** — squared luxury off-roader; upright glasshouse, exposed hinges, high ground clearance and rugged wheel arches.
  5. **Silber Veloce** — four-door luxury coupe; low roofline, frameless-window look, flowing shoulder and wide rear lamps.
- **Auron** (Audi-inspired):
  1. **Auron A4** — compact executive sedan; sharp shoulder crease, geometric grille and precise angular lighting.
  2. **Auron A6** — larger executive fastback; broad stance, clean surfacing, slim lamps and understated aero.
  3. **Auron RSQ** — high-output sportback; wide cooling apertures, lowered ride height, flared arches and rear diffuser.
  4. **Auron Q8** — performance luxury SUV; coupe-like roof, wide track, squared wheel arches and bold lighting.
  5. **Auron R8X** — mid-engine supercar; low cab-forward stance, side air channels, compact cockpit and dramatic rear diffuser.
- **Torvani** (Lamborghini-inspired):
  1. **Torvani V12** — dramatic mid-engine V12 supercar; wedge profile, sharp geometric surfaces, deep side intakes and broad rear deck.
  2. **Torvani Aventra** — sleek hybrid supercar; tapered nose, sculpted doors, layered LED lighting and active rear aero.
  3. **Torvani Sesto** — lightweight track special; extensive exposed composite, extreme splitter, large wing and minimal cabin trim.
  4. **Torvani Urbis** — high-performance luxury SUV; angular bodywork, wide stance, steep rear glass and large brake package.
  5. **Torvani Revora** — hybrid hypercar; very low canopy, advanced underbody tunnels, narrow lamps and complex active aero.
- **Bellington** (Bentley-inspired):
  1. **Bellington Continental** — hand-finished grand-tourer coupe; long bonnet, sweeping roof, broad rear quarters and jewel-like lamps.
  2. **Bellington Flying S** — powerful luxury sedan; upright front, long cabin, elegant shoulder line and discreet performance details.
  3. **Bellington Brook** — traditional formal saloon; tall grille, stately proportions, brightwork and exceptionally detailed cabin.
  4. **Bellington Bentay** — large luxury SUV; upright stance, sculpted bonnet, broad grille and premium interior materials.
  5. **Bellington Mullor** — bespoke flagship coupe; dramatic long-hood proportions, coachbuilt surfacing and unique two-tone finishes.
- **Ferano** (Ferrari-inspired):
  1. **Ferano F8** — mid-engine supercar; cab-forward profile, deep side intakes, sculpted rear deck and compact tail lamps.
  2. **Ferano 812R** — front-engine V12 GT; very long bonnet, set-back cabin, fast rear haunches and high-speed aero.
  3. **Ferano Romae** — elegant front-engine GT coupe; clean flowing surfaces, slim lamps and restrained grille.
  4. **Ferano SF-X** — track-focused special; aggressive splitter, vented bonnet, wide tires, fixed wing and race-focused cockpit.
  5. **Ferano Puros** — performance luxury SUV; low roof for its class, muscular fenders, sculpted sides and high-output brake package.
- **Royale** (Rolls-Royce-inspired):
  1. **Royale Phantomor** — ultra-luxury flagship saloon; imposing upright grille, long rear cabin, coach doors and handcrafted interior.
  2. **Royale Ghosten** — understated luxury sedan; smooth surfaces, quiet proportions, subtle brightwork and refined lighting.
  3. **Royale Wraithor** — powerful luxury fastback coupe; long bonnet, sweeping roof, broad rear shoulders and elegant frameless-glass treatment.
  4. **Royale Dawnlight** — open-top grand tourer; long elegant body, fabric roof, sculpted rear deck and luxurious cabin.
  5. **Royale Cullor** — full-size luxury SUV; tall formal profile, broad grille, substantial wheel arches and premium cabin.
- **Chevran** (Chevrolet-inspired):
  1. **Chevran Stingray** — front-mid-engine American sports coupe; long nose, compact cabin, wide rear haunches and low stance.
  2. **Chevran Camaroid** — muscular pony coupe; short rear deck, broad shoulders, long bonnet and bold front fascia.
  3. **Chevran Silverado** — full-size pickup; high hood, double-cab body, practical bed, strong chassis and off-road options.
  4. **Chevran Corvex** — track-oriented sports car; lightweight body, wide cooling ducts, front splitter and rear diffuser.
  5. **Chevran Tahoe** — large three-row SUV; upright body, spacious cabin, strong towing stance and broad tailgate.
- **Nissaro** (Nissan-inspired):
  1. **Nissaro ZR** — rear-drive sports coupe; long bonnet, short tail, fastback glass and compact muscular proportions.
  2. **Nissaro Skyline** — performance executive sedan; balanced four-door body, wide track, subtle rear spoiler and advanced AWD option.
  3. **Nissaro GT-X** — AWD high-performance coupe; low nose, wide fenders, underbody aero and large rear diffuser.
  4. **Nissaro Silvara** — lightweight drift coupe; front-engine layout, short wheelbase, wide steering angle and simple rear-drive setup.
  5. **Nissaro Patrol** — rugged full-size off-road SUV; upright glass, high clearance, strong bumpers and all-terrain tires.
- **Toyora** (Toyota-inspired):
  1. **Toyora Suprax** — front-engine sports coupe; long bonnet, compact cabin, sculpted side ducts and wide rear stance.
  2. **Toyora GR-86R** — lightweight rear-drive coupe; short wheelbase, low center of gravity, compact cabin and balanced proportions.
  3. **Toyora Crownet** — refined executive sedan; smooth roofline, spacious rear cabin and understated grille.
  4. **Toyora Landcruis** — durable off-road SUV; upright profile, high ground clearance, robust suspension and practical cabin.
  5. **Toyora Yaris R** — compact hot hatch; short overhangs, wide arches, sporty roof spoiler and nimble proportions.
- **Mazaro** (Mazda-inspired):
  1. **Mazaro MX-5R** — lightweight two-seat roadster; long front deck, rear-set cabin, short tail and compact proportions.
  2. **Mazaro RX-V** — rotary-inspired sports coupe; low bonnet, flowing fenders, compact rear cabin and distinctive side profile.
  3. **Mazaro 3M** — sporty compact hatchback; flowing body sides, short rear overhang and practical five-door layout.
  4. **Mazaro 6GT** — elegant sport sedan; long sweeping roof, sculpted side panels and balanced executive proportions.
  5. **Mazaro CX-90** — premium three-row SUV; long cabin, sculpted front fenders, broad stance and upscale interior.
- **Shared 3D quality bar for all 60 vehicles:** production-ready proportions; separate modeled glass, lights, mirrors, door handles, vents, grille inserts, panel gaps, wheels, tires, brake discs/calipers and interior components; physically based paint, metal, rubber, glass, leather and carbon materials; correct wheel fitment and suspension travel; detailed cockpit, dashboard, seats, steering wheel and instruments; working lights and animated wheels; LODs and optimized materials for mobile performance. High-end models should have bespoke geometry, not just a shared body with different decals.
- **Distinct identities:** every marque gets an original emblem and visual language; every model gets a unique silhouette, front/rear lighting signature, grille/air-intake treatment, wheel design and handling tune. Shared platform components may be reused only where visually appropriate.
- Names above are working fictional names, not final trademarks; check availability before public release. The real-world inspiration labels are not to appear as in-game manufacturers.
- Motorsport categories: original GT, GT3-style, open-wheel formula-style and stock-car-style vehicles. Do not reproduce licensed racing liveries or protected team marks.

## Menus and modes
- Play menu shows open-world locations inspired by Los Angeles, Tokyo, Shanghai, Dubai, Monaco, Swiss Alps and Georgia; original Los Santos-inspired city; Nürburgring-inspired circuit; Drag Strip; Quick Race, Custom Race, Drift Race, Drag Race, AI Race, Online Racing and Private Lobby.

## Official map reference supplied by the user (2026-12-24)
- The uploaded image "APEX DRIVE ULTRA" (1536x864) is the approved visual reference for the launch map and in-game map-screen presentation.
- Preserve the reference's overall island composition and district placement: mountain pass in the north/northwest; Nürburgring-inspired road circuit in the northeast; national park and lakes across the north; hillside residential areas in the west/northwest; dense downtown in the centre; industrial district in the east; drag strip east of downtown; stadium in the southeast-central area; port and docks in the south/southeast; international airport in the southwest; beaches, marina and coastal roads around the island.
- The image's Russian labels are reference annotations, not mandatory shipped UI copy. The game UI should use the selected in-game language and original district/place names.
- Use the supplied image as a visual guide and, if the image asset is added to the Unity project, as an optional flat map-screen artwork/overlay. It must not be mistaken for a playable 3D world, collision mesh, road network or terrain data.
- Reconstruct the island as a navigable 3D environment with matching road topology, terrain elevation, shoreline, districts, bridges, tunnels and landmarks. Build a separate simplified map texture/UI layer with player marker, pins, race icons, zoom and pan.
- Preserve mobile readability: the map should be pannable/zoomable, labels and icons should scale appropriately, and the left legend should collapse or scroll on small screens.
- Asset status: the user supplied a 1536x864 WebP reference in chat. It has been reviewed, but the binary image has not yet been committed to the GitHub repository or imported into a Unity scene. Do not claim in-game integration until that work and an Android build are verified.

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
