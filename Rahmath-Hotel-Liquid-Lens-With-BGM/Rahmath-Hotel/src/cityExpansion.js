import * as THREE from 'three';
import { getMat } from './models.js';

function box(parent, w, h, d, color, x, y, z, metal = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), getMat(color, .65, metal));
  mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true;
  parent.add(mesh); return mesh;
}
export function createBike() {
  const bike = new THREE.Group();
  bike.userData.wheels = [];
  for (const z of [-.69, .69]) {
    const wheel = new THREE.Group();
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(.32, .082, 8, 20), getMat(0x17191b, .9));
    tyre.rotation.y = Math.PI / 2; wheel.add(tyre);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .2, 12), getMat(0xb4bec5, .3, .8));
    hub.rotation.z = Math.PI / 2; wheel.add(hub);
    for (let i = 0; i < 6; i++) {
      const spoke = box(wheel, .035, .52, .025, 0xa4adb5, 0, 0, 0, .7);
      spoke.rotation.x = i * Math.PI / 3;
    }
    wheel.position.set(0, .4, z); bike.add(wheel); bike.userData.wheels.push(wheel);
  }
  box(bike, .3, .16, 1.15, 0x242a30, 0, .62, 0, .7);
  box(bike, .46, .3, .55, 0x9f2928, 0, .94, .14, .45);
  box(bike, .4, .12, .67, 0x241f1c, 0, 1.06, -.4);
  box(bike, .32, .36, .36, 0x828c91, 0, .7, -.05, .8);
  for (const x of [-.13, .13]) {
    const fork = box(bike, .045, .69, .045, 0xb8bdc2, x, .73, .66, .8);
    fork.rotation.x = -.15;
  }
  const cockpit=new THREE.Group();cockpit.position.set(0,1.29,.58);bike.add(cockpit);bike.userData.handlebar=cockpit;
  function tube(points,radius,mat){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,20,radius,8,false),mat);mesh.castShadow=true;cockpit.add(mesh);return mesh;}
  const chrome=getMat(0xbac5cc,.22,.9),rubber=getMat(0x202426,.92,.02);
  tube([[-.46,.035,-.04],[-.29,.015,.015],[-.17,-.04,.07],[.17,-.04,.07],[.29,.015,.015],[.46,.035,-.04]],.025,chrome);
  for(const side of [-1,1]){
    const grip=new THREE.Mesh(new THREE.CylinderGeometry(.039,.039,.19,16),rubber);grip.rotation.z=Math.PI/2;grip.position.set(side*.4,.035,-.04);cockpit.add(grip);
    for(let i=0;i<7;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.04,.003,5,16),chrome);ring.rotation.y=Math.PI/2;ring.position.set(side*(.32+i*.025),.035,-.04);cockpit.add(ring);}
    tube([[side*.27,.025,.025],[side*.34,.01,.065],[side*.48,.02,.055]],.009,chrome);
    tube([[side*.24,.02,.03],[side*.27,.19,.08],[side*.35,.32,.12]],.011,chrome);
    const mirror=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),getMat(0xaabfca,.13,.88));mirror.scale.set(.11,.065,.018);mirror.position.set(side*.35,.32,.12);mirror.rotation.y=side*.2;cockpit.add(mirror);
    box(cockpit,.07,.065,.08,0x171c20,side*.265,.04,-.025);
    box(cockpit,.026,.016,.03,side<0?0xe49b34:0xd44739,side*.265,.078,-.035);
    tube([[side*.25,0,.04],[side*.17,-.2,.17],[side*.1,-.47,.12]],.006,rubber);
  }
  const gauge=new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,.035,28),getMat(0x1b252b,.35,.5));gauge.position.set(0,.015,.13);cockpit.add(gauge);
  const face=new THREE.Mesh(new THREE.CircleGeometry(.09,28),getMat(0xe1e6dd,.6));face.rotation.x=-Math.PI/2;face.position.set(0,.034,.13);cockpit.add(face);
  for(let i=0;i<11;i++){const a=(-.8+i*.16)*Math.PI;const tick=box(cockpit,.008,.004,.018,0x20282e,Math.sin(a)*.072,.038,.13+Math.cos(a)*.072);tick.rotation.y=a;}
  const needle=box(cockpit,.008,.008,.072,0xd73327,0,.044,.13);bike.userData.speedNeedle=needle;

  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.15, 12, 8), getMat(0xffe3a5, .2, .3, 0x8b6b30));
  lamp.scale.z = .5; lamp.position.set(0, 1.1, .77); bike.add(lamp);
  box(bike, .22, .08, .055, 0xe44432, 0, 1, -.81);
  box(bike, .07, .07, .75, 0xc2c4c7, .25, .5, -.38, .8);
  return bike;
}

