import * as THREE from 'three';

// -------------------- Vehicle catalogue and tuning constants --------------------
// Values are engineering-style starting points, not homologation data for real cars.
const CARS = [
  {name:"Audi R8 V10-inspired",make:"Audi",mass:1580,power:397,peak:8250,redline:8700,drag:.34,area:2.05,downforce:1.15,wheelbase:2.65,track:1.64,lf:1.14,grip:1.04,gears:[3.13,2.59,1.81,1.52,1.28,1.07,.89],final:3.44,color:0xd6dce4},
  {name:"Mercedes AMG GT-inspired",make:"Mercedes",mass:1645,power:430,peak:6500,redline:7200,drag:.36,area:2.08,downforce:1.35,wheelbase:2.63,track:1.68,lf:1.12,grip:1.08,gears:[3.4,2.25,1.64,1.27,1.0,.83],final:3.27,color:0x9b1728},
  {name:"BMW M4-inspired",make:"BMW",mass:1730,power:375,peak:6250,redline:7200,drag:.34,area:2.15,downforce:1.1,wheelbase:2.86,track:1.62,lf:1.25,grip:1.06,gears:[4.11,2.32,1.54,1.18,1,.85],final:3.15,color:0x2765a8},
  {name:"Koenigsegg Jesko-inspired",make:"Koenigsegg",mass:1420,power:955,peak:7800,redline:8500,drag:.29,area:1.95,downforce:3.2,wheelbase:2.70,track:1.68,lf:1.18,grip:1.22,gears:[2.8,2.1,1.65,1.32,1.08,.9],final:2.85,color:0xe8e4d4},
  {name:"Maserati MC20-inspired",make:"Maserati",mass:1500,power:463,peak:7500,redline:8000,drag:.32,area:2.0,downforce:1.45,wheelbase:2.70,track:1.65,lf:1.16,grip:1.12,gears:[3.13,2.05,1.59,1.24,1,.83],final:3.45,color:0x287b75},
  {name:"Ferrari 488-inspired",make:"Ferrari",mass:1475,power:492,peak:8000,redline:8500,drag:.33,area:2.0,downforce:1.8,wheelbase:2.65,track:1.67,lf:1.15,grip:1.17,gears:[3.08,2.19,1.63,1.29,1.03,.84],final:3.44,color:0xc31d22},
  {name:"Porsche 911-inspired",make:"Porsche",mass:1515,power:331,peak:6500,redline:7400,drag:.29,area:2.0,downforce:1.45,wheelbase:2.45,track:1.59,lf:1.05,grip:1.16,gears:[3.75,2.38,1.72,1.34,1.08,.88],final:3.02,color:0xd6c8a3},
  {name:"Subaru WRX STI-inspired",make:"Subaru",drive:"AWD",mass:1535,power:221,peak:6000,redline:6800,drag:.36,area:2.15,downforce:.65,wheelbase:2.65,track:1.53,lf:1.13,grip:1.02,gears:[3.64,2.24,1.52,1.14,.83,.67],final:3.9,color:0x2354b7},
  {name:"Mitsubishi Evo-inspired",make:"Mitsubishi",drive:"AWD",mass:1560,power:217,peak:6500,redline:7000,drag:.36,area:2.12,downforce:.7,wheelbase:2.65,track:1.51,lf:1.13,grip:1.04,gears:[3.79,2.36,1.69,1.2,.91,.72],final:4.53,color:0x777d88},
  {name:"Toyota GR Supra-inspired",make:"Toyota",mass:1495,power:285,peak:5800,redline:7000,drag:.32,area:2.05,downforce:.95,wheelbase:2.47,track:1.59,lf:1.06,grip:1.08,gears:[5.25,3.36,2.17,1.72,1.32,1,.82],final:3.15,color:0xe0a12b},
  {name:"Nissan GT-R-inspired",make:"Nissan",drive:"AWD",mass:1740,power:419,peak:6400,redline:7000,drag:.32,area:2.15,downforce:1.35,wheelbase:2.78,track:1.60,lf:1.2,grip:1.13,gears:[4.06,2.30,1.59,1.21,1,.86],final:3.70,color:0x4b5260},
  {name:"Mazda RX-7-inspired",make:"Mazda",mass:1280,power:206,peak:7000,redline:8000,drag:.31,area:1.95,downforce:.8,wheelbase:2.43,track:1.46,lf:1.02,grip:1.03,gears:[3.48,2.02,1.39,1,.76],final:4.1,color:0xb32429},
  {name:"Lexus LFA-inspired",make:"Lexus",mass:1480,power:412,peak:8700,redline:9000,drag:.31,area:2.0,downforce:1.4,wheelbase:2.60,track:1.58,lf:1.12,grip:1.13,gears:[3.23,2.19,1.61,1.23,1,.8],final:3.13,color:0xddd9cc},
  {name:"Jeep Trackhawk-inspired",make:"Jeep",drive:"AWD",mass:2350,power:527,peak:6000,redline:6500,drag:.42,area:2.75,downforce:.35,wheelbase:2.92,track:1.67,lf:1.27,grip:.91,gears:[4.71,3.14,2.1,1.67,1.28,1,.84],final:3.7,color:0x54644c},
  {name:"Range Rover Sport-inspired",make:"Range Rover",drive:"AWD",mass:2240,power:390,peak:5500,redline:6500,drag:.39,area:2.65,downforce:.4,wheelbase:2.92,track:1.68,lf:1.28,grip:.9,gears:[4.17,2.68,1.8,1.39,1, .83],final:3.3,color:0x323d48},
  {name:"Opel GT-inspired",make:"Opel",mass:1370,power:221,peak:5900,redline:6800,drag:.33,area:1.98,downforce:.7,wheelbase:2.60,track:1.55,lf:1.1,grip:1.0,gears:[3.82,2.05,1.36,1.03,.82],final:3.55,color:0x9b9d9e}
];
const G=9.81, DT=1/120, AIR=1.225, CG=.52, TIRE_C=88000, BRAKE_MAX=12500;
const SURFACES={dry:{mu:1.12,rolling:.014},wet:{mu:.72,rolling:.019},gravel:{mu:.58,rolling:.035}};

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const fmt=t=>{const m=Math.floor(t/60),s=(t%60).toFixed(3).padStart(6,"0");return String(m).padStart(2,"0")+":"+s};

