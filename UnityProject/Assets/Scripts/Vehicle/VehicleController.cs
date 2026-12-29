using UnityEngine;

namespace ApexDrive.Vehicle
{
    public enum DriveType { FWD, RWD, AWD }
    public enum GearboxMode { Automatic, Manual }

    [RequireComponent(typeof(Rigidbody))]
    public sealed class VehicleController : MonoBehaviour
    {
        [Header("Wheel Colliders")]
        public WheelCollider frontLeft, frontRight, rearLeft, rearRight;

        [Header("Wheel Visuals")]
        public Transform frontLeftMesh, frontRightMesh, rearLeftMesh, rearRightMesh;

        [Header("Drivetrain")]
        public DriveType driveType = DriveType.RWD;
        public GearboxMode gearboxMode = GearboxMode.Automatic;
        [Min(1f)] public float maxEngineTorque = 480f;
        [Min(1000f)] public float maxEngineRPM = 7500f;
        [Min(500f)] public float idleRPM = 900f;
        [Min(0.1f)] public float finalDriveRatio = 3.7f;
        [Min(0f)] public float reverseTorque = 180f;
        public float[] gearRatios = { 3.2f, 2.1f, 1.5f, 1.15f, 0.92f, 0.76f };

        [Header("Steering")]
        [Range(5f, 50f)] public float maxSteerAngle = 32f;
        [Range(2f, 25f)] public float highSpeedSteerAngle = 9f;
        [Min(0.1f)] public float steeringResponse = 5f;
        [Min(20f)] public float steeringFadeSpeedKmh = 180f;

        [Header("Braking")]
        [Min(0f)] public float brakeTorque = 3500f;
        [Min(0f)] public float handbrakeTorque = 5500f;

        [Header("Assists")]
        [Range(0f, 1f)] public float tractionControl = 0.35f;
        [Min(0f)] public float downforce = 35f;

        [Header("Nitro")]
        [Min(0f)] public float nitroForce = 4500f;
        [Min(0.1f)] public float nitroCapacity = 5f;
        [Min(0f)] public float nitroDrainRate = 1f;
        [Min(0f)] public float nitroRechargeRate = 0.2f;

        [Header("Runtime Telemetry")]
        [SerializeField] private float speedKmh;
        [SerializeField] private float engineRPM;
        [SerializeField] private int currentGear = 1;
        [SerializeField] private float nitroAmount;
        public float SpeedKmh => speedKmh;
        public float EngineRPM => engineRPM;
        public int CurrentGear => currentGear;
        public float NitroAmount => nitroAmount;
        public bool IsGrounded { get; private set; }

        private Rigidbody body;
        private float throttleInput, steeringInput, brakeInput, handbrakeInput;
        private bool nitroRequested, shiftUpRequested, shiftDownRequested;
        private float smoothedSteer;

        private void Awake()
        {
            body = GetComponent<Rigidbody>();
            body.interpolation = RigidbodyInterpolation.Interpolate;
            body.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic;
            body.centerOfMass += Vector3.down * 0.35f;
            nitroAmount = nitroCapacity;
            engineRPM = idleRPM;
            ValidateSetup();
        }

        private void Update()
        {
            speedKmh = body.linearVelocity.magnitude * 3.6f;
            UpdateWheelVisuals();
            UpdateGearbox();
            UpdateEngineRPM();
        }

        private void FixedUpdate()
        {
            IsGrounded = AnyWheelGrounded();
            ApplySteering();
            ApplyDriveTorque();
            ApplyBrakes();
            ApplyDownforce();
            ApplyNitro();
        }

        // These methods are intended for UI buttons, a mobile input adapter,
        // keyboard controls, or a gamepad adapter.
        public void SetThrottle(float value) => throttleInput = Mathf.Clamp01(value);
        public void SetSteering(float value) => steeringInput = Mathf.Clamp(value, -1f, 1f);
        public void SetBrake(float value) => brakeInput = Mathf.Clamp01(value);
        public void SetHandbrake(float value) => handbrakeInput = Mathf.Clamp01(value);
        public void SetNitro(bool active) => nitroRequested = active;
        public void ShiftUp() => shiftUpRequested = true;
        public void ShiftDown() => shiftDownRequested = true;
        public void SetDriveType(DriveType value) => driveType = value;

        public void SetReverse(bool reverse)
        {
            if (reverse && speedKmh < 5f) currentGear = 0;
            else if (!reverse && currentGear == 0) currentGear = 1;
        }

        private void ApplySteering()
        {
            float speedFactor = Mathf.InverseLerp(0f, steeringFadeSpeedKmh, speedKmh);
            float limit = Mathf.Lerp(maxSteerAngle, highSpeedSteerAngle, speedFactor);
            float target = steeringInput * limit;
            smoothedSteer = Mathf.Lerp(smoothedSteer, target,
                1f - Mathf.Exp(-steeringResponse * Time.fixedDeltaTime));

            if (frontLeft != null) frontLeft.steerAngle = smoothedSteer;
            if (frontRight != null) frontRight.steerAngle = smoothedSteer;
        }

        private void ApplyDriveTorque()
        {
            float torque;
            if (currentGear == 0)
                torque = -reverseTorque * throttleInput;
            else
            {
                int index = Mathf.Clamp(currentGear - 1, 0, gearRatios.Length - 1);
                float ratio = gearRatios.Length > 0 ? gearRatios[index] : 1f;
                torque = maxEngineTorque * throttleInput * ratio * finalDriveRatio;
            }

            float front = 0f, rear = 0f;
            switch (driveType)
            {
                case DriveType.FWD: front = torque * 0.5f; break;
                case DriveType.RWD: rear = torque * 0.5f; break;
                case DriveType.AWD: front = torque * 0.25f; rear = torque * 0.25f; break;
            }

            ApplyWheelTorque(frontLeft, front);
            ApplyWheelTorque(frontRight, front);
            ApplyWheelTorque(rearLeft, rear);
            ApplyWheelTorque(rearRight, rear);
        }

