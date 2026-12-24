# Unity project setup — Apex Drive

This repository currently contains gameplay foundations, not a complete playable Unity project. These instructions describe how to integrate the scripts into a Unity 6 LTS project.

## Required project settings
- Unity 6 LTS with Android Build Support, Android SDK/NDK tools and OpenJDK.
- Universal Render Pipeline (URP).
- Set Active Input Handling to Both or Input Manager because the current touch/mouse scripts use Unity's classic Input API.
- Use landscape mobile orientation for the driving HUD.
- Configure an Android ARM64 build only after the scene and assets are present.

## Vehicle prefab wiring
1. Create a vehicle root with a Rigidbody and VehiclePhysicsController.
2. Add four WheelCollider objects positioned at the wheel hubs. Add wheel mesh transforms.
3. Add four entries to the controller's Wheels array. Mark the front wheels as steering; mark rear wheels as handbrake wheels.
4. Add TransmissionController to the same root and assign it to the vehicle controller.
5. Tune Rigidbody mass, center of mass, WheelCollider suspension, friction curves, torque and braking against a real device.
6. Add a child camera and a separate driver seat and exit point.
7. Connect UI joystick/pedal callbacks to MobileVehicleInput.

## Player and state switching
1. Create a player object with CharacterController and OnFootController.
2. Add VehicleSeatInteraction to a scene object and assign the player, cameras, driver seat, exit point, vehicle and two UI roots.
3. Wire the Enter Vehicle and Exit Vehicle buttons to EnterVehicle() and ExitVehicle().
4. Keep the on-foot UI root active only while walking; keep the driving UI root active only while seated in a vehicle.
5. The on-foot root should contain the left movement joystick and sprint control. Do not place driving pedals in it.

## Map and effects
- Put MapPanZoom on the map camera. The map camera should be top-down and its X/Z orientation should match the map surface.
- Put MapLocationMarker on the map UI controller and assign its camera, collider and marker prefab.
- Put VehicleEffectsSettings on a scene object and assign tire-smoke ParticleSystems and skid TrailRenderers. Connect settings buttons to the corresponding setters.

## Current limitations
- No production scene, terrain, roads, original vehicle meshes, character models, animation controller, UI prefabs, audio bank, AI racing system, map editor, vinyl editor, online backend or content catalogue is included yet.
- The current vehicle physics is a first integration baseline. It requires Inspector setup, tuning and real-device validation; it is not a validated simulation.
- Online multiplayer needs a server/backend and networking implementation.
- The current Android workflow builds the legacy browser prototype, not this Unity project. It must not be used as evidence of a Unity APK.
- Never call the project complete until a Unity Android build has been produced, installed and tested on target devices.
