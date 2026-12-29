# Unity project setup — Apex Drive

This repository contains Unity gameplay foundations, not a complete playable Unity project. These instructions describe how to integrate the current scripts into a Unity 6 LTS project.

## Required project settings
- Unity 6 LTS with Android Build Support, Android SDK/NDK tools and OpenJDK.
- Universal Render Pipeline (URP).
- Set Active Input Handling to Both or Input Manager for legacy input integrations.
- Use landscape mobile orientation for the driving HUD.
- Configure an Android ARM64 build only after a Unity scene, prefabs and assets are present.

## Vehicle physics foundation

Current scripts are in `Assets/Scripts/Vehicle/`:
- `VehicleController.cs`: four-wheel drivetrain, steering, braking, gearbox, nitro and wheel mesh synchronization.
- `SurfaceProfile.cs`: ScriptableObject data for road grip and rolling resistance.
- `SurfaceMarker.cs`: assigns a profile to a road collider.
- `SurfaceDetector.cs`: detects the profile under each wheel and applies friction multipliers.

### Vehicle prefab wiring
1. Create a vehicle root with a Rigidbody and VehicleController.
2. Add four WheelCollider objects positioned at the wheel hubs.
3. Assign the four WheelColliders to VehicleController.
4. Assign the four visible wheel meshes to the matching mesh fields.
5. Add SurfaceDetector to the same root and assign a default SurfaceProfile.
6. Create a SurfaceProfile asset for each road type using Create → Apex Drive → Vehicle → Surface Profile.
7. Add SurfaceMarker to each road collider and assign the matching profile.
8. Set SurfaceDetector.roadLayers to include the layers used by the road colliders.
9. Tune Rigidbody mass, center of mass, WheelCollider suspension, friction curves, torque and braking against a real device.

### Initial surface tuning values

| Surface | Forward grip | Sideways grip | Rolling resistance |
|---|---:|---:|---:|
| Asphalt | 1.00 | 1.00 | 0.02 |
| Wet asphalt | 0.72 | 0.65 | 0.035 |
| Gravel | 0.78 | 0.68 | 0.09 |
| Dirt | 0.68 | 0.58 | 0.11 |
| Grass | 0.48 | 0.40 | 0.15 |
| Sand | 0.38 | 0.32 | 0.22 |
| Snow | 0.30 | 0.25 | 0.18 |

These are prototype gameplay multipliers, not measured tire coefficients.

## Input integration

VehicleController exposes public methods for an input adapter or UI:
- `SetThrottle(float)`
- `SetSteering(float)`
- `SetBrake(float)`
- `SetHandbrake(float)`
- `SetNitro(bool)`
- `ShiftUp()` and `ShiftDown()`
- `SetReverse(bool)`
- `SetDriveType(DriveType)`

The mobile racing HUD and touch/tilt adapter are not included in this stage.

## Player and state switching
1. Create a player object with CharacterController and OnFootController.
2. Add VehicleSeatInteraction to a scene object and assign the player, cameras, driver seat, exit point, vehicle and two UI roots.
3. Wire the Enter Vehicle and Exit Vehicle buttons to EnterVehicle() and ExitVehicle().
4. Keep the on-foot UI root active only while walking; keep the driving UI root active only while seated in a vehicle.

## Current limitations
- No production scene, terrain, roads, original vehicle meshes, character models, animation controller, UI prefabs, audio bank, AI racing system, map editor, vinyl editor, online backend or content catalogue is included yet.
- Vehicle physics is an initial integration baseline. The traction-control behavior and rolling resistance are simplified and require Inspector tuning and real-device validation; they are not a validated simulation.
- The scripts use the Unity 6 Rigidbody.linearVelocity API.
- Online multiplayer needs a server/backend and networking implementation.
- The current Android workflow builds the legacy browser prototype, not this Unity project. It must not be used as evidence of a Unity APK.
- Never call the project complete until a Unity Android build has been produced, installed and tested on target devices.
