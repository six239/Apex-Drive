using UnityEngine;

// Handles the player state transition between walking and driving.
// Driving and on-foot UI roots are deliberately mutually exclusive.
public sealed class VehicleSeatInteraction : MonoBehaviour
{
    [SerializeField] private Transform driverSeat;
    [SerializeField] private Transform exitPoint;
    [SerializeField] private OnFootController playerController;
    [SerializeField] private CharacterController characterController;
    [SerializeField] private GameObject onFootControls;
    [SerializeField] private GameObject drivingControls;
    [SerializeField] private Camera playerCamera;
    [SerializeField] private Camera vehicleCamera;
    [SerializeField] private VehiclePhysicsController vehicle;
    private bool occupied;

    public bool IsOccupied => occupied;

    public void EnterVehicle()
    {
        if (occupied || !driverSeat || !playerController || !characterController) return;
        occupied = true;
        playerController.SetControlsEnabled(false);
        characterController.enabled = false;
        playerController.transform.SetPositionAndRotation(driverSeat.position, driverSeat.rotation);
        playerController.transform.SetParent(driverSeat, true);
        if (onFootControls) onFootControls.SetActive(false);
        if (drivingControls) drivingControls.SetActive(true);
        if (playerCamera) playerCamera.enabled = false;
        if (vehicleCamera) vehicleCamera.enabled = true;
    }

    public void ExitVehicle()
    {
        if (!occupied || !playerController || !characterController) return;
        occupied = false;
        playerController.transform.SetParent(null, true);
        if (exitPoint) playerController.transform.SetPositionAndRotation(exitPoint.position, exitPoint.rotation);
        characterController.enabled = true;
        playerController.SetControlsEnabled(true);
        if (onFootControls) onFootControls.SetActive(true);
        if (drivingControls) drivingControls.SetActive(false);
        if (playerCamera) playerCamera.enabled = true;
        if (vehicleCamera) vehicleCamera.enabled = false;
        if (vehicle) { vehicle.SetThrottle(0f); vehicle.SetBrake(0f); vehicle.SetHandbrake(1f); }
    }
}
