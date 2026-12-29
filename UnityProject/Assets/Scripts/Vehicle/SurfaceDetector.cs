using UnityEngine;

namespace ApexDrive.Vehicle
{
    [RequireComponent(typeof(VehicleController))]
    public sealed class SurfaceDetector : MonoBehaviour
    {
        [Header("References")]
        public VehicleController vehicle;
        public SurfaceProfile defaultSurface;

        [Header("Detection")]
        public LayerMask roadLayers = ~0;

        public SurfaceProfile FrontLeftSurface { get; private set; }
        public SurfaceProfile FrontRightSurface { get; private set; }
        public SurfaceProfile RearLeftSurface { get; private set; }
        public SurfaceProfile RearRightSurface { get; private set; }

        private Rigidbody body;
        private WheelFrictionCurve flForward, flSideways;
        private WheelFrictionCurve frForward, frSideways;
        private WheelFrictionCurve rlForward, rlSideways;
        private WheelFrictionCurve rrForward, rrSideways;

        private void Awake()
        {
            if (vehicle == null) vehicle = GetComponent<VehicleController>();
            body = GetComponent<Rigidbody>();

            CacheFriction(vehicle.frontLeft, out flForward, out flSideways);
            CacheFriction(vehicle.frontRight, out frForward, out frSideways);
            CacheFriction(vehicle.rearLeft, out rlForward, out rlSideways);
            CacheFriction(vehicle.rearRight, out rrForward, out rrSideways);
        }

        private void FixedUpdate()
        {
            FrontLeftSurface = Detect(vehicle.frontLeft);
            FrontRightSurface = Detect(vehicle.frontRight);
            RearLeftSurface = Detect(vehicle.rearLeft);
            RearRightSurface = Detect(vehicle.rearRight);

            Apply(vehicle.frontLeft, FrontLeftSurface, flForward, flSideways);
            Apply(vehicle.frontRight, FrontRightSurface, frForward, frSideways);
            Apply(vehicle.rearLeft, RearLeftSurface, rlForward, rlSideways);
            Apply(vehicle.rearRight, RearRightSurface, rrForward, rrSideways);

            ApplyRollingResistance();
        }

        private SurfaceProfile Detect(WheelCollider wheel)
        {
            if (wheel == null || !wheel.GetGroundHit(out WheelHit hit))
                return defaultSurface;

            if (((1 << hit.collider.gameObject.layer) & roadLayers.value) == 0)
                return defaultSurface;

            SurfaceMarker marker = hit.collider.GetComponent<SurfaceMarker>();
            if (marker == null)
                marker = hit.collider.GetComponentInParent<SurfaceMarker>();

            return marker != null && marker.profile != null
                ? marker.profile : defaultSurface;
        }

        private static void CacheFriction(WheelCollider wheel,
            out WheelFrictionCurve forward, out WheelFrictionCurve sideways)
        {
            forward = wheel != null ? wheel.forwardFriction : new WheelFrictionCurve();
            sideways = wheel != null ? wheel.sidewaysFriction : new WheelFrictionCurve();
        }

        private static void Apply(WheelCollider wheel, SurfaceProfile profile,
            WheelFrictionCurve baseForward, WheelFrictionCurve baseSideways)
        {
            if (wheel == null || profile == null) return;

            WheelFrictionCurve forward = baseForward;
            WheelFrictionCurve sideways = baseSideways;
            forward.stiffness = baseForward.stiffness * profile.forwardGrip;
            sideways.stiffness = baseSideways.stiffness * profile.sidewaysGrip;
            wheel.forwardFriction = forward;
            wheel.sidewaysFriction = sideways;
        }

        private void ApplyRollingResistance()
        {
            if (body == null) return;

            float sum = 0f;
            int count = 0;
            AddResistance(FrontLeftSurface, ref sum, ref count);
            AddResistance(FrontRightSurface, ref sum, ref count);
            AddResistance(RearLeftSurface, ref sum, ref count);
            AddResistance(RearRightSurface, ref sum, ref count);

            if (count == 0) return;
            float resistance = sum / count;
            Vector3 velocity = body.linearVelocity;
            if (velocity.sqrMagnitude > 0.01f)
                body.AddForce(-velocity * resistance, ForceMode.Force);
        }

        private static void AddResistance(SurfaceProfile profile,
            ref float sum, ref int count)
        {
            if (profile == null) return;
            sum += profile.rollingResistance;
            count++;
        }
    }
}
