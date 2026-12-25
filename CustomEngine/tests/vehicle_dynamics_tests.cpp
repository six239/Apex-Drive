#include "apex/vehicle_dynamics.hpp"

#include <cmath>
#include <cstdlib>
#include <iostream>

namespace {
void require(bool condition, const char* message) {
    if (!condition) {
        std::cerr << "FAIL: " << message << '\n';
        std::exit(1);
    }
}
}

int main() {
    apex::VehicleDynamics car;
    car.step({1.0, 0.0, 0.0}, 1.0);
    require(car.state().speedMps > 0.0, "throttle should accelerate");
    require(std::isfinite(car.state().speedMps), "speed should remain finite");

    const double beforeBrake = car.state().speedMps;
    car.step({0.0, 1.0, 0.0}, 0.05);
    require(car.state().speedMps < beforeBrake, "brake should reduce speed");

    car.reset();
    car.step({0.5, 0.0, 0.8}, 0.05);
    require(std::abs(car.state().yawRadians) > 0.0, "steering should change heading");

    const double beforeInvalidStep = car.state().speedMps;
    car.step({1.0, 0.0, 0.0}, -1.0);
    require(car.state().speedMps == beforeInvalidStep, "invalid timestep should be ignored");

    std::cout << "Apex Drive core tests passed\n";
    return 0;
}
