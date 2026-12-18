import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchStaticMeshes } from './staticBatching.js';
const materials=new Map();
function mat(c,r=.8,m=0){const k=`${c}/${r}/${m}`;if(!materials.has(k))materials.set(k,new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}));return materials.get(k);}
export function createHumanChef(accent=0xe63946){
 const g=new THREE.Group(), fixed=new THREE.Group();g.add(fixed);g.name='Human chef — white uniform / black trousers';
 const skin=mat(0xb97c58,.86),white=mat(0xf6f3e9,.93),pants=mat(0x15181d,.94),leather=mat(0x101114,.48),hair=mat(0x231a16);
 function mesh(parent,geo,material,x,y,z,sx=1,sy=1,sz=1){const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 const box=(parent,w,h,d,r,material,x,y,z)=>mesh(parent,new RoundedBoxGeometry(w,h,d,1,r),material,x,y,z);
 // Anatomical silhouette: separated trousers, shaped torso, neck and non-spherical face.
 const legs=[];
 for(const side of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(side*.135,.69,0);g.add(pivot);legs.push(pivot);
  mesh(pivot,new THREE.CapsuleGeometry(.105,.36,4,10),pants,0,-.27,0,1,1,.95);
  box(pivot,.205,.105,.33,.035,leather,0,-.625,.055);
 }
 const body=mesh(fixed,new THREE.LatheGeometry([new THREE.Vector2(.21,0),new THREE.Vector2(.23,.12),new THREE.Vector2(.25,.35),new THREE.Vector2(.29,.51),new THREE.Vector2(.19,.61)],18),white,0,.68,0,1,1,.68);
 box(fixed,.43,.055,.27,.015,pants,0,.70,0);
 mesh(fixed,new THREE.CylinderGeometry(.075,.095,.16,12),skin,0,1.33,0);
 const head=mesh(fixed,new THREE.SphereGeometry(1,18,14),skin,0,1.49,.008,.145,.205,.145);
 mesh(fixed,new THREE.SphereGeometry(1,12,8),hair,0,1.60,-.015,.15,.11,.14);
 // Ears, brows, sclera/pupils and a small nose instead of cartoon eyeballs.
 for(const side of [-1,1]){
  mesh(fixed,new THREE.SphereGeometry(.035,8,6),skin,side*.145,1.49,.005,.55,1,.8);
  mesh(fixed,new THREE.SphereGeometry(.022,8,6),mat(0xe6e2d9),side*.055,1.515,.139,1,.52,.4);
  mesh(fixed,new THREE.SphereGeometry(.010,8,6),hair,side*.055,1.515,.147,1,1,.5);
  box(fixed,.047,.012,.012,.003,hair,side*.055,1.55,.139);
 }
 mesh(fixed,new THREE.SphereGeometry(.027,8,8),skin,0,1.48,.151,.65,1.2,1.05);
 box(fixed,.064,.012,.009,.003,mat(0x72463a),0,1.405,.135);
 box(fixed,.07,.018,.018,.005,hair,0,1.44,.148);
 // Tailored white coat: collar, placket, pocket and black buttons.
 for(const side of [-1,1]){const collar=box(fixed,.095,.09,.035,.012,white,side*.055,1.27,.11);collar.rotation.z=side*.4;}
 box(fixed,.018,.44,.014,.003,mat(0xd9d5ca),0,.98,.18);
 box(fixed,.1,.10,.015,.009,white,.115,1.11,.17);
 for(let i=0;i<4;i++)mesh(fixed,new THREE.SphereGeometry(.012,6,6),pants,.031,1.16-i*.105,.184,1,1,.5);
 box(fixed,.065,.035,.018,.004,mat(accent),-.13,1.14,.17);
 const sleeves=[];
 for(const side of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(side*.25,1.22,0);g.add(pivot);sleeves.push(pivot);
  const upper=mesh(pivot,new THREE.CapsuleGeometry(.075,.16,4,10),white,side*.048,-.11,.015);upper.rotation.z=side*.14;
  mesh(pivot,new THREE.CapsuleGeometry(.060,.13,4,10),white,side*.075,-.31,.06);
 }
 const handL=mesh(g,new THREE.SphereGeometry(.062,10,8),skin,-.33,.81,.13,1,1.12,.75);
 const handR=mesh(g,new THREE.SphereGeometry(.062,10,8),skin,.33,.81,.13,1,1.12,.75);
 // White pleated toque: shaped band, cloth crown and subtle stitched grooves.
 mesh(fixed,new THREE.CylinderGeometry(.151,.15,.13,20),white,0,1.705,0);
 mesh(fixed,new THREE.CylinderGeometry(.18,.148,.22,24),white,0,1.875,0,1,1,.86);
 mesh(fixed,new THREE.SphereGeometry(.183,20,12),white,0,1.985,0,1,.43,.86);
 for(let i=0;i<16;i++){let a=i*Math.PI/8;mesh(fixed,new THREE.CylinderGeometry(.003,.003,.20,4),mat(0xe4e0d5),Math.sin(a)*.174,1.88,Math.cos(a)*.15);}
 const carryAnchor=new THREE.Group();carryAnchor.position.set(0,.98,.5);g.add(carryAnchor);
 const panGroup=new THREE.Group();panGroup.position.set(.36,.88,.25);g.add(panGroup);
 const handle=mesh(panGroup,new THREE.CylinderGeometry(.025,.025,.38,8),leather,0,0,.19);handle.rotation.x=Math.PI/2;
 mesh(panGroup,new THREE.CylinderGeometry(.20,.18,.055,20),mat(0x394047,.32,.75),0,0,.45);
 panGroup.visible=false;
 const dizzyGroup=new THREE.Group();dizzyGroup.position.y=2.18;g.add(dizzyGroup);
 for(let i=0;i<4;i++){let a=i*Math.PI/2;mesh(dizzyGroup,new THREE.OctahedronGeometry(.06),mat(0xffcf44),Math.cos(a)*.25,0,Math.sin(a)*.25);}dizzyGroup.visible=false;
 batchStaticMeshes(fixed,{cellSize:100});
 g.userData={handL,handR,carryAnchor,body,head,panGroup,dizzyGroup,humanRig:{legs,sleeves,lastX:0,lastZ:0,phase:0,ready:false}};
 return g;
}
export function animateHumanChef(mesh,dt){
 const rig=mesh?.userData.humanRig;if(!rig)return;
 const distance=rig.ready?Math.hypot(mesh.position.x-rig.lastX,mesh.position.z-rig.lastZ):0;
 rig.lastX=mesh.position.x;rig.lastZ=mesh.position.z;rig.ready=true;
 const moving=distance>.0005&&distance<1&&!mesh.userData.riding;
 if(moving)rig.phase+=distance*7;
 const target=moving?Math.sin(rig.phase)*.40:0,blend=Math.min(1,dt*16);
 rig.legs[0].rotation.x+=(target-rig.legs[0].rotation.x)*blend;rig.legs[1].rotation.x+=(-target-rig.legs[1].rotation.x)*blend;
 rig.sleeves[0].rotation.x+=((rig.carrying?-.8:-target*.5)-rig.sleeves[0].rotation.x)*blend;rig.sleeves[1].rotation.x+=((rig.carrying?-.8:target*.5)-rig.sleeves[1].rotation.x)*blend;
 for(let i=0;i<2;i++){const hand=i===0?mesh.userData.handL:mesh.userData.handR;hand.position.set((i===0?-1:1)*(rig.carrying?.26:.33),rig.carrying?.96:.81,rig.carrying?.40:.13-Math.sin(rig.sleeves[i].rotation.x)*.35);}
}
