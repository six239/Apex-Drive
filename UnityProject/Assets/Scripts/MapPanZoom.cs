using UnityEngine;

// Touch/mouse pan and zoom for a top-down map camera.
public sealed class MapPanZoom : MonoBehaviour
{
    [SerializeField] private Camera mapCamera;
    [SerializeField] private float dragSensitivity = 0.8f;
    [SerializeField] private float zoomSpeed = 5f;
    [SerializeField] private float minHeight = 15f;
    [SerializeField] private float maxHeight = 600f;
    private Vector2 lastPointer;
    private bool dragging;

    private void Awake() { if (!mapCamera) mapCamera = GetComponent<Camera>(); }

    private void Update()
    {
        if (!mapCamera) return;
        if (Input.touchCount == 1)
        {
            Touch t = Input.GetTouch(0);
            if (t.phase == TouchPhase.Began) { lastPointer = t.position; dragging = true; }
            else if (t.phase == TouchPhase.Moved && dragging) { Pan(t.position - lastPointer); lastPointer = t.position; }
        }
        else if (Input.touchCount >= 2)
        {
            Touch a = Input.GetTouch(0), b = Input.GetTouch(1);
            Vector2 oldA = a.position - a.deltaPosition, oldB = b.position - b.deltaPosition;
            float oldDistance = Vector2.Distance(oldA, oldB);
            float newDistance = Vector2.Distance(a.position, b.position);
            Zoom((oldDistance - newDistance) * 0.02f);
            dragging = false;
        }
        else
        {
            if (Input.GetMouseButtonDown(0)) { lastPointer = Input.mousePosition; dragging = true; }
            if (Input.GetMouseButton(0) && dragging) { Vector2 p = Input.mousePosition; Pan(p - lastPointer); lastPointer = p; }
            if (Input.GetMouseButtonUp(0)) dragging = false;
            Zoom(-Input.mouseScrollDelta.y * zoomSpeed);
        }
    }

    private void Pan(Vector2 delta)
    {
        Vector3 right = mapCamera.transform.right; right.y = 0f; right.Normalize();
        Vector3 forward = mapCamera.transform.up; forward.y = 0f; forward.Normalize();
        mapCamera.transform.position -= (right * delta.x + forward * delta.y) * dragSensitivity;
    }

    private void Zoom(float amount)
    {
        Vector3 p = mapCamera.transform.position;
        p.y = Mathf.Clamp(p.y + amount * zoomSpeed, minHeight, maxHeight);
        mapCamera.transform.position = p;
    }
}
