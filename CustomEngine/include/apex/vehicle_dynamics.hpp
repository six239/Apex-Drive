#pragma once

namespace apex {

struct VehicleConfig {
    double massKg = 1450.0;
    double engineForceN = 5200.0;
    double brakeForceN = 11000.0;
    double dragCoefficient = 0.32;
    double frontalAreaM2 = 2.2;
    double rollingResistance = 0.015;
    double maxSteerRadians = 0.55;
    double wheelbaseM = 2.65;
};

struct VehicleInput {
    double throttle = 0.0; // [0, 1]
    double brake = 0.0;   // [0, 1]
    double steering = 0.0; // [-1, 1]
};

struct VehicleState {
    double speedMps = 0.0;
    double yawRadians = 0.0;
    double lateralVelocityMps = 0.0;
    double longitudinalAccelerationMps2 = 0.0;
    double xMeters = 0.0;
    double zMeters = 0.0;
};

class VehicleDynamics {
public:
    explicit VehicleDynamics(VehicleConfig config = {});
    void reset(const VehicleState& state = {});
    void step(const VehicleInput& input, double deltaSeconds);
    const VehicleState& state() const noexcept;
    const VehicleConfig& config() const noexcept;

private:
    VehicleConfig config_;
    VehicleState state_;
};

} // namespace apex
