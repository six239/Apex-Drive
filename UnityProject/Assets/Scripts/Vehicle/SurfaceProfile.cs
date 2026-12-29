using UnityEngine;

namespace ApexDrive.Vehicle
{
    public enum RoadSurface
    {
        Asphalt,
        WetAsphalt,
        Gravel,
        Dirt,
        Grass,
        Sand,
        Snow
    }

    [CreateAssetMenu(fileName = "SurfaceProfile",
        menuName = "Apex Drive/Vehicle/Surface Profile")]
    public sealed class SurfaceProfile : ScriptableObject
    {
        public RoadSurface surfaceType = RoadSurface.Asphalt;

        [Header("Grip Multipliers")]
        [Min(0.1f)] public float forwardGrip = 1f;
        [Min(0.1f)] public float sidewaysGrip = 1f;

        [Header("Rolling Resistance")]
        [Min(0f)] public float rollingResistance = 0.02f;

        [Header("Optional Effects")]
        public GameObject particlePrefab;
        public AudioClip rollingAudio;

        [Header("Suspension Feel")]
        [Min(0.1f)] public float suspensionMultiplier = 1f;
    }
}
