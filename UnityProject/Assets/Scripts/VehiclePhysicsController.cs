using UnityEngine;

// WheelCollider-based mobile vehicle foundation. Assign wheel colliders and visual meshes in the Inspector.
[RequireComponent(typeof(Rigidbody))]
public sealed class VehiclePhysicsController : MonoBehaviour
{
    public enum DriveLayout { FWD, RWD, AWD, FourWD }
    [System.Serializable] public class Wheel
    {
        public WheelCollider collider;
        public Transform visual;
        public bool steering;
        public bool handbrake;
    }

    [Header("Wheels")]
    [SerializeField] private Wheel[] wheels;
    [SerializeField] private DriveLayout driveLayout = DriveLayout.RWD;
    [Header("Powertrain")]
    [SerializeField] private TransmissionController transmission;
    [SerializeField, Min(100f)] private float peakTorque = 420f;
    [SerializeField, Min(100f)] private float idleRpm = 900f;
    [SerializeField, Min(1000f)] private float redlineRpm = 7200f;
    [SerializeField, Range(0f, 1f)] private float throttle;
    [SerializeField, Range(0f, 1f)] private float brake;
    [SerializeField, Range(0f, 1f)] private float handbrake;
    [Header("Handling")]
    [SerializeField] private float maxSteerAngle = 32f;
    [SerializeField] private float highSpeedSteerFactor = 0.45f;
    [SerializeField] private float serviceBrakeTorque = 3200f;
    [SerializeField] private float handbrakeTorque = 5200f;
    [SerializeField] private float downforce = 35f;
    [SerializeField] private float aeroDrag = 0.32f;

    private Rigidbody body;
    private float steer;
    public float SpeedKph => body ? body.linearVelocity.magnitude * 3.6f : 0f;
    public float EngineRpm { get; private set; }

    private void Awake()
    {
        body = GetComponent<Rigidbody>();
        body.centerOfMass += Vector3.down * 0.35f;
        if (!transmission) transmission = GetComponent<TransmissionController>();
        EngineRpm = idleRpm;
    }

    public void SetThrottle(float value) => throttle = Mathf.Clamp01(value);
    public void SetBrake(float value) => brake = Mathf.Clamp01(value);
    public void SetHandbrake(float value) => handbrake = Mathf.Clamp01(value);
    public void SetSteering(float value) => steer = Mathf.Clamp(value, -1f, 1f);

    private void FixedUpdate()
    {
        if (wheels == null || wheels.Length == 0) return;
        float speedFactor = Mathf.Clamp01(SpeedKph / 220f);
        float steerAngle = steer * maxSteerAngle * Mathf.Lerp(1f, highSpeedSteerFactor, speedFactor);
        float wheelRpm = 0f; int drivenCount = 0;

        foreach (var wheel in wheels)
        {
            if (wheel == null || !wheel.collider) continue;
            if (wheel.steering) wheel.collider.steerAngle = steerAngle;
            if (wheel.collider.isGrounded) wheelRpm += Mathf.Abs(wheel.collider.rpm);
            if (IsDriven(wheel)) drivenCount++;
        }

        wheelRpm = wheels.Length > 0 ? wheelRpm / wheels.Length : 0f;
        float ratio = transmission ? transmission.GearRatio : 3.2f;
        EngineRpm = Mathf.Clamp(Mathf.Max(idleRpm, wheelRpm * Mathf.Abs(ratio) * 0.72f), idleRpm, redlineRpm);
        if (transmission) transmission.SetEngineRpm(EngineRpm);

        float rpmBand = Mathf.InverseLerp(idleRpm, redlineRpm, EngineRpm);
        float torqueFactor = Mathf.Lerp(0.78f, 1.0f, Mathf.Sin(rpmBand * Mathf.PI));
        float driveTorque = peakTorque * torqueFactor * throttle * ratio;
        if (transmission && transmission.CurrentGear == 0) driveTorque = 0f;
        if (transmission && transmission.CurrentGear == -1) driveTorque = -peakTorque * throttle * Mathf.Abs(ratio) * torqueFactor;
        float perWheelTorque = drivenCount > 0 ? driveTorque / drivenCount : 0f;

        foreach (var wheel in wheels)
        {
            if (wheel == null || !wheel.collider) continue;
            wheel.collider.motorTorque = IsDriven(wheel) ? perWheelTorque : 0f;
            float brakeTorque = brake * serviceBrakeTorque;
            if (wheel.handbrake) brakeTorque += handbrake * handbrakeTorque;
            wheel.collider.brakeTorque = brakeTorque;
            if (wheel.visual)
            {
                wheel.collider.GetWorldPose(out var position, out var rotation);
                wheel.visual.SetPositionAndRotation(position, rotation);
            }
        }

        Vector3 velocity = body.linearVelocity;
        body.AddForce(-velocity * velocity.magnitude * aeroDrag, ForceMode.Force);
        body.AddForce(-transform.up * downforce * velocity.sqrMagnitude, ForceMode.Force);
    }

    private bool IsDriven(Wheel wheel)
    {
        bool front = wheel.steering;
        return driveLayout == DriveLayout.AWD || driveLayout == DriveLayout.FourWD ||
               (driveLayout == DriveLayout.FWD && front) || (driveLayout == DriveLayout.RWD && !front);
    }
}