export function expandCity(world) {
  const group = new THREE.Group(); world.cityGroup.add(group);
  // A 448-metre drivable boulevard, preserving the original hotel and shopfronts.
  box(group, 456, .06, 26, 0x536254, 0, -.12, 15);
  box(group, 448, .045, 8.2, 0x242b30, 0, -.035, 15.3);
  box(group, 448, .045, 3, 0xa5a49b, 0, -.025, 9.7);
  box(group, 448, .045, 3, 0xa5a49b, 0, -.025, 21);
  for (let x = -220; x <= 220; x += 5) {
    if (Math.abs(x) > 58) box(group, 2.3, .012, .16, 0xe1c56d, x, .012, 15.3);
    if (Math.abs(x) < 40) continue;
    const h = 5 + ((Math.abs(x) * 7) % 9);
    box(group, 4.5, h, 5, [0xc9b390, 0x668d87, 0xaf8066][Math.abs(x / 5) % 3], x, h / 2, 26);
    box(group, 4.7, .16, 1.7, 0x4a6d58, x, 2.6, 22.7);
    for (let y = 3.7; y < h; y += 2) box(group, 2.7, 1, .04, 0x334650, x, y, 23.47);
    if (x % 10 === 0) {
      box(group, .09, 4.8, .09, 0x454b4c, x, 2.4, 20.2);
      box(group, .6, .1, .3, 0xffedbc, x, 4.8, 20.2);
      box(group, .8, .35, .8, 0x7b5340, x + 2, .18, 20.4);
      const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(.68, 1), getMat(0x34644a, .95));
      shrub.position.set(x + 2, .95, 20.4); group.add(shrub);
    }
  }
  // Grocery storefront on the accessible far-side pavement, x=90.
  box(group, 4.7, .22, 1.8, 0x315f43, 90, 2.8, 22.5);
  box(group, 4.3, 1, .16, 0xd5b277, 90, 1.1, 22.75);
  for (let i=0;i<5;i++) {
    box(group,.6,.55,.45,[0xcaa876,0x9b684c,0x6f8b53][i%3],88.5+i*.75,.6,22.5);
  }
  if (typeof document !== 'undefined') {
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;
    const ctx=canvas.getContext('2d');
    if(ctx){
      ctx.fillStyle='#164334';ctx.fillRect(0,0,1024,256);
      ctx.textAlign='center';ctx.fillStyle='#ffe4a0';ctx.font='bold 62px sans-serif';ctx.fillText('PALACHARAK KADA',512,95);
      ctx.font='42px sans-serif';ctx.fillText('പലചരക്ക് കട • അരി, മൈദ, പൊറോട്ട',512,175);
      const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
      const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.2,1.3),new THREE.MeshBasicMaterial({map:texture}));
      // The road is on -Z: front face must point toward -Z, not the mirrored back face.
      sign.position.set(90,3.65,22.30);
      sign.rotation.y=Math.PI;
      sign.material.side=THREE.FrontSide;
      const backing=box(group,5.35,1.45,.12,0xd2b97e,90,3.65,22.40);
      group.add(sign);
    }
  }
  // Hotel material detailing: tiled skirting, door jambs and brushed-metal kitchen trims.
  for (const x of [-2.7, 2.7]) box(group, .13, 3, .2, 0xb89457, x, 1.5, 8.2, .6);
  for (let x = -10; x <= 10; x += .8) {
    if (Math.abs(x) < 3) continue;
    box(group, .76, .24, .035, x % 2 ? 0xc4b294 : 0xb2a18a, x, .18, 8.4);
  }
  for (const st of world.stations) {
    if (st.type === 'pantry' || st.type === 'trash') continue;
    box(group, 1.5, .04, .07, 0xb6c0c4, st.x, 1.04, st.z + .5, .8);
  }
}

