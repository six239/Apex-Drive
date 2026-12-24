using UnityEngine;

// Central runtime toggles for optional tire smoke and skid-mark effects.
public sealed class VehicleEffectsSettings : MonoBehaviour
{
    [SerializeField] private ParticleSystem[] tireSmoke;
    [SerializeField] private TrailRenderer[] skidMarks;
    public bool SmokeEnabled { get; private set; } = true;
    public bool SkidMarksEnabled { get; private set; } = true;

    public void SetSmokeEnabled(bool enabled)
    {
        SmokeEnabled = enabled;
        if (tireSmoke == null) return;
        foreach (var effect in tireSmoke)
        {
            if (!effect) continue;
            if (enabled) effect.Play(); else effect.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear);
        }
    }

    public void SetSkidMarksEnabled(bool enabled)
    {
        SkidMarksEnabled = enabled;
        if (skidMarks == null) return;
        foreach (var mark in skidMarks) if (mark) mark.emitting = enabled;
    }
}
