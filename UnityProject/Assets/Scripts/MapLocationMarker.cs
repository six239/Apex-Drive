using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Events;
public class MapLocationMarker : MonoBehaviour
{
    [SerializeField] private Camera mapCamera; [SerializeField] private Collider mapSurface; [SerializeField] private GameObject markerPrefab; [SerializeField] private int maxMarkers=20; [SerializeField] private LayerMask mapLayerMask=~0;
    public UnityEvent<Vector3> OnLocationMarked; private readonly List<GameObject> markers=new(); private bool placingMarker;
    public void ToggleMarkMode()=>placingMarker=!placingMarker; public void BeginMarkMode()=>placingMarker=true; public void CancelMarkMode()=>placingMarker=false;
    public void ClearMarkers(){foreach(var m in markers)if(m)Destroy(m);markers.Clear();}
    private void Update(){if(!placingMarker||!mapCamera||!mapSurface)return;if(Input.touchCount>0){var t=Input.GetTouch(0);if(t.phase==TouchPhase.Ended)TryPlace(t.position);}else if(Input.GetMouseButtonDown(0))TryPlace(Input.mousePosition);}
    private void TryPlace(Vector2 pos){var ray=mapCamera.ScreenPointToRay(pos);if(!Physics.Raycast(ray,out var hit,10000f,mapLayerMask)||hit.collider!=mapSurface)return;if(markers.Count>=maxMarkers){var old=markers[0];markers.RemoveAt(0);if(old)Destroy(old);}if(markerPrefab)markers.Add(Instantiate(markerPrefab,hit.point,Quaternion.identity,mapSurface.transform));OnLocationMarked?.Invoke(hit.point);placingMarker=false;}
}