        private void ApplyWheelTorque(WheelCollider wheel, float torque)
        {
            if (wheel == null) return;
            float wheelSurfaceSpeed = Mathf.Abs(wheel.rpm) * 2f * Mathf.PI *
                wheel.radius / 60f;
            float vehicleSpeed = body.linearVelocity.magnitude;
            float slipProxy = Mathf.Abs(wheelSurfaceSpeed - vehicleSpeed);
            float gripFactor = Mathf.Clamp01(1f - slipProxy * tractionControl * 0.08f);
            wheel.motorTorque = torque * gripFactor;
        }

        private void ApplyBrakes()
        {
            float serviceBrake = brakeInput * brakeTorque;
            if (frontLeft != null) frontLeft.brakeTorque = serviceBrake;
            if (frontRight != null) frontRight.brakeTorque = serviceBrake;
            if (rearLeft != null) rearLeft.brakeTorque = serviceBrake +
                handbrakeInput * handbrakeTorque;
            if (rearRight != null) rearRight.brakeTorque = serviceBrake +
                handbrakeInput * handbrakeTorque;
        }

        private void ApplyDownforce()
        {
            if (IsGrounded)
                body.AddForce(-transform.up * downforce * body.linearVelocity.magnitude,
                    ForceMode.Force);
        }

        private void ApplyNitro()
        {
            bool active = nitroRequested && nitroAmount > 0f &&
                throttleInput > 0.1f && IsGrounded && currentGear != 0;

            if (active)
            {
                body.AddForce(transform.forward * nitroForce, ForceMode.Force);
                nitroAmount = Mathf.Max(0f,
                    nitroAmount - nitroDrainRate * Time.fixedDeltaTime);
            }
            else
            {
                nitroAmount = Mathf.Min(nitroCapacity,
                    nitroAmount + nitroRechargeRate * Time.fixedDeltaTime);
            }
        }

        private void UpdateGearbox()
        {
            int maxGear = Mathf.Max(1, gearRatios.Length);
            if (gearboxMode == GearboxMode.Automatic)
            {
                if (currentGear == 0)
                {
                    if (throttleInput > 0.05f && speedKmh > 3f)
                        currentGear = 1;
                    return;
                }

                if (engineRPM > maxEngineRPM * 0.88f && currentGear < maxGear)
                    currentGear++;
                else if (engineRPM < maxEngineRPM * 0.32f && currentGear > 1)
                    currentGear--;
            }
            else
            {
                if (shiftUpRequested && currentGear >= 1 && currentGear < maxGear)
                    currentGear++;
                if (shiftDownRequested && currentGear > 1)
                    currentGear--;
            }

            shiftUpRequested = false;
            shiftDownRequested = false;
        }

        private void UpdateEngineRPM()
        {
            float averageWheelRpm = 0f;
            int count = 0;
            WheelCollider[] wheels = { frontLeft, frontRight, rearLeft, rearRight };
            foreach (WheelCollider wheel in wheels)
            {
                if (wheel == null) continue;
                averageWheelRpm += Mathf.Abs(wheel.rpm);
                count++;
            }
            if (count > 0) averageWheelRpm /= count;

            float ratio = currentGear == 0 ? 3f :
                (gearRatios.Length > 0
                    ? gearRatios[Mathf.Clamp(currentGear - 1, 0, gearRatios.Length - 1)]
                    : 1f);

            float coupledRPM = averageWheelRpm * ratio * finalDriveRatio;
            float freeRPM = Mathf.Lerp(idleRPM, maxEngineRPM, throttleInput);
            float targetRPM = Mathf.Max(idleRPM, Mathf.Lerp(coupledRPM, freeRPM, 0.2f));
            engineRPM = Mathf.Clamp(Mathf.Lerp(engineRPM, targetRPM,
                1f - Mathf.Exp(-5f * Time.deltaTime)), idleRPM, maxEngineRPM);
        }

        private bool AnyWheelGrounded()
        {
            return (frontLeft != null && frontLeft.isGrounded) ||
                   (frontRight != null && frontRight.isGrounded) ||
                   (rearLeft != null && rearLeft.isGrounded) ||
                   (rearRight != null && rearRight.isGrounded);
        }

        private void UpdateWheelVisuals()
        {
            UpdateWheelVisual(frontLeft, frontLeftMesh);
            UpdateWheelVisual(frontRight, frontRightMesh);
            UpdateWheelVisual(rearLeft, rearLeftMesh);
            UpdateWheelVisual(rearRight, rearRightMesh);
        }

        private static void UpdateWheelVisual(WheelCollider wheel, Transform mesh)
        {
            if (wheel == null || mesh == null) return;
            wheel.GetWorldPose(out Vector3 position, out Quaternion rotation);
            mesh.SetPositionAndRotation(position, rotation);
        }

        private void ValidateSetup()
        {
            if (gearRatios == null || gearRatios.Length == 0)
                gearRatios = new[] { 3.2f, 2.1f, 1.5f, 1.15f, 0.92f, 0.76f };
            if (frontLeft == null || frontRight == null ||
                rearLeft == null || rearRight == null)
                Debug.LogWarning("Apex Drive: Assign all four WheelColliders.", this);
        }
    }
}
