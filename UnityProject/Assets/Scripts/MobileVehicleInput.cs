using UnityEngine;

// Connect Unity UI button/joystick callbacks to the vehicle controller.
public sealed class MobileVehicleInput : MonoBehaviour
{
    [SerializeField] private VehiclePhysicsController vehicle;
    public void Steering(float value) { if (vehicle) vehicle.SetSteering(value); }
    public void Throttle(float value) { if (vehicle) vehicle.SetThrottle(value); }
    public void Brake(float value) { if (vehicle) vehicle.SetBrake(value); }
    public void Handbrake(float value) { if (vehicle) vehicle.SetHandbrake(value); }
    public void ClearInputs()
    {
        if (!vehicle) return;
        vehicle.SetSteering(0f); vehicle.SetThrottle(0f);
        vehicle.SetBrake(0f); vehicle.SetHandbrake(0f);
    }
}