class Vehicle {
  constructor(spec,scene,player=false,index=0){
    this.spec=spec;this.player=player;this.index=index;this.mass=spec.mass;this.wb=spec.wheelbase;this.lf=spec.lf;this.lr=this.wb-this.lf;
    this.x=0;this.z=0;this.yaw=0;this.vx=0;this.vz=0;this.r=0;this.steer=0;this.throttle=0;this.brake=0;this.handbrake=0;this.gear=1;this.rpm=900;this.damage=0;this.progress=0;this.lap=0;this.finished=false;this.finishTime=0;this.susp=[0,0,0,0];this.suspV=[0,0,0,0];this.wheelOmega=[0,0,0,0];this.wheelSlipRatio=[0,0,0,0];this.lastAx=0;this.lastAy=0;this.surface=SURFACES.dry;
    this.group=new THREE.Group();this.body=new THREE.Group();this.group.add(this.body);this.buildMesh(scene);
  }
  buildMesh(scene){
    const s=this.spec, paint=new THREE.MeshStandardMaterial({color:s.color,metalness:.48,roughness:.24}), glass=new THREE.MeshPhysicalMaterial({color:0x142332,metalness:.22,roughness:.12,clearcoat:1,clearcoatRoughness:.08}), rubber=new THREE.MeshStandardMaterial({color:0x090b0e,roughness:.94}), alloy=new THREE.MeshStandardMaterial({color:0xc5ced8,metalness:.9,roughness:.2}), lamp=new THREE.MeshStandardMaterial({color:0xdff5ff,emissive:0x8dbbff,emissiveIntensity:2.1});
    const box=(w,h,d,mat,x,y,z,group=this.body)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;group.add(m);return m;};
    // Procedural 3D body shell: dimensions and roof/bonnet proportions vary per catalogue entry.
    const length=s.wb+1.25,width=s.track+.24;
    box(width,.38,length,paint,0,.55,0);
    box(width*.94,.17,length*.34,paint,0,.76,-length*.27);
    const cabin=box(width*.76,.46,length*.37,glass,0,.96,.02);
    cabin.scale.z=s.make==="Porsche"?.9:1;
    box(width*.8,.15,length*.22,paint,0,.75,length*.27);
    box(width*.70,.12,length*.16,paint,0,1.19,-.015);
    for(const side of [-1,1])box(.10,.20,length*.70,paint,side*(width*.46),.48,0);
    box(width*.94,.1,.17,paint,0,.55,length*.5);
    box(width*.88,.1,.16,paint,0,.55,-length*.5);
    // Sculpted glass, bumpers, grille, mirrors and aero details.
    const dark=new THREE.MeshStandardMaterial({color:0x111820,metalness:.35,roughness:.35});
    const trim=new THREE.MeshStandardMaterial({color:0x252b33,metalness:.72,roughness:.3});
    const redLamp=new THREE.MeshStandardMaterial({color:0xff263d,emissive:0x8d0012,emissiveIntensity:1.1});
    box(width*.66,.055,.055,lamp,-width*.27,.66,length*.48);box(width*.66,.055,.055,lamp,width*.27,.66,length*.48);
    box(width*.56,.065,.035,redLamp,0,.66,-length*.5-.02);box(width*.42,.13,.12,dark,0,.57,length*.505);
    box(width*.78,.09,.13,trim,0,.36,-length*.48);
    const wind=box(width*.68,.29,.035,glass,0,.91,length*.19);wind.rotation.x=-.58;
    const rearGlass=box(width*.66,.27,.035,glass,0,.91,-length*.18);rearGlass.rotation.x=.58;
    box(width*.72,.11,length*.19,paint,0,1.12,-.01);box(width*.9,.09,.16,dark,0,.36,length*.47);
    box(width*.84,.1,.13,trim,0,.34,-length*.49);
    for(const side of [-1,1]){box(.045,.08,.28,paint,side*width*.49,.8,.02);box(.045,.035,.18,glass,side*width*.505,.91,.02);const exhaust=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,.11,8),alloy);exhaust.rotation.x=Math.PI/2;exhaust.position.set(side*width*.25,.3,-length*.51);this.body.add(exhaust);}
    if(s.downforce>.9){box(width*.72,.055,.42,paint,0,1.13,-length*.47);box(.055,.25,.08,paint,-width*.31,1.0,-length*.47);box(.055,.25,.08,paint,width*.31,1.0,-length*.47);}
    this.brakeLamp=redLamp;this.wheels=[];
    for(const z of [this.wb*.39,-this.wb*.39])for(const x of [-s.track/2,s.track/2]){
      const wheel=new THREE.Group();wheel.position.set(x,.34,z);this.group.add(wheel);
      const tire=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.22,18),rubber);tire.rotation.z=Math.PI/2;tire.castShadow=true;wheel.add(tire);
      const rim=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.225,16),alloy);rim.rotation.z=Math.PI/2;wheel.add(rim);
      const disc=new THREE.Mesh(new THREE.CylinderGeometry(.145,.145,.23,16),trim);disc.rotation.z=Math.PI/2;wheel.add(disc);
      const hub=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.24,12),dark);hub.rotation.z=Math.PI/2;wheel.add(hub);
      for(let spoke=0;spoke<5;spoke++){const bar=new THREE.Mesh(new THREE.BoxGeometry(.025,.025,.29),alloy);bar.position.x=.118;bar.rotation.x=spoke*Math.PI/5;wheel.add(bar);}
      this.wheels.push({mesh:wheel,x,z,front:z>0});
    }
    scene.add(this.group);
  }
  drivenWheelIndices(){const d=this.spec.drive||"RWD";return d==="AWD"?[0,1,2,3]:d==="FWD"?[0,1]:[2,3];}
  torqueAt(rpm){
    const s=this.spec, n=rpm/s.peak;
    // Smooth naturally aspirated/turbo-like curve, normalized to catalogue peak power.
    const shape=clamp(.58+.58*n-.28*n*n,.48,1.04);
    const omega=Math.max(1,rpm*2*Math.PI/60);
    return s.power*1000/omega*shape;
  }
  shift(dt){
    const s=this.spec, ratio=s.gears[this.gear-1]||s.gears[0], driven=this.drivenWheelIndices(), avg=driven.reduce((n,i)=>n+Math.abs(this.wheelOmega[i]),0)/Math.max(1,driven.length), wheelRpm=avg*60/(2*Math.PI)*ratio*s.final;
    this.rpm=clamp(Math.max(900,wheelRpm),900,s.redline+350);
    if(this.rpm>s.redline*.985&&this.gear<s.gears.length)this.gear++;
    else if(this.rpm<2500&&this.gear>1&&this.throttle<.7)this.gear--;
  }
  step(dt,input,track,surface){
    this.surface=surface;const s=this.spec, v=Math.hypot(this.vx,this.vz), speed=Math.max(0.5,Math.abs(this.vz)), wb=this.wb;
    const steerCmd=clamp(input.steer,-1,1), steerMax=.53*(1-.38*smooth(0,45,v));this.steer+=clamp(steerCmd*steerMax-this.steer,-dt*2.8,dt*2.8);
    this.throttle=input.throttle;this.brake=input.brake;this.handbrake=input.handbrake;
    this.shift(dt);
    const ratio=s.gears[this.gear-1]||1, engineT=this.torqueAt(this.rpm), driveForce=engineT*ratio*s.final*.88/.34;
    const drive=driveForce*this.throttle*(1-this.damage*.45);
    const brakeForce=this.brake*BRAKE_MAX+(this.handbrake?this.handbrake*5000:0);
    const drag=.5*AIR*s.drag*s.area*v*v;
    const down=.5*AIR*s.area*s.downforce*v*v;
    const sf=surface;
    const fzTotal=this.mass*G+down;
    const staticFront=fzTotal*this.lr/wb,staticRear=fzTotal*this.lf/wb;
    const axEst=this.lastAx, ayEst=this.lastAy;
    // Longitudinal load transfer: positive acceleration unloads front axle.
    const transferX=this.mass*axEst*CG/wb;
    const frontLoad=clamp(staticFront-transferX, this.mass*G*.12,this.mass*G*.88);
    const rearLoad=clamp(fzTotal-frontLoad,this.mass*G*.12,this.mass*G*.88);
    // Lateral load transfer is applied axle-wise; load sensitivity reduces total axle grip.
    const lateralTransfer=this.mass*ayEst*CG/s.track;
    const rollShareFront=.53, rollShareRear=.47;
    const fOuter=frontLoad/2+Math.abs(lateralTransfer)*rollShareFront;
    const fInner=frontLoad/2-Math.abs(lateralTransfer)*rollShareFront;
    const rOuter=rearLoad/2+Math.abs(lateralTransfer)*rollShareRear;
    const rInner=rearLoad/2-Math.abs(lateralTransfer)*rollShareRear;
    const loadGrip=(a,b)=>Math.pow(Math.max(0,a),.9)+Math.pow(Math.max(0,b),.9);
    const nominal=(frontLoad/2)**.9*2;
    const frontMu=sf.mu*s.grip*loadGrip(fOuter,fInner)/Math.max(1,nominal);
    const rearMu=sf.mu*s.grip*loadGrip(rOuter,rInner)/Math.max(1,(rearLoad/2)**.9*2);
    const alphaF=Math.atan2(this.vx+this.r*this.lf,Math.max(.5,Math.abs(this.vz)))-this.steer;
    const alphaR=Math.atan2(this.vx-this.r*this.lr,Math.max(.5,Math.abs(this.vz)));
    // Linear cornering stiffness transitions to a friction-limited brush-like tire force.
    let fyF=clamp(-TIRE_C*alphaF,-frontMu*frontLoad,frontMu*frontLoad);
    let fyR=clamp(-TIRE_C*alphaR,-rearMu*rearLoad,rearMu*rearLoad);
    const brakeSign=Math.sign(this.vz||1), rolling=sf.rolling*this.mass*G*Math.sign(this.vz);
    // Four independent wheel rotational states produce longitudinal slip ratio and tire force.
    // This is a compact single-track approximation; wheel torque is split by the selected drive layout.
    const driven=this.drivenWheelIndices(), wheelTorque=engineT*ratio*s.final*.88*this.throttle*(1-this.damage*.45)/Math.max(1,driven.length);
    const axleLoads=[frontLoad/2,frontLoad/2,rearLoad/2,rearLoad/2], axleMu=[frontMu,frontMu,rearMu,rearMu];
    const longitudinalWheel=[0,0,0,0], wheelI=1.05, radius=.34, kLong=52000;
    for(let i=0;i<4;i++){
      const isDriven=driven.includes(i), localSpeed=this.vz+(i<2?1:-1)*this.r*s.track*.5;
      const brakeTorque=brakeForce*.25*radius;
      const wheelDrive=isDriven?wheelTorque:0;
      const slip=(this.wheelOmega[i]*radius-localSpeed)/Math.max(2,Math.abs(localSpeed));
      this.wheelSlipRatio[i]=clamp(slip,-3,3);
      const normal=axleLoads[i], mu=axleMu[i];
      const lateralPerWheel=(i<2?fyF:fyR)*.5;
      const maxLong=Math.sqrt(Math.max(0,(mu*normal)**2-lateralPerWheel**2));
      const fxRaw=clamp(kLong*this.wheelSlipRatio[i],-maxLong,maxLong);
      longitudinalWheel[i]=fxRaw;
      const brakeSignWheel=Math.sign(this.wheelOmega[i]||localSpeed||1);
      const netTorque=wheelDrive-fxRaw*radius-brakeTorque*brakeSignWheel;
      this.wheelOmega[i]+=netTorque/wheelI*dt;
      if(!isDriven&&Math.abs(localSpeed)<.2)this.wheelOmega[i]=0;
    }
    const longitudinal=longitudinalWheel.reduce((a,b)=>a+b,0)-drag*brakeSign-rolling;
    const ax=longitudinal/this.mass;
    const ay=(fyF+fyR)/this.mass;
    const yawAcc=(fyF*this.lf-fyR*this.lr)/(this.mass*.5*(s.track*s.track+wb*wb));
    this.vz+=ax*dt;this.vx+=(ay-this.r*this.vz)*dt;this.r+=yawAcc*dt;
    // Linear damping prevents low-speed numerical drift without changing high-speed tire response.
    this.vx*=Math.exp(-.18*dt);this.r*=Math.exp(-.12*dt);
    this.yaw+=this.r*dt;
    const c=Math.cos(this.yaw),sn=Math.sin(this.yaw);
    this.x+=(this.vx*c+this.vz*sn)*dt;this.z+=(-this.vx*sn+this.vz*c)*dt;
    this.lastAx=ax;this.lastAy=ay;
    // Four spring-damper travel states drive visible pitch and roll. Unsprung mass is lumped.
    const cornerForces=[-ax*.48-ay*.52,-ax*.48+ay*.52,ax*.52-ay*.48,ax*.52+ay*.48];
    for(let i=0;i<4;i++){const target=clamp(cornerForces[i]*.018,-.075,.075);const a=(target-this.susp[i])*85-this.suspV[i]*15;this.suspV[i]+=a*dt;this.susp[i]+=this.suspV[i]*dt;}
    this.collide(track,dt);
    this.syncVisual();
  }
  collide(track,dt){
    const near=track.nearest(this.x,this.z), half=track.width/2-.95;
    if(near.distance>half){
      const nx=near.nx,nz=near.nz,side=(this.x-near.x)*nx+(this.z-near.z)*nz,sign=Math.sign(side);
      const penetration=near.distance-half;
      this.x-=nx*sign*penetration;this.z-=nz*sign*penetration;
      const c=Math.cos(this.yaw),sn=Math.sin(this.yaw),worldVx=this.vx*c+this.vz*sn,worldVz=-this.vx*sn+this.vz*c;
      const vn=worldVx*nx*sign+worldVz*nz*sign;
      if(vn>0){const impulse=(1.12)*vn;const wx=worldVx-impulse*nx*sign,wz=worldVz-impulse*nz*sign;this.vx=wx*c-wz*sn;this.vz=wx*sn+wz*c;this.damage=clamp(this.damage+vn*vn*.000018,0,.75);}
    }
  }
  syncVisual(){
    this.group.position.set(this.x,.12+this.susp.reduce((a,b)=>a+b,0)/4,this.z);this.group.rotation.y=this.yaw;
    this.body.rotation.z=clamp(-this.lastAy*.012,-.11,.11);this.body.rotation.x=clamp(this.lastAx*.008,-.08,.08);
    this.wheels.forEach((w,i)=>{if(w.front)w.mesh.rotation.y=this.steer;w.mesh.rotation.x=this.wheelOmega[i];});
  }
  reset(x,z,yaw){this.x=x;this.z=z;this.yaw=yaw;this.vx=0;this.vz=0;this.r=0;this.wheelOmega.fill(0);this.wheelSlipRatio.fill(0);this.lastAx=0;this.lastAy=0;this.damage=0;this.gear=1;this.rpm=900;this.syncVisual();}
}

