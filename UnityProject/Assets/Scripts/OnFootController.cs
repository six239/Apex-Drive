using UnityEngine;

[RequireComponent(typeof(CharacterController))]
public class OnFootController : MonoBehaviour
{
    [SerializeField] private Transform cameraTransform;
    [SerializeField] private float walkSpeed = 3.2f, sprintSpeed = 5.8f, rotationSpeed = 12f, gravity = -20f;
    [SerializeField] private Animator animator;
    private CharacterController controller;
    private Vector2 moveInput;
    private bool sprinting, controlsEnabled = true;
    private float verticalVelocity;
    private void Awake(){controller=GetComponent<CharacterController>();if(!cameraTransform&&Camera.main)cameraTransform=Camera.main.transform;}
    public void SetMoveInput(Vector2 value)=>moveInput=Vector2.ClampMagnitude(value,1f);
    public void SetMoveInputXY(float x,float y)=>SetMoveInput(new Vector2(x,y));
    public void SetSprinting(bool value)=>sprinting=value;
    public void SetControlsEnabled(bool value){controlsEnabled=value;if(!value){moveInput=Vector2.zero;sprinting=false;}}
    private void Update(){if(!controlsEnabled)return;Vector3 f=cameraTransform?cameraTransform.forward:transform.forward,r=cameraTransform?cameraTransform.right:transform.right;f.y=0;r.y=0;f.Normalize();r.Normalize();Vector3 move=f*moveInput.y+r*moveInput.x;if(move.sqrMagnitude>.01f)transform.rotation=Quaternion.Slerp(transform.rotation,Quaternion.LookRotation(move),rotationSpeed*Time.deltaTime);if(controller.isGrounded&&verticalVelocity<0)verticalVelocity=-2;verticalVelocity+=gravity*Time.deltaTime;Vector3 v=move.normalized*(sprinting?sprintSpeed:walkSpeed);v.y=verticalVelocity;controller.Move(v*Time.deltaTime);if(animator){animator.SetFloat("MoveSpeed",moveInput.magnitude*(sprinting?2:1));animator.SetBool("IsSprinting",sprinting&&moveInput.sqrMagnitude>.01f);}}
}
