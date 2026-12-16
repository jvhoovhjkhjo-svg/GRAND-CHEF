import * as THREE from 'three';

export function shadowProfile(touch) {
  return { resolution: touch ? 1024 : 2048, interval: touch ? 1 / 8 : 1 / 15, extent: touch ? 20 : 23, normalBias: 0.035, bias: -0.00012 };
}
export function skyPalette(minute) {
  const hour = ((minute / 60) % 24 + 24) % 24;
  const light = THREE.MathUtils.smoothstep(Math.sin((hour - 6) / 24 * Math.PI * 2), -0.12, 0.35);
  const dusk = Math.exp(-Math.pow((hour - 18) / 1.45, 2)) + Math.exp(-Math.pow((hour - 6) / 1.3, 2));
  return {
    top: new THREE.Color('#101d3d').lerp(new THREE.Color('#79b5d1'), light),
    horizon: new THREE.Color('#29354c').lerp(new THREE.Color('#e7e2cd'), light).lerp(new THREE.Color('#efba8e'), Math.min(0.65, dusk * 0.55)),
    ground: new THREE.Color('#18292e').lerp(new THREE.Color('#9bab9b'), light),
    light, dusk
  };
}

export function createLightingPolish(scene, world, sun, hemi, touch = false) {
  const profile = shadowProfile(touch);
  sun.shadow.mapSize.set(profile.resolution, profile.resolution);
  Object.assign(sun.shadow.camera, { left: -profile.extent, right: profile.extent, top: profile.extent, bottom: -profile.extent, near: 0.5, far: 95 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = profile.normalBias;
  sun.shadow.bias = profile.bias;
  sun.shadow.autoUpdate = false;
  sun.shadow.needsUpdate = true;
  scene.add(sun.target);

  // A real world-space gradient sky, not a CSS backdrop or a flat clear color.
  const skyCanvas = document.createElement('canvas'); skyCanvas.width = 512; skyCanvas.height = 256;
  const skyContext = skyCanvas.getContext('2d');
  const skyTexture = new THREE.CanvasTexture(skyCanvas); skyTexture.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(185, 32, 18), new THREE.MeshBasicMaterial({ map: skyTexture, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false }));
  sky.renderOrder = -100; sky.frustumCulled = false; scene.add(sky);

  const wallCanvas = document.createElement('canvas'); wallCanvas.width = 8; wallCanvas.height = 128;
  const wc = wallCanvas.getContext('2d'), wallGradient = wc.createLinearGradient(0, 0, 0, 128);
  wallGradient.addColorStop(0, '#fffdf5'); wallGradient.addColorStop(0.48, '#e6e4d8'); wallGradient.addColorStop(1, '#aeb4ac');
  wc.fillStyle = wallGradient; wc.fillRect(0, 0, 8, 128);
  const wallMap = new THREE.CanvasTexture(wallCanvas); wallMap.colorSpace = THREE.SRGBColorSpace;

  // Soft radial contact shading, instanced so every table/chef does not add a draw call.
  const contactCanvas = document.createElement('canvas'); contactCanvas.width = contactCanvas.height = 64;
  const cc = contactCanvas.getContext('2d'), radial = cc.createRadialGradient(32, 32, 0, 32, 32, 32);
  radial.addColorStop(0, 'rgba(21,31,30,0.30)'); radial.addColorStop(0.35, 'rgba(21,31,30,0.19)'); radial.addColorStop(0.7, 'rgba(21,31,30,0.055)'); radial.addColorStop(1, 'rgba(21,31,30,0)');
  cc.fillStyle = radial; cc.fillRect(0, 0, 64, 64);
  const contactMap = new THREE.CanvasTexture(contactCanvas); contactMap.colorSpace = THREE.SRGBColorSpace;
  const contactGeometry = new THREE.PlaneGeometry(1, 1); contactGeometry.rotateX(-Math.PI / 2);
  const contacts = new THREE.InstancedMesh(contactGeometry, new THREE.MeshBasicMaterial({ map: contactMap, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), 192);
  contacts.instanceMatrix.setUsage(THREE.DynamicDrawUsage); contacts.frustumCulled = false; contacts.renderOrder = 2; contacts.count = 0; scene.add(contacts);
  const transform = new THREE.Object3D(); let skyClock = 3, shadowClock = 1, surfaceClock = 3;

  function decorate() {
    scene.traverse(mesh => {
      if (!mesh.isMesh || mesh.userData.gradientPolished || !mesh.geometry?.parameters || !mesh.material?.isMeshStandardMaterial) return;
      const p = mesh.geometry.parameters;
      if (!(p.height >= 0.9 && ((p.width >= 7 && p.depth < 1) || (p.depth >= 7 && p.width < 1)))) return;
      if (mesh.material.transparent || mesh.material.map) return;
      mesh.material = mesh.material.clone(); mesh.material.map = wallMap; mesh.material.roughness = 0.85; mesh.material.envMapIntensity = 0.28;
      if (mesh.material.color.getHex() === 0x4a5568) mesh.material.color.set('#9aa7a1');
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.material.needsUpdate = true; mesh.userData.gradientPolished = true;
    });
  }
  function update(dt, minute, camera, player, actors = [], bikes = []) {
    const palette = skyPalette(minute);
    sky.position.copy(camera.position);
    skyClock += dt; surfaceClock += dt; shadowClock += dt;
    if (skyClock > 1.5) {
      skyClock = 0;
      const g = skyContext.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, palette.top.getStyle()); g.addColorStop(0.42, palette.top.clone().lerp(palette.horizon, 0.65).getStyle());
      g.addColorStop(0.51, palette.horizon.getStyle()); g.addColorStop(0.63, palette.ground.getStyle()); g.addColorStop(1, palette.ground.clone().multiplyScalar(0.65).getStyle());
      skyContext.fillStyle = g; skyContext.fillRect(0, 0, 512, 256); skyTexture.needsUpdate = true;
    }
    if (scene.fog) scene.fog.color.copy(palette.horizon).lerp(palette.ground, 0.12);
    sun.color.set('#fff2dc').lerp(new THREE.Color('#ffc58f'), Math.min(0.6, palette.dusk * 0.5));
    // Keep the single shadow atlas centered near the active player, including the road/shop.
    const targetX = Math.round(player.x / 2) * 2, targetZ = Math.round(player.z / 2) * 2;
    const hour=minute/60;
    sun.position.set(Math.cos(hour/24*Math.PI*2)*30+targetX,8+palette.light*24,12+targetZ);
    sun.target.position.set(targetX, 0, targetZ); sun.target.updateMatrixWorld();
    hemi.color.set('#d7ebf4').lerp(new THREE.Color('#ffe6c2'), palette.dusk * 0.4); hemi.groundColor.set('#667266');
    if (shadowClock >= profile.interval) { sun.shadow.needsUpdate = true; shadowClock = 0; }
    if (surfaceClock > 2) { decorate(); surfaceClock = 0; }
    let count = 0;
    const put = (x, y, z, width, depth) => {
      if (count >= 192 || Math.hypot(player.x - x, player.z - z) > 36) return;
      transform.position.set(x, y + 0.025, z); transform.rotation.set(0, 0, 0); transform.scale.set(width, 1, depth); transform.updateMatrix(); contacts.setMatrixAt(count++, transform.matrix);
    };
    for (const table of world.tables) if (table.mesh?.visible !== false) put(table.x, table.y || 0, table.z, 2.9, 2.2);
    for (const st of world.stations) put(st.x, 0, st.z, 2.3, 1.7);
    for (const actor of actors) {
      const pos = actor.mesh?.position || actor;
      if (actor.mesh?.visible === false || !Number.isFinite(pos.x)) continue;
      const y = actor.y ?? pos.y ?? 0;
      // Do not project floating blobs under stair climbers or mounted riders.
      if (actor.riding || (y > 0.45 && y < 3.2)) continue;
      put(pos.x, y > 3.2 ? 3.6 : 0, pos.z, 1.15, 0.85);
    }
    for (const bike of bikes) if (bike?.mesh?.visible) put(bike.mesh.position.x, 0, bike.mesh.position.z, 1.25, 2.4);
    contacts.count = count; contacts.instanceMatrix.needsUpdate = true;
  }
  decorate();
  return { update, profile };
}