class Track{
  constructor(scene){
    this.width=15;this.curve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(0,0,0),new THREE.Vector3(55,0,-5),new THREE.Vector3(95,0,-45),new THREE.Vector3(92,0,-105),
      new THREE.Vector3(50,0,-145),new THREE.Vector3(-20,0,-150),new THREE.Vector3(-82,0,-120),new THREE.Vector3(-100,0,-65),
      new THREE.Vector3(-78,0,-15),new THREE.Vector3(-35,0,18),new THREE.Vector3(0,0,0)
    ],true,"centripetal");
    this.samples=this.curve.getPoints(520);this.build(scene);
  }
  build(scene){
    const verts=[],uv=[],indices=[],left=[],right=[];
    for(let i=0;i<=520;i++){const p=this.curve.getPoint(i/520),t=this.curve.getTangent(i/520).normalize(),n=new THREE.Vector3(-t.z,0,t.x);const l=p.clone().addScaledVector(n,this.width/2),r=p.clone().addScaledVector(n,-this.width/2);left.push(l);right.push(r);verts.push(l.x,.015,l.z,r.x,.015,r.z);uv.push(0,i/520*24,1,i/520*24);if(i<520){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}}
    const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));geo.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
    const noiseCanvas=document.createElement("canvas");noiseCanvas.width=128;noiseCanvas.height=128;
    const nctx=noiseCanvas.getContext("2d"),pixels=nctx.createImageData(128,128);
    for(let k=0;k<pixels.data.length;k+=4){const n=34+Math.random()*30;pixels.data[k]=n;pixels.data[k+1]=n+1;pixels.data[k+2]=n+3;pixels.data[k+3]=255;}
    nctx.putImageData(pixels,0,0);const asphaltMap=new THREE.CanvasTexture(noiseCanvas);asphaltMap.wrapS=THREE.RepeatWrapping;asphaltMap.wrapT=THREE.RepeatWrapping;asphaltMap.repeat.set(2,24);asphaltMap.colorSpace=THREE.SRGBColorSpace;
    const asphalt=new THREE.MeshStandardMaterial({color:0x858b92,map:asphaltMap,roughness:1,side:THREE.DoubleSide});const road=new THREE.Mesh(geo,asphalt);road.receiveShadow=true;scene.add(road);
    const edgeMat=new THREE.MeshStandardMaterial({color:0xd9dce0,roughness:.75});
    for(const side of [left,right]){const g=new THREE.BufferGeometry().setFromPoints(side.map(p=>new THREE.Vector3(p.x,.04,p.z)));scene.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:0xe4e8ed})));const barrierGeo=new THREE.BufferGeometry();const bp=[];for(const p of side)bp.push(p.x,.6,p.z,p.x,1.2,p.z);const bi=[];for(let i=0;i<side.length-1;i++){const a=i*2;bi.push(a,a+1,a+2,a+1,a+3,a+2);}barrierGeo.setAttribute("position",new THREE.Float32BufferAttribute(bp,3));barrierGeo.setIndex(bi);barrierGeo.computeVertexNormals();scene.add(new THREE.Mesh(barrierGeo,new THREE.MeshStandardMaterial({color:0x59616a,metalness:.5,roughness:.7,side:THREE.DoubleSide})));}
    // Kerbs are short alternating red/white blocks at both road edges.
    for(let i=0;i<520;i+=4){for(const side of [left,right]){const p=side[i],q=side[Math.min(i+2,520)],g=new THREE.BufferGeometry().setFromPoints([p,q]);scene.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:(i/4)%2?0xf1f1f1:0xe33b3b})));}}
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshStandardMaterial({color:0x263a30,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
    const dashMat=new THREE.MeshBasicMaterial({color:0xe8e9e5});
    for(let i=8;i<520;i+=18){const a=this.curve.getPoint(i/520),t=this.curve.getTangent(i/520),dash=new THREE.Mesh(new THREE.BoxGeometry(.13,.025,3.1),dashMat);dash.position.set(a.x,.055,a.z);dash.rotation.y=Math.atan2(t.x,t.z);scene.add(dash);}
    // Start/finish stripe across the circuit.
    const p=this.curve.getPoint(0),t=this.curve.getTangent(0),n=new THREE.Vector3(-t.z,0,t.x);
    const stripe=new THREE.Mesh(new THREE.BoxGeometry(this.width,.025,.9),new THREE.MeshBasicMaterial({color:0xffffff}));stripe.position.set(p.x,.045,p.z);stripe.rotation.y=Math.atan2(n.x,n.z);scene.add(stripe);
    // Simple low-poly hills and trackside trees make the circuit readable without external assets.
    const hillMat=new THREE.MeshStandardMaterial({color:0x304a3b,roughness:1});
    for(let i=0;i<70;i++){const a=i*2.399,rad=170+(i%7)*17,h=9+(i%5)*5;const hill=new THREE.Mesh(new THREE.ConeGeometry(12+(i%4)*4,h,6),hillMat);hill.position.set(Math.cos(a)*rad,h/2-1,Math.sin(a)*rad-65);hill.rotation.y=a;scene.add(hill);}
    const treeMat=new THREE.MeshStandardMaterial({color:0x234d35,roughness:1}),trunkMat=new THREE.MeshStandardMaterial({color:0x493a2b});
    for(let i=0;i<110;i++){const a=i*2.4,rad=108+(i%4)*14,x=Math.cos(a)*rad,z=Math.sin(a)*rad-65;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,3,6),trunkMat);trunk.position.set(x,1.4,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(2.1,6,7),treeMat);crown.position.set(x,5,z);scene.add(crown);}
  }
  nearest(x,z){
    let best=Infinity,result=null;
    for(let i=0;i<this.samples.length-1;i++){const a=this.samples[i],b=this.samples[i+1],dx=b.x-a.x,dz=b.z-a.z,l=dx*dx+dz*dz;if(l<1e-8)continue;const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/l,0,1),px=a.x+t*dx,pz=a.z+t*dz,ex=x-px,ez=z-pz,d=Math.hypot(ex,ez);if(d<best){best=d;const len=Math.sqrt(l);result={x:px,z:pz,distance:d,nx:-dz/len,nz:dx/len,index:i,t};}}
    return result;
  }
  // nearest() reports Catmull-Rom parameter progress, so AI targets use getPoint(), not arc length.
  pointAt(progress){return this.curve.getPoint(((progress%1)+1)%1);}
  tangentAt(progress){return this.curve.getTangent(((progress%1)+1)%1);}
}

