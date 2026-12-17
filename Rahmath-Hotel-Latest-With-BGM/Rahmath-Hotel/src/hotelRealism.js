import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { getMat } from './models.js';
import { batchStaticMeshes } from './staticBatching.js';
export function addHotelRealism(scene,world){
 const group=new THREE.Group();group.name='Architectural finishing';scene.add(group);
 function box(parent,w,h,d,r,material,x,y,z){const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,1,r),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
 const steel=getMat(0xb9bfc0,.3,.82),dark=getMat(0x333c3b,.72,.1),wood=getMat(0x6e4b32,.78,0),stone=getMat(0xe6d9bf,.85,0);
 for(const st of world.stations){
  if(st.type==='pantry'||st.type==='trash')continue;
  // Same countertop envelope: bevel instead of razor-sharp boxes, no collision changes.
  for(const child of st.mesh?.children||st.group?.children||[]){
   const p=child.geometry?.parameters;
   if(child.isMesh&&p?.width===1.85&&p?.height===.12){const old=child.geometry;child.geometry=new RoundedBoxGeometry(p.width,p.height,p.depth,1,.035);old.dispose();child.material=steel;}
  }
  for(const side of [-1,1]){
   box(group,.72,.60,.035,.025,dark,st.x+side*.40,.52,st.z+.735);
   box(group,.22,.025,.04,.01,steel,st.x+side*.40,.72,st.z+.77);
  }
  box(group,1.65,.07,.045,.012,steel,st.x,.15,st.z+.76);
 }
 // Real chair silhouettes on starter dining tables (open backrests, four feet).
 for(const table of world.tables){
  const y=table.y||0;
  for(const side of [-1,1]){
   const z=side*1.12;
   box(table.group,.54,.065,.5,.035,wood,0,.49,z);
   for(const x of [-.23,.23]){
    box(table.group,.045,.7,.045,.012,wood,x,.65,z+side*.24);
    for(const dz of [-.19,.19])box(table.group,.045,.47,.045,.01,wood,x,.245,z+dz);
   }
   box(table.group,.5,.20,.055,.025,wood,0,.94,z+side*.24);
  }
 }
 // Layered facade pilasters, architrave and a gently curved entrance awning.
 for(const x of [-10.65,-3.05,3.05,10.65]){
  box(group,.26,3.05,.32,.035,stone,x,1.525,8.28);
  box(group,.38,.13,.44,.025,stone,x,.10,8.28);
  box(group,.38,.13,.44,.025,stone,x,3.02,8.28);
 }
 box(group,21.7,.18,.38,.035,stone,0,3.15,8.28);
 const canopy=new THREE.Mesh(new THREE.CylinderGeometry(1.18,1.18,5.75,24,1,true,0,Math.PI),getMat(0x315948,.69,.05));
 canopy.rotation.z=Math.PI/2;canopy.position.set(0,2.70,8.65);canopy.scale.set(1,.55,1);canopy.castShadow=true;group.add(canopy);
 for(const x of [-2.9,2.9])box(group,.06,.8,.06,.015,steel,x,2.5,8.8);
 return batchStaticMeshes(group,{cellSize:24});
}
