import assert from 'node:assert/strict';
import * as THREE from 'three';
import {ShopWaypoint} from '../src/shopWaypoint.js';
const make=()=>({style:{},classList:{toggle(){}},setAttribute(){},append(){}});
globalThis.document={createElement:make,body:{appendChild(){}}};
globalThis.window={innerWidth:800,innerHeight:360};
const marker=new ShopWaypoint();const camera=new THREE.PerspectiveCamera(68,800/360,.1,1000);camera.position.set(0,1.6,0);
for(const target of [new THREE.Vector3(90,3,21),new THREE.Vector3(-90,1,-21),new THREE.Vector3(0,1,-100)]){
 camera.lookAt(target);marker.update(camera,{x:0,z:0},true);
 const x=parseFloat(marker.element.style.left),y=parseFloat(marker.element.style.top);
 assert.ok(Number.isFinite(x)&&x>=90&&x<=710);assert.ok(y>=115&&y<=210);
 assert.match(marker.label.textContent,/PALACHARAK KADA/);
}
marker.update(camera,{x:90,z:21},true);assert.match(marker.label.textContent,/0m/);
marker.update(camera,{x:0,z:0},false);assert.equal(marker.element.hidden,true);
console.log('PASS: shop marker visible, finite/clamped in front and behind camera, distance, hidden before start.');