class RaceAudio{
  constructor(){this.ctx=null;this.master=null;this.engineGain=null;this.tireGain=null;this.oscA=null;this.oscB=null;this.noise=null;this.enabled=true;this.ready=false;}
  async start(){if(!this.enabled)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!this.ctx){this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=.42;this.master.connect(this.ctx.destination);this.engineGain=this.ctx.createGain();this.engineGain.gain.value=.0001;const filter=this.ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1300;this.oscA=this.ctx.createOscillator();this.oscA.type='sawtooth';this.oscA.frequency.value=45;this.oscB=this.ctx.createOscillator();this.oscB.type='triangle';this.oscB.frequency.value=90;const blend=this.ctx.createGain();blend.gain.value=.28;this.oscA.connect(filter);this.oscB.connect(blend);blend.connect(filter);filter.connect(this.engineGain);this.engineGain.connect(this.master);this.oscA.start();this.oscB.start();const buffer=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;this.noise=this.ctx.createBufferSource();this.noise.buffer=buffer;this.noise.loop=true;const hp=this.ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=850;this.noise.connect(hp);this.tireGain=this.ctx.createGain();this.tireGain.gain.value=.0001;hp.connect(this.tireGain);this.tireGain.connect(this.master);this.noise.start();}await this.ctx.resume();this.ready=true;}catch(e){this.ready=false;}}
  update(car){if(!this.ready||!this.enabled)return;const t=this.ctx.currentTime,rpm=car.rpm||900,load=.12+car.throttle*.58+Math.min(.3,Math.abs(car.lastAx)*.025);this.oscA.frequency.setTargetAtTime(28+rpm/60*2.1,t,.06);this.oscB.frequency.setTargetAtTime(56+rpm/60*4.2,t,.06);this.engineGain.gain.setTargetAtTime(load,t,.08);const slip=Math.max(...car.wheelSlipRatio.map(Math.abs)),squeal=clamp((Math.abs(car.lastAy)-2.8)*.045+Math.max(0,slip-.12)*.11,0,.2);this.tireGain.gain.setTargetAtTime(squeal,t,.09);}
  stop(){if(this.ctx&&this.engineGain)this.engineGain.gain.setTargetAtTime(.0001,this.ctx.currentTime,.12);if(this.tireGain)this.tireGain.gain.setTargetAtTime(.0001,this.ctx.currentTime,.12);}
  toggle(){this.enabled=!this.enabled;if(!this.enabled)this.stop();else if(this.ctx)this.ctx.resume();return this.enabled;}
}
class ApexGame{
  constructor(){
    this.canvas=document.querySelector("#view");this.renderer=new THREE.WebGLRenderer({canvas:this.canvas,antialias:true,powerPreference:"high-performance"});const mobileView=matchMedia("(max-width: 850px)").matches;this.renderer.setPixelRatio(Math.min(devicePixelRatio,mobileView?1.15:1.65));this.renderer.shadowMap.enabled=!mobileView;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0x91a8b4);this.scene.fog=new THREE.Fog(0x91a8b4,180,540);
    this.camera=new THREE.PerspectiveCamera(54,innerWidth/innerHeight,.1,1200);this.camera.position.set(0,8,-15);
    this.audio=new RaceAudio();this.projectorMode=false;this.lapStartTime=0;this.lastLapTime=0;this.bestLapTime=Infinity;
    this.scene.add(new THREE.HemisphereLight(0xd9edff,0x344638,2.35));const sun=new THREE.DirectionalLight(0xffedcf,3.1);sun.position.set(-90,130,70);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-220;sun.shadow.camera.right=220;sun.shadow.camera.top=220;sun.shadow.camera.bottom=-220;this.scene.add(sun);
    this.track=new Track(this.scene);
    // Dedicated garage display pad, separated from the racing line.
    const garagePad=new THREE.Mesh(new THREE.CylinderGeometry(5.8,5.8,.18,64),new THREE.MeshStandardMaterial({color:0x111923,metalness:.72,roughness:.34}));
    garagePad.position.set(20,-.025,10);garagePad.receiveShadow=true;this.scene.add(garagePad);
    const garageRing=new THREE.Mesh(new THREE.TorusGeometry(5.55,.045,8,80),new THREE.MeshBasicMaterial({color:0xb9ff3b}));
    garageRing.rotation.x=Math.PI/2;garageRing.position.set(20,.075,10);this.scene.add(garageRing);
    this.effects=[];this.effectClock=0;const smokeGeo=new THREE.SphereGeometry(.16,6,5);for(let i=0;i<18;i++){const material=new THREE.MeshBasicMaterial({color:0xcbd2d8,transparent:true,opacity:0,depthWrite:false});const puff=new THREE.Mesh(smokeGeo,material);puff.visible=false;this.scene.add(puff);this.effects.push({mesh:puff,life:0,material});}this.vehicles=[];this.player=null;this.running=false;this.finished=false;this.countdown=0;this.raceTime=0;this.lapTarget=3;this.surface=SURFACES.dry;this.surfaceName="dry";this.last=performance.now();this.acc=0;this.keys={};this.touch={};this.cameraLook=new THREE.Vector3();this.bind();this.populateCars();this.updateGarage();this.testAutopilot=new URLSearchParams(location.search).has('autotest');window.__apexGame=this;this.resize();requestAnimationFrame(t=>this.frame(t));
  }
  populateCars(){const sel=document.querySelector("#carSelect");CARS.forEach((c,i)=>{const o=document.createElement("option");o.value=i;o.textContent=c.make+" — "+c.name;sel.append(o);});sel.value="6";}
  bind(){
    addEventListener("resize",()=>this.resize());addEventListener("keydown",e=>{this.keys[e.code]=true;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code))e.preventDefault();if(e.code==="KeyR"&&this.running)this.resetPlayer();if(e.code==="Escape")this.showMenu();});addEventListener("keyup",e=>this.keys[e.code]=false);
    document.querySelector("#startBtn").onclick=()=>this.start();document.querySelector("#againBtn").onclick=()=>this.start();document.querySelector("#menuBtn").onclick=()=>this.showMenu();
    document.querySelector("#projectorBtn").onclick=()=>this.toggleProjector();
    document.querySelector("#audioBtn").onclick=()=>{const on=this.audio.toggle();document.querySelector("#audioBtn").textContent=on?"AUDIO ON":"AUDIO OFF";};
    document.querySelector("#carSelect").addEventListener("change",()=>this.updateGarage());
    document.querySelectorAll("[data-control]").forEach(b=>{const k=b.dataset.control;b.addEventListener("contextmenu",e=>e.preventDefault());b.addEventListener("pointerdown",e=>{e.preventDefault();this.touch[k]=true;b.setPointerCapture(e.pointerId);});["pointerup","pointercancel","lostpointercapture","pointerleave"].forEach(ev=>b.addEventListener(ev,()=>this.touch[k]=false));});
    this.updateGarage();addEventListener("orientationchange",()=>this.updateOrientation());
  }
  resize(){this.renderer.setSize(innerWidth,innerHeight,false);this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.updateOrientation();}
  updateGarage(){
    const c=CARS[Number(document.querySelector("#carSelect").value)]||CARS[6],el=document.querySelector("#carStats");
    if(el)el.innerHTML="<b>"+c.power+" kW</b><span>"+Math.round(c.mass)+" kg</span><span>"+(c.drive||"RWD")+"</span><span>"+c.gears.length+"-speed</span>";
    if(!this.running&&this.track){
      if(this.previewVehicle)this.scene.remove(this.previewVehicle.group);
      this.previewVehicle=new Vehicle(c,this.scene,false,-1);
      this.previewVehicle.reset(20,10,0);
      this.previewVehicle.group.visible=true;
      this.previewVehicle.group.traverse(o=>{o.visible=true;});
    }
  }
  updateOrientation(){const prompt=document.querySelector("#rotatePrompt");if(prompt)prompt.classList.toggle("hidden",!this.running||innerWidth>=innerHeight);}
  async toggleProjector(){this.projectorMode=!this.projectorMode;document.body.classList.toggle("projector-mode",this.projectorMode);try{if(this.projectorMode){if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.();await screen.orientation?.lock?.("landscape");}else if(document.fullscreenElement)await document.exitFullscreen?.();}catch(e){}document.querySelector("#projectorBtn").textContent=this.projectorMode?"EXIT PROJECTOR MODE":"PROJECTOR MODE";this.resize();}
  start(){
    if(this.previewVehicle){this.scene.remove(this.previewVehicle.group);this.previewVehicle=null;}
    this.vehicles.forEach(v=>this.scene.remove(v.group));this.vehicles=[];
    this.lapTarget=Number(document.querySelector("#lapSelect").value);this.surfaceName=document.querySelector("#surfaceSelect").value;this.surface=SURFACES[this.surfaceName];
    const selected=CARS[Number(document.querySelector("#carSelect").value)];
    const startProgress=.02,start=this.track.curve.getPoint(startProgress),tan=this.track.curve.getTangent(startProgress),yaw=Math.atan2(tan.x,tan.z);
    this.player=new Vehicle(selected,this.scene,true,0);this.player.reset(start.x,start.z,yaw);this.player.progress=startProgress;this.vehicles.push(this.player);
    for(let i=0;i<5;i++){const spec=CARS[(Number(document.querySelector("#carSelect").value)+i+1)%CARS.length],ai=new Vehicle(spec,this.scene,false,i+1),progress=startProgress+(i+1)*.014,p=this.track.curve.getPoint(progress),t=this.track.curve.getTangent(progress);ai.reset(p.x,p.z,Math.atan2(t.x,t.z));ai.progress=progress;this.vehicles.push(ai);}
    this.raceTime=0;this.lapStartTime=0;this.lastLapTime=0;this.bestLapTime=Infinity;this.countdown=3.2;this.running=true;this.finished=false;this.acc=0;this.last=performance.now();this.audio.start();this.updateOrientation();
    document.querySelector("#menu").classList.add("hidden");document.querySelector("#finish").classList.add("hidden");document.querySelector("#hud").classList.remove("hidden");document.querySelector("#touchControls").classList.toggle("hidden",!matchMedia("(pointer: coarse)").matches);
    document.querySelector("#raceMessage").textContent="3";document.querySelector("#lap").innerHTML="1<span>/"+this.lapTarget+"</span>";
  }
  showMenu(){this.running=false;this.vehicles.forEach(v=>this.scene.remove(v.group));this.vehicles=[];this.player=null;this.audio.stop();document.querySelector("#hud").classList.add("hidden");document.querySelector("#finish").classList.add("hidden");document.querySelector("#touchControls").classList.add("hidden");document.querySelector("#menu").classList.remove("hidden");this.updateGarage();}
  resetPlayer(){const p=this.track.curve.getPoint(this.player.progress),t=this.track.curve.getTangent(this.player.progress);this.player.reset(p.x,p.z,Math.atan2(t.x,t.z));}
  input(){
    const gp=navigator.getGamepads?.()[0],key=(...codes)=>codes.some(c=>this.keys[c]);
    let steer=(key("KeyA","ArrowLeft")?-1:0)+(key("KeyD","ArrowRight")?1:0),throttle=key("KeyW","ArrowUp")?1:0,brake=key("KeyS","ArrowDown")?1:0;
    if(gp){steer=Math.abs(gp.axes[0]||0)>.08?gp.axes[0]:steer;throttle=Math.max(throttle,gp.buttons[7]?.value||0);brake=Math.max(brake,gp.buttons[6]?.value||0);}
    if(this.touch.left)steer=-1;if(this.touch.right)steer=1;if(this.touch.throttle)throttle=1;if(this.touch.brake)brake=1;
    // Progressive steering: less steering lock at speed and a smooth input curve.
    steer=Math.sign(steer)*Math.pow(Math.abs(steer),1.35);
    return{steer,throttle,brake,handbrake:key("Space")?1:0};
  }
  aiInput(v){
    const near=this.track.nearest(v.x,v.z),idx=near.index/520,target=this.track.pointAt(idx+.014),dx=target.x-v.x,dz=target.z-v.z,desired=Math.atan2(dx,dz),err=Math.atan2(Math.sin(desired-v.yaw),Math.cos(desired-v.yaw));
    const steer=clamp(err*2.25,-1,1),targetSpeed=18.5-(Math.abs(err)*7),speed=Math.hypot(v.vx,v.vz);
    const throttle=clamp((targetSpeed-speed)*.22,0,1),brake=speed>targetSpeed+1.2?clamp((speed-targetSpeed)*.12,.12,.65):0;
    return{steer,throttle,brake,handbrake:0};
  }
  fixedStep(dt){
    if(!this.running)return;
    if(this.countdown>0){this.countdown-=dt;document.querySelector("#raceMessage").textContent=this.countdown>2?"3":this.countdown>1?"2":this.countdown>.15?"1":"GO!";if(this.countdown<=0)document.querySelector("#raceMessage").textContent="";}
    else this.raceTime+=dt;
    const input=this.input();
    this.vehicles.forEach((v,i)=>{const cmd=i===0?(this.testAutopilot?this.aiInput(v):input):this.aiInput(v);if(this.countdown>0){cmd.throttle=0;cmd.brake=1;}v.step(dt,cmd,this.track,this.surface);});
    this.updateEffects(DT);
    // Project each car onto the closed circuit and detect forward lap crossings.
    for(const v of this.vehicles){const n=this.track.nearest(v.x,v.z),raw=n.index/520+n.t/520,prev=v.progress;let p=raw;if(p<.08&&prev>.9){v.lap++;if(v.player){this.lastLapTime=this.raceTime-this.lapStartTime;this.bestLapTime=Math.min(this.bestLapTime,this.lastLapTime);this.lapStartTime=this.raceTime;}if(v.player&&v.lap>=this.lapTarget&&!v.finished){v.finished=true;v.finishTime=this.raceTime;this.endRace();}}v.progress=p;}
    this.updateHUD();
  }
  updateEffects(dt){
    if(this.player&&this.running){
      this.effectClock+=dt;
      const slip=Math.max(...this.player.wheelSlipRatio.map(Math.abs));
      if(this.effectClock>.065&&(slip>.24||Math.abs(this.player.lastAy)>5)){
        this.effectClock=0;const p=this.player,co=Math.cos(p.yaw),si=Math.sin(p.yaw);
        for(const side of [-1,1]){
          const puff=this.effects.find(x=>x.life<=0);if(!puff)break;
          const lx=side*p.spec.track*.5,lz=-p.wb*.39;
          puff.mesh.position.set(p.x+co*lx+si*lz,.42,p.z-si*lx+co*lz);
          puff.mesh.scale.setScalar(.55);puff.life=.7;puff.mesh.visible=true;
        }
      }
    }
    for(const puff of this.effects){if(puff.life<=0)continue;puff.life-=dt;puff.mesh.position.y+=dt*.55;puff.mesh.scale.multiplyScalar(1+dt*1.25);puff.material.opacity=Math.max(0,puff.life/.7*.22);if(puff.life<=0)puff.mesh.visible=false;}
  }
  updateHUD(){
    const p=this.player;if(!p)return;const speed=Math.round(Math.hypot(p.vx,p.vz)*3.6);document.querySelector("#speed").textContent=String(speed).padStart(3,"0");document.querySelector("#gear").textContent=p.gear;document.querySelector("#rpm").textContent=Math.round(p.rpm);document.querySelector("#rpmBar").style.width=clamp(p.rpm/p.spec.redline*100,0,100)+"%";document.querySelector("#timer").textContent=fmt(this.raceTime);document.querySelector("#lap").innerHTML=Math.min(p.lap+1,this.lapTarget)+"<span>/"+this.lapTarget+"</span>";
    const sorted=[...this.vehicles].sort((a,b)=>(b.lap+b.progress)-(a.lap+a.progress));document.querySelector("#position").innerHTML=(sorted.indexOf(p)+1)+"<span>/"+this.vehicles.length+"</span>";
  }
  endRace(){this.running=false;this.finished=true;this.audio.stop();document.querySelector("#hud").classList.add("hidden");document.querySelector("#touchControls").classList.add("hidden");document.querySelector("#finishTitle").textContent="RACE COMPLETE";document.querySelector("#finishTime").textContent=fmt(this.player.finishTime);document.querySelector("#finishDetail").textContent=this.player.spec.name+" · "+this.lapTarget+" laps · "+this.surfaceName+" surface";document.querySelector("#bestLap").textContent=Number.isFinite(this.bestLapTime)?fmt(this.bestLapTime):"—";document.querySelector("#finishPosition").textContent=document.querySelector("#position").textContent.replace(/<[^>]*>/g,"");document.querySelector("#finish").classList.remove("hidden");this.updateOrientation();}
  updateCamera(dt){
    if(!this.player){
      if(this.previewVehicle){
        const v=this.previewVehicle;v.group.rotation.y+=dt*.18;
        const target=new THREE.Vector3(v.x+6.2,3.9,v.z+7.0);
        this.camera.position.lerp(target,1-Math.exp(-3.8*dt));
        this.camera.lookAt(v.x,.55,v.z);
      }
      return;
    }
    const p=this.player,forwardX=Math.sin(p.yaw),forwardZ=Math.cos(p.yaw),speed=Math.hypot(p.vx,p.vz);
    const target=new THREE.Vector3(p.x-forwardX*(8.2+speed*.035),5.7+speed*.018,p.z-forwardZ*(8.2+speed*.035));
    this.camera.position.lerp(target,1-Math.exp(-4.8*dt));
    const look=new THREE.Vector3(p.x+forwardX*(1.25+speed*.012),1.0,p.z+forwardZ*(1.25+speed*.012));this.camera.lookAt(look);if(this.running)this.audio.update(p);
  }
  frame(now){
    requestAnimationFrame(t=>this.frame(t));const elapsed=Math.min(.1,(now-this.last)/1000);this.last=now;this.acc+=elapsed;
    let steps=0;while(this.acc>=DT&&steps<12){this.fixedStep(DT);this.acc-=DT;steps++;}if(steps===12)this.acc=0;
    this.updateCamera(Math.max(elapsed,DT));this.renderer.render(this.scene,this.camera);
  }
}
new ApexGame();