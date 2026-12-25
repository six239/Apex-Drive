#include "apex/vehicle_dynamics.hpp"

#include <algorithm>
#include <cmath>
#include <stdexcept>

namespace apex {
namespace {
constexpr double kAirDensityKgM3 = 1.225;
constexpr double kMinMassKg = 1.0;
constexpr double kMaxDeltaSeconds = 0.05;
constexpr double kEpsilon = 1e-8;

double clamp01(double value) {
    return std::clamp(value, 0.0, 1.0);
}

double clamp11(double value) {
    return std::clamp(value, -1.0, 1.0);
}
} // namespace

VehicleDynamics::VehicleDynamics(VehicleConfig config) : config_(config) {
    if (config_.massKg < kMinMassKg || config_.wheelbaseM <= 0.0 ||
        config_.frontalAreaM2 < 0.0 || config_.engineForceN < 0.0 ||
        config_.brakeForceN < 0.0) {
        throw std::invalid_argument("Invalid vehicle configuration");
    }
}

void VehicleDynamics::reset(const VehicleState& state) {
    state_ = state;
}

void VehicleDynamics::step(const VehicleInput& input, double deltaSeconds) {
    if (!std::isfinite(deltaSeconds) || deltaSeconds <= 0.0) {
        return;
    }
    const double dt = std::min(deltaSeconds, kMaxDeltaSeconds);
    const double throttle = clamp01(input.throttle);
    const double brake = clamp01(input.brake);
    const double steering = clamp11(input.steering);

    const double speed = state_.speedMps;
    const double drag = 0.5 * kAirDensityKgM3 * config_.dragCoefficient *
                        config_.frontalAreaM2 * speed * std::abs(speed);
    const double rolling = config_.rollingResistance * config_.massKg *
                           9.80665 * (std::abs(speed) > kEpsilon ? 1.0 : 0.0);
    const double drive = throttle * config_.engineForceN;
    const double braking = brake * config_.brakeForceN *
                           (std::abs(speed) > kEpsilon ? (speed > 0.0 ? 1.0 : -1.0) : 0.0);

    double netForce = drive - drag - rolling * (speed >= 0.0 ? 1.0 : -1.0) - braking;
    if (std::abs(speed) < 0.05 && throttle == 0.0 && brake == 0.0) {
        netForce = 0.0;
        state_.speedMps = 0.0;
    }

    state_.longitudinalAccelerationMps2 = netForce / config_.massKg;
    state_.speedMps += state_.longitudinalAccelerationMps2 * dt;
    if (state_.speedMps < 0.0 && throttle == 0.0) {
        state_.speedMps = 0.0;
    }

    const double steerAngle = steering * config_.maxSteerRadians;
    const double safeSpeed = std::max(std::abs(state_.speedMps), 0.1);
    const double yawRate = (state_.speedMps / config_.wheelbaseM) * std::tan(steerAngle);
    state_.yawRadians += yawRate * dt;

    const double headingX = std::sin(state_.yawRadians);
    const double headingZ = std::cos(state_.yawRadians);
    state_.xMeters += headingX * state_.speedMps * dt;
    state_.zMeters += headingZ * state_.speedMps * dt;

    // First-pass lateral response. Tire friction, load transfer, suspension,
    // differential behavior, and drivetrain-specific traction are later modules.
    state_.lateralVelocityMps = std::clamp(
        yawRate * safeSpeed * 0.12, -safeSpeed * 0.8, safeSpeed * 0.8);
}

const VehicleState& VehicleDynamics::state() const noexcept {
    return state_;
}

const VehicleConfig& VehicleDynamics::config() const noexcept {
    return config_;
}

} // namespace apex