export class RideableBike {
  constructor(scene) {
    this.mesh = createBike(); this.mesh.position.set(4, 0, 10.1);
    scene.add(this.mesh); this.active = false; this.speed = 0; this.heading = Math.PI / 2;
    this.mesh.rotation.y = this.heading; this.lastCamera = 3;
  }
  toggle(player, state, toast) {
    if (this.active) {
      if (Math.abs(this.speed) > 1) { toast('🛑 ആദ്യം ബ്രേക്ക് ചെയ്ത് നിർത്തൂ'); return; }
      this.active = false; this.speed = 0;
      player.x = this.mesh.position.x; player.z = this.mesh.position.z < 15.3 ? 10 : 20.7; player.y = 0;
      state.cameraMode = this.lastCamera; player.targetPos = null;
      toast('🚶 ബൈക്കിൽ നിന്ന് ഇറങ്ങി'); return;
    }
    if (Math.hypot(player.x - this.mesh.position.x, player.z - this.mesh.position.z) > 2.7 || (player.y || 0) > .5) {
      toast('🏍️ ബൈക്ക് ഹോട്ടലിന് മുന്നിൽ — അടുത്തേക്ക് നടക്കൂ'); return;
    }
    if (player.held) { toast('🍽️ ആദ്യം കയ്യിലെ ഭക്ഷണം കൗണ്ടറിൽ വെക്കൂ'); return; }
    this.everMounted=true;
    this.active = true; this.lastCamera = state.cameraMode; state.cameraMode = 3;
    player.targetPos = null; toast('🏍️ W മുന്നോട്ട് · S ബ്രേക്ക്/റിവേഴ്‌സ് · A/D തിരിക്കുക · B ഇറങ്ങുക');
  }
  update(dt, throttle, steer, player, vehicles) {
    if (!this.active) return;
    this.speed = THREE.MathUtils.clamp(this.speed + throttle * dt * 10, -4, 17);
    if (Math.abs(throttle) < .05) this.speed *= Math.exp(-1.8 * dt);
    this.heading -= steer * dt * 1.65 * Math.min(Math.abs(this.speed) / 3, 1) * Math.sign(this.speed);
    const oldX = this.mesh.position.x, oldZ = this.mesh.position.z;
    this.mesh.position.x = THREE.MathUtils.clamp(oldX + Math.sin(this.heading) * this.speed * dt, -220, 220);
    this.mesh.position.z = THREE.MathUtils.clamp(oldZ + Math.cos(this.heading) * this.speed * dt, 9.2, 21.4);
    if (Math.abs(this.mesh.position.x) === 220 || this.mesh.position.z === 9.2 || this.mesh.position.z === 21.4) this.speed *= .8;
    for (const v of vehicles) {
      if (Math.abs(this.mesh.position.x - v.mesh.position.x) < (v.kind === 'bus' ? 2.8 : 1.8) && Math.abs(this.mesh.position.z - v.laneZ) < 1.25) {
        this.mesh.position.set(oldX, 0, oldZ < 15.3 ? 10 : 20.6); this.speed = 0; break;
      }
    }
    if(this.mesh.userData.handlebar)this.mesh.userData.handlebar.rotation.y=THREE.MathUtils.damp(this.mesh.userData.handlebar.rotation.y,-steer*.38,10,dt);
    if(this.mesh.userData.speedNeedle)this.mesh.userData.speedNeedle.rotation.y=-2.2+Math.abs(this.speed)/17*4.4;
    this.mesh.rotation.y = this.heading;
    this.mesh.rotation.z = -steer * Math.min(Math.abs(this.speed) / 17, 1) * .12;
    for (const wheel of this.mesh.userData.wheels) wheel.rotation.x += this.speed * dt / .32;
    player.x = this.mesh.position.x; player.z = this.mesh.position.z; player.y = .38; player.rotY = this.heading;
  }
}
