# Android Build & Test

Unity 6 LTS with Android Build Support, SDK/NDK and OpenJDK is required. Configure URP for Android, IL2CPP/ARM64 release, scenes in Build Settings and a package ID. Keep the base install compact and use optional asset packs for large maps/vehicles/audio.

## First playable milestone
- Main menu -> Play -> one compact open-world district.
- One car with Rigidbody/WheelColliders and a working drivetrain.
- Steering, throttle, brake, handbrake, reverse/neutral, automatic and manual shifts.
- Enter/exit car; on foot show fixed left joystick and right sprint only; in car show driving controls only.
- Follow camera, one AI opponent, one short race, basic garage and one upgrade.
- Offline launch/play in airplane mode.

## Device QA
Test install, launch, restart, persistence, touch layout/aspect ratios, enter/exit state transitions, steering/brakes/gears, physics, graphics presets, smoke/skid toggles, FPS/frame pacing, heat, memory, airplane mode and network reconnect. Record device, Android/Unity versions, build number, APK size, FPS, memory, crashes and known issues.

## Current truth
This repository has scripts and design requirements but not a finished Unity scene or tested APK. Unity Editor/build tools are not available on an Android phone alone; a PC or configured cloud build runner is required. Never label a build complete until the APK is produced, installed and tested on Android.
