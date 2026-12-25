# Apex Drive Custom Engine

Apex Drive's engine is being developed as a separate native C++ codebase. It does not depend on Unity, Godot, or Unreal Engine. Existing Unity and web-prototype files remain untouched during the transition.

## Initial technology

- C++17 engine core
- CMake build system
- OpenGL ES 3.x rendering target for Android
- Android NDK for native Android packaging
- Native platform layer for input, lifecycle, storage, and audio
- Data-driven vehicle, world, and content definitions

## Engine modules

| Module | Responsibility |
|---|---|
| Core | Application lifecycle, logging, timing, configuration |
| Math | Vectors, matrices, transforms, interpolation |
| Renderer | OpenGL ES device, materials, meshes, lighting, cameras |
| Physics | Rigid bodies, collision queries, vehicle dynamics |
| World | Terrain chunks, roads, districts, streaming |
| Vehicles | Vehicle definitions, drivetrain, suspension, controls |
| Audio | Engine layers, tire audio, environment |
| Input | Touch controls, steering, buttons, controller abstraction |
| UI | Menus, garage, map, HUD |
| Network | Online sessions, replication, matchmaking |

## Development rules

1. Keep the engine independent from game content.
2. Keep rendering and simulation separate.
3. Use fixed-step simulation for vehicle physics.
4. Design for mobile memory and thermal limits from the beginning.
5. Stream world sectors instead of loading the entire island at once.
6. Use original fictional vehicle names and designs.
7. Do not claim an Android build works until it has been compiled and tested on a device.
8. Keep the existing Unity project until the custom engine reaches feature parity for the systems being migrated.

## Current status

This repository starts the custom-engine track. It is not yet a playable game or a complete renderer. The first implementation milestone is the portable C++ core and deterministic vehicle simulation, followed by the Android platform and graphics layers.

## Build the core

From this directory:

```sh
cmake -S . -B build
cmake --build build
ctest --test-dir build --output-on-failure
```

The core test target does not require Unity or an Android SDK.
