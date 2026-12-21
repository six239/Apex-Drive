using UnityEngine;
using UnityEngine.Events;
public class TransmissionController : MonoBehaviour
{
    public enum Mode{Automatic,Manual} [SerializeField] private Mode mode=Mode.Automatic;
    [SerializeField] private float[] forwardGearRatios={3.2f,2.1f,1.5f,1.15f,.9f,.72f}; [SerializeField] private float reverseRatio=-3f,finalDrive=3.4f,upshiftRpm=6500f,downshiftRpm=2200f;
    [SerializeField] private int currentGear=1; [SerializeField,Range(0,1)] private float throttle; [SerializeField] private float engineRpm=1000f; public UnityEvent<int> OnGearChanged;
    public Mode CurrentMode=>mode; public int CurrentGear=>currentGear; public float EngineRpm=>engineRpm;
    public float GearRatio=>currentGear==-1?reverseRatio*finalDrive:currentGear==0?0:forwardGearRatios[Mathf.Clamp(currentGear-1,0,forwardGearRatios.Length-1)]*finalDrive;
    public void SetThrottle(float v)=>throttle=Mathf.Clamp01(v); public void SetEngineRpm(float v)=>engineRpm=Mathf.Max(0,v);
    public void SetAutomatic(){mode=Mode.Automatic;if(currentGear<=0)SetGear(1);} public void SetManual(){mode=Mode.Manual;if(currentGear<=0)SetGear(1);}
    public void ShiftUp(){if(mode==Mode.Manual)SetGear(Mathf.Clamp(currentGear+1,1,forwardGearRatios.Length));} public void ShiftDown(){if(mode==Mode.Manual)SetGear(Mathf.Clamp(currentGear-1,1,forwardGearRatios.Length));}
    public void SelectReverse(){if(throttle<.05f)SetGear(-1);} public void SelectNeutral()=>SetGear(0); public void SelectDrive(){if(currentGear<=0)SetGear(1);}
    private void Update(){if(mode!=Mode.Automatic||forwardGearRatios==null||forwardGearRatios.Length==0)return;if(currentGear<1)SetGear(1);if(engineRpm>=upshiftRpm&&currentGear<forwardGearRatios.Length)SetGear(currentGear+1);else if(engineRpm<=downshiftRpm&&currentGear>1)SetGear(currentGear-1);}
    private void SetGear(int g){if(currentGear==g)return;currentGear=g;OnGearChanged?.Invoke(g);}
}
