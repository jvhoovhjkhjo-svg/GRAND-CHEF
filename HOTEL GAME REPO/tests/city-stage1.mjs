import assert from 'node:assert/strict';
import * as THREE from 'three';
import { RideableBike, expandCity } from '../src/cityExpansion.js';
import { createChefModel, createCustomerModel } from '../src/models.js';
const scene = new THREE.Scene();
const bike = new RideableBike(scene);
const player = {x: 0, z: 0, y: 0, held: null};
const state = {cameraMode: 3};
const messages = []; const toast = text => messages.push(text);
bike.toggle(player, state, toast); assert.equal(bike.active, false);
player.x = 4; player.z = 10.1; player.held = {kind:'item'};
bike.toggle(player, state, toast); assert.equal(bike.active, false);
player.held = null; bike.toggle(player, state, toast); assert.equal(bike.active, true); assert.equal(state.cameraMode, 3);
for (let i=0; i<60; i++) bike.update(1/60, 1, 0, player, []);
assert.ok(bike.speed > 9 && player.x > 8);
bike.toggle(player, state, toast); assert.equal(bike.active, true);
for (let i=0; i<600; i++) bike.update(1/60, 1, .5, player, []);
assert.ok(player.x >= -220 && player.x <= 220 && player.z >= 9.2 && player.z <= 21.4);
bike.speed = 0; bike.toggle(player, state, toast); assert.equal(bike.active, false); assert.equal(state.cameraMode, 3); assert.equal(player.y, 0);
const world = {cityGroup: new THREE.Group(), stations: []}; expandCity(world); assert.ok(world.cityGroup.children.length > 0);
for (const model of [createChefModel(), createCustomerModel()]) {
  model.traverse(mesh => { if(mesh.isMesh) assert.ok(mesh.geometry && mesh.material); });
}
console.log('PASS: bike proximity / occupied-hand guards, mounting, acceleration, moving-dismount guard, bounds, dismount camera restore, city and character construction.');
