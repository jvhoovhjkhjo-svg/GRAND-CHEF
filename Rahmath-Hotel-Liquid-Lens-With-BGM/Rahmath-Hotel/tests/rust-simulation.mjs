import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import { batchStaticMeshes } from '../src/staticBatching.js';
import { createChefModel } from '../src/models.js';
const {instance:{exports:w}}=await WebAssembly.instantiate(fs.readFileSync(new URL('../public/wasm/hotel_simulation.wasm',import.meta.url)),{});
const data=new Float64Array(w.memory.buffer,w.buffer_ptr(),16384);
// Original unmodified implementation is the parity oracle.
const original=fs.readFileSync(new URL('./fixtures/original-bounds.txt',import.meta.url),'utf8');
const source=original;
const state={hotelLevel:1};const oracle=new Function('THREE','HOTEL_TIERS','state','FLOOR2_Y',source+';return resolveActorFloorAndBounds;')(THREE,[{floors:1},{floors:2}],state,3.6);
let seed=417;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
for(let i=0;i<12000;i++){
 state.hotelLevel=1+i%2;const a={x:rand()*50-25,y:rand()*4,z:rand()*36-10},b={...a},px=a.x+(rand()-.5),pz=a.z+(rand()-.5);
 oracle(a,px,pz);w.resolve_bounds(b.x,b.y,b.z,px,pz,+(state.hotelLevel===2));
 for(const [j,k]of ['x','y','z'].entries())assert.ok(Math.abs(a[k]-data[j])<1e-10,`${i} ${k}`);
}
for(let i=0;i<1000;i++){
 const a=Array.from({length:6},()=>rand()*20-10),[x,y,z,tx,ty,tz]=a,speed=rand()*8,dt=rand()*.05;
 const dist=Math.hypot(tx-x,ty-y,tz-z),done=dist<.25,step=Math.min(dist,speed*dt)/(dist||1);
 assert.equal(!!w.steer(...a,speed,dt),done);
 [done?tx:x+(tx-x)*step,done?ty:y+(ty-y)*step,done?tz:z+(tz-z)*step].forEach((v,j)=>assert.ok(Math.abs(v-data[j])<1e-10));
}
data.set([57.9,1,10,-57.9,-1,10]);w.traffic(2,.05);assert.equal(data[0],-58);assert.equal(data[3],58);
data.set([1,1,2,3,4,5,6]);w.particles(1,.1);[.9,1.4,2.5,3.6].forEach((x,i)=>assert.ok(Math.abs(data[i]-x)<1e-10));
const root=new THREE.Group(),material=new THREE.MeshStandardMaterial();let triangles=0;
for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),material);m.position.x=i;root.add(m);triangles+=m.geometry.index.count/3;}
const stats=batchStaticMeshes(root,{cellSize:100});assert.equal(stats.saved,11);assert.equal(root.children[0].geometry.attributes.position.count/3,triangles);
const chef=createChefModel();assert.ok(chef.userData.humanRig);assert.ok(chef.userData.carryAnchor);assert.equal(chef.userData.humanRig.legs.length,2);
console.log('PASS Rust/WASM: 12,000 floor/stair parity cases; 1,000 steering cases; traffic wrap; particle integration; batching preserves all triangles; human chef anchors.');
