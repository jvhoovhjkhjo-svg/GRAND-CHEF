import * as THREE from 'three';
import { getMat } from './models.js';
import { HOTEL_TIERS } from './gameData.js';

export const FLOOR2_Y = 3.6;

// Builds the full 3D Rahmath Hotel + 2nd Floor Mezzanine & Staircase + Animated Kerala City Outside!
export function buildHotelWorld(scene) {
  const world = {
    stations: [],
    tables: [],
    decorGroup: new THREE.Group(),
    wallMeshes: [],
    upperWallMeshes: [],
    floorGroup: new THREE.Group(),
    secondFloorGroup: new THREE.Group(),
    exteriorDesignGroup: new THREE.Group(),
    cityGroup: new THREE.Group(),
    vehicles: [],
    accentMeshes: [],
    hasSecondFloor: false,
    // Staircase ramp bounds (Right-side staircase from z = +5.6 -> +0.8, x = 8.4..10.4)
    stairBounds: { minX: 8.1, maxX: 10.6, bottomZ: 5.8, topZ: 0.8 }
  };

  scene.add(world.cityGroup);
  scene.add(world.floorGroup);
  scene.add(world.secondFloorGroup);
  scene.add(world.exteriorDesignGroup);
  scene.add(world.decorGroup);

  // ================= 1. KERALA CITY & BUSY MAIN ROAD OUTSIDE THE HOTEL =================
  buildOutsideKeralaCity(world);

  // ================= 2. GROUND FLOOR WALLS (With Front City-View Windows!) =================
  const wallBack = new THREE.Mesh(new THREE.BoxGeometry(22.4, 4.2, 0.45), getMat(0x4a5568, 0.7));
  wallBack.position.set(0, 2.1, -8.2);
  wallBack.receiveShadow = true;
  scene.add(wallBack);

  const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.2, 16.8), getMat(0x4a5568, 0.7));
  wallLeft.position.set(-11.0, 2.1, 0);
  wallLeft.receiveShadow = true;
  scene.add(wallLeft);

  const wallRight = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.2, 16.8), getMat(0x4a5568, 0.7));
  wallRight.position.set(11.0, 2.1, 0);
  wallRight.receiveShadow = true;
  scene.add(wallRight);

  // Front Low Glass-Window Walls so Chefs & Guests in 1st-Person see the bustling City & Autos outside!
  const frontWallL = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.1, 0.35), getMat(0x4a5568, 0.65));
  frontWallL.position.set(-6.9, 0.55, 8.2);
  const frontWallR = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.1, 0.35), getMat(0x4a5568, 0.65));
  frontWallR.position.set(6.9, 0.55, 8.2);
  scene.add(frontWallL, frontWallR);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.22,
    roughness: 0.1,
    metalness: 0.5
  });
  const frontGlassL = new THREE.Mesh(new THREE.BoxGeometry(8.0, 2.4, 0.08), glassMat);
  frontGlassL.position.set(-6.9, 2.3, 8.2);
  const frontGlassR = frontGlassL.clone();
  frontGlassR.position.set(6.9, 2.3, 8.2);
  scene.add(frontGlassL, frontGlassR);

  world.wallMeshes.push(wallBack, wallLeft, wallRight, frontWallL, frontWallR);

  // Grand Hotel Signboard Inside Kitchen ("★ റഹ്മത്ത് ഹോട്ടൽ ★")
  const signTex = makeSignTexture('★ റഹ്മത്ത് ഹോട്ടൽ ★', 'RAHMATH HOTEL • KOZHIKODE');
  const signFrame = new THREE.Mesh(
    new THREE.BoxGeometry(8.8, 1.35, 0.25),
    new THREE.MeshBasicMaterial({ map: signTex })
  );
  signFrame.position.set(0, 2.85, -7.88);
  scene.add(signFrame);

  const signGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(9.05, 1.52, 0.16), getMat(0xe9c46a, 0.25, 0.75));
  signGoldTrim.position.set(0, 2.85, -7.96);
  scene.add(signGoldTrim);
  world.accentMeshes.push(signGoldTrim);

  // Front Outdoor Street-Facing Signboard Arch (Above Main Entrance at z = +8.3)
  const outSignFrame = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 1.15, 0.3),
    new THREE.MeshBasicMaterial({ map: signTex })
  );
  outSignFrame.position.set(0, 3.85, 8.32);
  scene.add(outSignFrame);

  // Kitchen / Dining Divider Half-Wall & Pass-Through Archway
  const dividerLeft = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.05, 0.4), getMat(0x2b2d42, 0.5));
  dividerLeft.position.set(-7.2, 0.525, -0.4);
  dividerLeft.castShadow = true;
  dividerLeft.receiveShadow = true;
  scene.add(dividerLeft);

  const dividerRight = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.05, 0.4), getMat(0x2b2d42, 0.5));
  dividerRight.position.set(6.6, 0.525, -0.4);
  dividerRight.castShadow = true;
  dividerRight.receiveShadow = true;
  scene.add(dividerRight);

  // Entrance Red Carpet Mat at Front Door (z = +8.2)
  const entranceArch = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, 2.0), getMat(0x9b2226, 0.7));
  entranceArch.position.set(0, 0.02, 7.9);
  scene.add(entranceArch);
  world.accentMeshes.push(entranceArch);

  // ================= 3. SECOND FLOOR MEZZANINE + STAIRCASE (Unlocks at Hotel Level 3!) =================
  buildSecondFloorStructure(world, glassMat);

  // ================= 4. KITCHEN STATIONS (Ground Floor North Zone) =================
  const addStation = (cfg) => {
    const st = createStationMesh(cfg);
    scene.add(st.group);
    world.stations.push(st);
    return st;
  };

  addStation({
    id: 'pantry_bakery',
    type: 'pantry',
    title: 'അരി, പൊറോട്ട & പത്തിരി (Rice & Breads)',
    icon: '🍚',
    x: -9.6,
    z: -6.4,
    color: 0xd99b52,
    items: ['porotta', 'rice', 'pathiri', 'maida_dough']
  });
  addStation({
    id: 'pantry_protein',
    type: 'pantry',
    title: 'ബീഫ്, ചിക്കൻ, മീൻ & കല്ലുമ്മക്കായ',
    icon: '🥩',
    x: -9.6,
    z: -4.2,
    color: 0xc1121f,
    items: ['meat', 'chicken', 'fish', 'kallummakaya', 'egg']
  });
  addStation({
    id: 'pantry_produce',
    type: 'pantry',
    title: 'നേന്ത്രപ്പഴം, സവാള & കപ്പ (Pazham & Veg)',
    icon: '🍌',
    x: -9.6,
    z: -2.0,
    color: 0x40916c,
    items: ['pazham', 'onion', 'tapioca', 'lemon_fruit']
  });
  addStation({
    id: 'pantry_dairy',
    type: 'pantry',
    title: 'മസാല, ചായപ്പൊടി & നെയ്യ് (Masala & Tea)',
    icon: '🌶️',
    x: -6.8,
    z: -7.1,
    color: 0xf4a261,
    items: ['spice', 'tea_powder', 'milk_ice', 'ghee_sweet']
  });

  addStation({
    id: 'chop_1',
    type: 'chop',
    toolKey: 'chop',
    title: 'Cutting Board #1',
    icon: '🔪',
    x: -4.2,
    z: -7.1,
    color: 0x8d99ae
  });
  addStation({
    id: 'chop_2',
    type: 'chop',
    toolKey: 'chop',
    title: 'Cutting Board #2',
    icon: '🔪',
    x: -2.0,
    z: -7.1,
    color: 0x8d99ae
  });

  addStation({
    id: 'grill_1',
    type: 'grill',
    toolKey: 'grill',
    title: 'Biryani & Roast Stove #1',
    icon: '🔥',
    x: 0.4,
    z: -7.1,
    color: 0xe63946
  });
  addStation({
    id: 'grill_2',
    type: 'grill',
    toolKey: 'grill',
    title: 'Biryani & Roast Stove #2',
    icon: '🔥',
    x: 2.6,
    z: -7.1,
    color: 0xe63946
  });

  addStation({
    id: 'fryer_1',
    type: 'fryer',
    toolKey: 'fryer',
    title: 'Pazham Pori & Chicken Fryer',
    icon: '🍟',
    x: 4.9,
    z: -7.1,
    color: 0xffb703
  });

  addStation({
    id: 'oven_1',
    type: 'oven',
    toolKey: 'oven',
    title: 'Shawarma & Brick Oven',
    icon: '🍕',
    x: 7.3,
    z: -7.1,
    color: 0xbc4749
  });

  addStation({
    id: 'drink_1',
    type: 'drink',
    toolKey: 'drink',
    title: 'Chaya & Kulukki Counter',
    icon: '☕',
    x: 9.6,
    z: -5.4,
    color: 0x6f4e37
  });

  addStation({
    id: 'plate_stack',
    type: 'plates',
    title: 'Clean Banana Leaf Plates',
    icon: '🍽️',
    x: -5.5,
    z: -0.4,
    color: 0xf8f9fa
  });

  addStation({
    id: 'counter_1',
    type: 'counter',
    title: 'Plating Counter #1',
    icon: '✨',
    x: -3.2,
    z: -3.6,
    color: 0xe5e5e5
  });
  addStation({
    id: 'counter_2',
    type: 'counter',
    title: 'Plating Counter #2',
    icon: '✨',
    x: -1.0,
    z: -3.6,
    color: 0xe5e5e5
  });
  addStation({
    id: 'counter_3',
    type: 'counter',
    title: 'Plating Counter #3',
    icon: '✨',
    x: 1.2,
    z: -3.6,
    color: 0xe5e5e5
  });
  addStation({
    id: 'counter_4',
    type: 'counter',
    title: 'Pass Counter #4',
    icon: '🛎️',
    x: 4.4,
    z: -0.4,
    color: 0xe9c46a
  });

  addStation({
    id: 'trash_bin',
    type: 'trash',
    title: 'Waste Bin',
    icon: '🗑️',
    x: 9.6,
    z: -2.4,
    color: 0x343a40
  });

  // ================= 5. 12 DINING TABLES (6 Ground Floor + 6 Upstairs 2nd Floor!) =================
  const tableCoords = [
    // Ground Floor Tables (id 0..5)
    { id: 0, x: -6.8, y: 0, z: 2.5, floor: 1 },
    { id: 1, x: -2.3, y: 0, z: 2.5, floor: 1 },
    { id: 2, x: 2.3, y: 0, z: 2.5, floor: 1 },
    { id: 3, x: 6.0, y: 0, z: 2.5, floor: 1 },
    { id: 4, x: -5.2, y: 0, z: 5.6, floor: 1 },
    { id: 5, x: 4.5, y: 0, z: 5.6, floor: 1 },

    // 2nd Floor Rooftop / Balcony VIP Tables (id 6..11, y = FLOOR2_Y = 3.6!)
    // Placed on the spacious L-shaped / Mezzanine 2nd Floor Terrace (z = 1.6..6.8, x = -9.2..+7.2)
    { id: 6, x: -7.2, y: FLOOR2_Y, z: 3.0, floor: 2 },
    { id: 7, x: -2.6, y: FLOOR2_Y, z: 3.0, floor: 2 },
    { id: 8, x: 2.0, y: FLOOR2_Y, z: 3.0, floor: 2 },
    { id: 9, x: -7.2, y: FLOOR2_Y, z: 5.8, floor: 2 },
    { id: 10, x: -2.6, y: FLOOR2_Y, z: 5.8, floor: 2 },
    { id: 11, x: 2.0, y: FLOOR2_Y, z: 5.8, floor: 2 }
  ];

  tableCoords.forEach((tc) => {
    const tbl = createDiningTable(tc.id, tc.x, tc.y, tc.z, tc.floor);
    scene.add(tbl.group);
    world.tables.push(tbl);
  });

  applyHotelTierVisuals(world, 1, 1, {});
  return world;
}

function makeSignTexture(line1, line2, bg = '#141b29', border = '#fbbf24') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 192);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 1008, 176);
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 70px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(line1, 512, 76);
  ctx.fillStyle = '#4ade80';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(line2, 512, 146);
  return new THREE.CanvasTexture(canvas);
}

// Builds a vibrant Kerala City outside the hotel (Asphalt Road, Zebra Crossing, Shops, Skyscrapers, Coconut Palms, Streetlights & Moving Traffic!)
function buildOutsideKeralaCity(world) {
  const cg = world.cityGroup;

  // Lush Kerala Green Ground
  const terrain = new THREE.Mesh(
    new THREE.PlaneGeometry(160, 160),
    new THREE.MeshStandardMaterial({ color: 0x1e3528, roughness: 0.92 })
  );
  terrain.rotation.x = -Math.PI / 2;
  terrain.position.y = -0.08;
  terrain.receiveShadow = true;
  cg.add(terrain);

  // Sidewalk Pavement right outside hotel entrance (z = 8.2 to 11.2)
  const sidewalkNear = new THREE.Mesh(new THREE.BoxGeometry(90, 0.1, 3.2), getMat(0x94a3b8, 0.8));
  sidewalkNear.position.set(0, -0.01, 9.7);
  sidewalkNear.receiveShadow = true;
  cg.add(sidewalkNear);

  // Main Two-Lane City Asphalt Road (z = 11.3 to 19.3)
  const road = new THREE.Mesh(new THREE.PlaneGeometry(130, 8.2), getMat(0x1f2937, 0.85));
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, -0.02, 15.3);
  road.receiveShadow = true;
  cg.add(road);

  // Dashed Center Road Divider Stripes + Zebra Crossing in front of Hotel!
  for (let x = -56; x <= 56; x += 4.5) {
    const dash = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.22), getMat(0xfacc15, 0.5));
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(x, 0.0, 15.3);
    cg.add(dash);
  }
  for (let i = -3; i <= 3; i++) {
    const zStripe = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.45), getMat(0xf8fafc, 0.5));
    zStripe.rotation.x = -Math.PI / 2;
    zStripe.position.set(0, 0.005, 12.2 + (i + 3) * 0.95);
    cg.add(zStripe);
  }

  // Far Sidewalk across the street (z = 19.4 to 22.5)
  const sidewalkFar = new THREE.Mesh(new THREE.BoxGeometry(90, 0.12, 3.4), getMat(0x94a3b8, 0.8));
  sidewalkFar.position.set(0, 0.0, 21.0);
  cg.add(sidewalkFar);

  // Across-the-Street Kerala Shops & Colorful City Skyline Buildings!
  const buildings = [
    { x: -28, z: 26.5, w: 8, h: 14, d: 7, col: 0x334155, sign: 'KERALA TEXTILES' },
    { x: -18, z: 25.5, w: 7.5, h: 9.5, d: 6.5, col: 0x0f766e, sign: 'MALABAR BAKERY' },
    { x: -9, z: 26.0, w: 7.8, h: 12.5, d: 6.5, col: 0x7c2d12, sign: 'KOZHIKODE HALWA' },
    { x: 0, z: 27.0, w: 9.2, h: 17.0, d: 7.5, col: 0x1e3a8a, sign: 'CITY MALL 3D' },
    { x: 9.5, z: 25.5, w: 7.4, h: 10.5, d: 6.5, col: 0x6b21a8, sign: 'GOLD JEWELLERS' },
    { x: 19, z: 26.0, w: 8.2, h: 15.0, d: 7, col: 0x374151, sign: 'METRO TOWER' },
    { x: 29, z: 26.5, w: 8.5, h: 11.5, d: 7, col: 0x991b1b, sign: 'CINEMA TALKIES' },
    // Flanking Buildings left & right of Rahmath Hotel
    { x: -20, z: 1.5, w: 8.5, h: 11.0, d: 12, col: 0x334155, sign: '' },
    { x: 20, z: 1.5, w: 8.5, h: 12.5, d: 12, col: 0x1e293b, sign: '' },
    // Background Skyline behind kitchen (visible when turning around or from 2nd floor!)
    { x: -22, z: -18, w: 9, h: 18, d: 8, col: 0x1e293b, sign: '' },
    { x: -8, z: -20, w: 10, h: 22, d: 8, col: 0x172554, sign: '' },
    { x: 8, z: -19, w: 9.5, h: 19, d: 8, col: 0x312e81, sign: '' },
    { x: 23, z: -18, w: 9, h: 16, d: 8, col: 0x1e293b, sign: '' }
  ];

  const winLitMat = getMat(0xfef08a, 0.3, 0.1, 0xca8a04);
  buildings.forEach((b) => {
    const bMesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), getMat(b.col, 0.7));
    bMesh.position.set(b.x, b.h / 2, b.z);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    cg.add(bMesh);

    // Lit Windows on Front Face
    const rows = Math.floor(b.h / 2.4);
    const cols = Math.max(2, Math.floor(b.w / 2.2));
    for (let r = 1; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if ((r + c) % 3 === 0) continue;
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.15), winLitMat);
        const wx = b.x - ((cols - 1) * 1.8) / 2 + c * 1.8;
        const wy = r * 2.2 + 0.6;
        const wz = b.z > 0 ? b.z - b.d / 2 - 0.04 : b.z + b.d / 2 + 0.04;
        win.position.set(wx, wy, wz);
        if (b.z > 0) win.rotation.y = Math.PI;
        cg.add(win);
      }
    }

    if (b.sign) {
      const sTex = makeSignTexture(b.sign, '★ OPEN ★', '#0f172a', '#38bdf8');
      const sb = new THREE.Mesh(
        new THREE.PlaneGeometry(b.w * 0.85, 1.1),
        new THREE.MeshBasicMaterial({ map: sTex })
      );
      sb.position.set(b.x, 2.6, b.z - b.d / 2 - 0.06);
      sb.rotation.y = Math.PI;
      cg.add(sb);
    }
  });

  // Kerala Coconut Palm Trees & Warm Streetlights along Boulevard!
  const treeX = [-24, -14, -6.5, 6.5, 14, 24];
  treeX.forEach((tx, idx) => {
    addCoconutPalm(cg, tx, idx % 2 === 0 ? 10.2 : 20.2);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 4.6, 8), getMat(0x475569, 0.4, 0.7));
    pole.position.set(tx + 2.2, 2.3, 10.8);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), getMat(0xfef08a, 0.2, 0.1, 0xf59e0b));
    lamp.position.set(tx + 2.2, 4.65, 11.1);
    cg.add(pole, lamp);
  });

  // Outdoor Street Benches & Kozhikode Halwa/Tea Stall Details along the Sidewalk so walking outside feels alive!
  [-8.5, 8.5, -16, 16].forEach((bx, bi) => {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.45, 0.65), getMat(0x78350f, 0.7));
    bench.position.set(bx, 0.25, bi < 2 ? 9.8 : 20.6);
    bench.castShadow = true;
    cg.add(bench);
  });

  // Animated Moving Vehicles: Yellow/Black Kerala Auto-Rickshaws, Red KSRTC Minibus & Cars!
  const vehicleSpecs = [
    { kind: 'auto', laneZ: 13.4, dir: 1, speed: 6.5, x: -35, color: 0xfacc15 },
    { kind: 'car', laneZ: 13.4, dir: 1, speed: 9.2, x: -5, color: 0x38bdf8 },
    { kind: 'bus', laneZ: 17.2, dir: -1, speed: 7.4, x: 28, color: 0xdc2626 }, // Red KSRTC!
    { kind: 'auto', laneZ: 17.2, dir: -1, speed: 6.0, x: -12, color: 0xfacc15 },
    { kind: 'car', laneZ: 13.4, dir: 1, speed: 8.4, x: 22, color: 0x22c55e }
  ];

  vehicleSpecs.forEach((vs) => {
    const vMesh = createCityVehicle(vs.kind, vs.color);
    vMesh.position.set(vs.x, 0, vs.laneZ);
    vMesh.rotation.y = vs.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    cg.add(vMesh);
    world.vehicles.push({ ...vs, mesh: vMesh });
  });
}

function addCoconutPalm(parent, x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 5.2, 8), getMat(0x78350f, 0.85));
  trunk.position.y = 2.6;
  trunk.rotation.z = 0.08;
  g.add(trunk);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 2.2), getMat(0x15803d, 0.65));
    frond.position.set(Math.cos(ang) * 0.95 - 0.2, 5.1, Math.sin(ang) * 0.95);
    frond.rotation.y = -ang + Math.PI / 2;
    frond.rotation.x = 0.35;
    g.add(frond);
  }
  parent.add(g);
}

function createCityVehicle(kind, color) {
  const g = new THREE.Group();
  if (kind === 'auto') {
    // Classic Yellow & Black Kerala Auto-Rickshaw!
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 1.8), getMat(0x18181b, 0.6));
    lower.position.y = 0.42;
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.68, 1.65), getMat(0xfacc15, 0.4));
    hood.position.set(0, 1.02, -0.05);
    g.add(lower, hood);
  } else if (kind === 'bus') {
    // Iconic Red & Yellow KSRTC Express Bus!
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.85, 4.6), getMat(0xdc2626, 0.5));
    body.position.y = 1.15;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.32, 4.62), getMat(0xfacc15, 0.4));
    stripe.position.y = 0.95;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.55, 4.2), getMat(0xbae6fd, 0.2, 0.5));
    glass.position.y = 1.62;
    g.add(body, stripe, glass);
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.55, 2.8), getMat(color, 0.35, 0.3));
    body.position.y = 0.48;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.48, 1.5), getMat(0xe2e8f0, 0.2, 0.5));
    cabin.position.set(0, 0.96, -0.1);
    g.add(body, cabin);
  }

  // Headlights
  const hl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), getMat(0xfef9c3, 0.2, 0, 0xfacc15));
  hl.position.set(-0.45, 0.5, kind === 'bus' ? 2.32 : 1.38);
  const hr = hl.clone();
  hr.position.x = 0.45;
  g.add(hl, hr);
  return g;
}

// Builds the Walkable 2nd Floor Mezzanine Deck, Balustrade Railings, Upper Walls & Right-Side Staircase!
function buildSecondFloorStructure(world, glassMat) {
  const fg2 = world.secondFloorGroup;

  // Mezzanine Deck Slab covering Dining Zone (x = -10.8..+8.0, z = +1.0..+8.0 at y = FLOOR2_Y = 3.6)
  // Leaves x = +8.0..+10.8 open on the right side for the Grand Staircase!
  const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(18.8, 0.26, 7.0), getMat(0xf1f5f9, 0.35, 0.15));
  deckSlab.position.set(-1.4, FLOOR2_Y - 0.13, 4.5);
  deckSlab.castShadow = true;
  deckSlab.receiveShadow = true;
  fg2.add(deckSlab);

  // Top Stair Landing Bridge connecting Staircase top (x = 8.0..10.8, z = -0.2..+1.4) to the Mezzanine Deck!
  const landing = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.26, 2.2), getMat(0xf1f5f9, 0.35, 0.15));
  landing.position.set(8.7, FLOOR2_Y - 0.13, 0.7);
  fg2.add(landing);

  // Walkable 12-Step Grand Staircase along Right Hall Wall (x = 9.35, climbing from z = +5.8 [y=0] up to z = +0.8 [y=3.6]!)
  const numSteps = 14;
  for (let i = 0; i < numSteps; i++) {
    const frac = (i + 0.5) / numSteps;
    const stepY = frac * FLOOR2_Y;
    const stepZ = 5.8 - frac * 5.0;
    const stepMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.24, 0.44),
      getMat(i % 2 === 0 ? 0xfef3c7 : 0xd97706, 0.35, 0.25)
    );
    stepMesh.position.set(9.35, stepY - 0.1, stepZ);
    stepMesh.castShadow = true;
    stepMesh.receiveShadow = true;
    fg2.add(stepMesh);
  }

  // Stair Handrail
  const railSlope = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 6.25), getMat(0xfbbf24, 0.25, 0.8));
  railSlope.position.set(8.2, FLOOR2_Y * 0.5 + 0.85, 3.3);
  railSlope.rotation.x = Math.atan2(FLOOR2_Y, 5.0);
  fg2.add(railSlope);

  // 2nd Floor Glass & Gold Balcony Railing overlooking Kitchen (at z = +1.05) and overlooking City Street (at z = +7.95)!
  const innerRail = new THREE.Mesh(new THREE.BoxGeometry(17.6, 1.0, 0.1), glassMat);
  innerRail.position.set(-2.0, FLOOR2_Y + 0.5, 1.05);
  const innerGoldTop = new THREE.Mesh(new THREE.BoxGeometry(17.7, 0.09, 0.16), getMat(0xfbbf24, 0.25, 0.8));
  innerGoldTop.position.set(-2.0, FLOOR2_Y + 1.02, 1.05);
  fg2.add(innerRail, innerGoldTop);

  const cityBalconyRail = new THREE.Mesh(new THREE.BoxGeometry(21.6, 1.05, 0.12), glassMat);
  cityBalconyRail.position.set(0, FLOOR2_Y + 0.52, 8.05);
  const cityGoldTop = new THREE.Mesh(new THREE.BoxGeometry(21.8, 0.1, 0.18), getMat(0xfbbf24, 0.25, 0.8));
  cityGoldTop.position.set(0, FLOOR2_Y + 1.06, 8.05);
  fg2.add(cityBalconyRail, cityGoldTop);

  // Upper 2nd-Story Side & Back Walls so the whole Hotel visibly grows into a 2-Story Building!
  const upBack = new THREE.Mesh(new THREE.BoxGeometry(22.4, 3.8, 0.45), getMat(0x2b4c59, 0.65));
  upBack.position.set(0, 6.0, -8.2);
  const upLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.8, 16.8), getMat(0x2b4c59, 0.65));
  upLeft.position.set(-11.0, 6.0, 0);
  const upRight = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.8, 16.8), getMat(0x2b4c59, 0.65));
  upRight.position.set(11.0, 6.0, 0);
  fg2.add(upBack, upLeft, upRight);
  world.upperWallMeshes.push(upBack, upLeft, upRight);

  // Support Columns under 2nd Floor Mezzanine
  [-8.5, -2.5, 3.5, 7.6].forEach((cx) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, FLOOR2_Y, 12), getMat(0xf8fafc, 0.3, 0.3));
    pillar.position.set(cx, FLOOR2_Y / 2, 1.15);
    fg2.add(pillar);
  });

  fg2.visible = false;
}

export function updateCityTraffic(world, dt) {
  for (const v of world.vehicles) {
    v.x += v.dir * v.speed * dt;
    if (v.dir > 0 && v.x > 58) v.x = -58;
    if (v.dir < 0 && v.x < -58) v.x = 58;
    v.mesh.position.x = v.x;
  }
}

function createStationMesh(cfg) {
  const group = new THREE.Group();
  group.position.set(cfg.x, 0, cfg.z);

  const baseMat = getMat(0x2b2d42, 0.5, 0.25);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.92, 1.45), baseMat);
  base.position.y = 0.46;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const topMat = getMat(cfg.color, 0.35, 0.2);
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 1.55), topMat);
  top.position.y = 0.96;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  const upgradeTrim = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.06, 1.6),
    new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.7, roughness: 0.25 })
  );
  upgradeTrim.position.y = 0.89;
  group.add(upgradeTrim);

  let activeGlow = null;
  if (cfg.type === 'grill') {
    const grate = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.06, 1.0), getMat(0x1a1a1a, 0.6, 0.6));
    grate.position.y = 1.04;
    group.add(grate);
    activeGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 0.85),
      new THREE.MeshBasicMaterial({ color: 0xff4d00, transparent: true, opacity: 0.0 })
    );
    activeGlow.rotation.x = -Math.PI / 2;
    activeGlow.position.y = 1.08;
    group.add(activeGlow);
  } else if (cfg.type === 'fryer') {
    const vat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.14, 0.95), getMat(0xf4a261, 0.25, 0.3));
    vat.position.y = 1.04;
    group.add(vat);
    activeGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.05, 0.8),
      new THREE.MeshBasicMaterial({ color: 0xffe66d, transparent: true, opacity: 0.35 })
    );
    activeGlow.rotation.x = -Math.PI / 2;
    activeGlow.position.y = 1.12;
    group.add(activeGlow);
  } else if (cfg.type === 'oven') {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.78, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      getMat(0x9e2a2b, 0.65)
    );
    dome.position.y = 1.0;
    dome.castShadow = true;
    group.add(dome);
    const hearth = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.42, 0.3),
      new THREE.MeshStandardMaterial({ color: 0xff6b00, emissive: 0xcc3300, roughness: 0.4 })
    );
    hearth.position.set(0, 1.2, 0.6);
    group.add(hearth);
    activeGlow = hearth;
  } else if (cfg.type === 'chop') {
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.85), getMat(0xe6ccb2, 0.6));
    board.position.y = 1.04;
    const knifeBlade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.45), getMat(0xe5e5e5, 0.2, 0.85));
    knifeBlade.position.set(0.45, 1.09, 0);
    group.add(board, knifeBlade);
  } else if (cfg.type === 'drink') {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.75, 0.65), getMat(0x3d2c2e, 0.3, 0.5));
    tower.position.set(0, 1.38, -0.25);
    group.add(tower);
  } else if (cfg.type === 'plates') {
    for (let i = 0; i < 4; i++) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.27, 0.05, 18), getMat(0xffffff, 0.2));
      p.position.y = 1.05 + i * 0.06;
      group.add(p);
    }
  } else if (cfg.type === 'trash') {
    base.scale.set(0.7, 0.9, 0.7);
    top.scale.set(0.72, 1, 0.72);
  } else if (cfg.type === 'pantry') {
    for (let i = 0; i < 2; i++) {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.55), getMat(0xddb892, 0.7));
      crate.position.set((i - 0.5) * 0.76, 1.12, 0);
      group.add(crate);
    }
  }

  const highlightRing = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 1.12, 28),
    new THREE.MeshBasicMaterial({ color: 0x00f5d4, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
  );
  highlightRing.rotation.x = -Math.PI / 2;
  highlightRing.position.y = 0.04;
  group.add(highlightRing);

  const itemAnchor = new THREE.Group();
  itemAnchor.position.set(0, 1.06, 0);
  group.add(itemAnchor);

  return {
    ...cfg,
    y: 0,
    group,
    top,
    upgradeTrim,
    activeGlow,
    highlightRing,
    itemAnchor,
    heldItem: null,
    processTimer: 0,
    processDuration: 0,
    processOutput: null,
    claimedByBot: false
  };
}

function createDiningTable(id, x, y, z, floor = 1) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.35, 0.78, 14), getMat(0x2b2d42, 0.4, 0.5));
  leg.position.y = 0.39;
  leg.castShadow = true;
  group.add(leg);

  const tabletop = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.1, 24), getMat(0xfafafa, 0.4));
  tabletop.position.y = 0.82;
  tabletop.castShadow = true;
  tabletop.receiveShadow = true;
  group.add(tabletop);

  const clothTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.98, 0.16, 24), getMat(0xe63946, 0.55));
  clothTrim.position.y = 0.76;
  group.add(clothTrim);

  const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.16, 10), getMat(0xfff3b0, 0.3, 0, 0x553300));
  candle.position.set(0, 0.95, 0);
  group.add(candle);

  const chair1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.46, 14), getMat(0x6d597a, 0.6));
  chair1.position.set(0, 0.23, -1.12);
  chair1.castShadow = true;
  group.add(chair1);

  const chair2 = chair1.clone();
  chair2.position.set(0, 0.23, 1.12);
  group.add(chair2);

  const highlightRing = new THREE.Mesh(
    new THREE.RingGeometry(1.05, 1.22, 28),
    new THREE.MeshBasicMaterial({ color: 0xffd166, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
  );
  highlightRing.rotation.x = -Math.PI / 2;
  highlightRing.position.y = 0.04;
  group.add(highlightRing);

  const dishAnchor = new THREE.Group();
  dishAnchor.position.set(0, 0.88, -0.25);
  group.add(dishAnchor);

  return {
    id,
    x,
    y,
    z,
    floor,
    group,
    clothTrim,
    highlightRing,
    dishAnchor,
    unlocked: id < 2,
    customer: null,
    servedMesh: null
  };
}

// Rebuilds Hotel Architecture, 2nd Floor Visibility, Facade Domes/Neon Arches, Floor Tiles & Decor on every Upgrade!
export function applyHotelTierVisuals(world, hotelLevel, decorLevel, toolLevels = {}) {
  const tier = HOTEL_TIERS[Math.min(hotelLevel - 1, HOTEL_TIERS.length - 1)];

  // Toggle 2nd Floor Mezzanine & Staircase (Unlocked from Hotel Level 3+!)
  world.hasSecondFloor = hotelLevel >= 3;
  world.secondFloorGroup.visible = world.hasSecondFloor;

  // Update Ground & 2nd-Story Walls
  world.wallMeshes.forEach((w) => {
    w.material = getMat(tier.wallColor, 0.65, 0.1);
  });
  world.upperWallMeshes.forEach((w) => {
    w.material = getMat(tier.wallColor, 0.6, 0.15);
  });

  world.accentMeshes.forEach((a) => {
    a.material = getMat(tier.accentColor, 0.35, 0.55);
  });

  // Rebuild Progressive Exterior & Architectural Upgrades (Changes visibly every Hotel Upgrade!)
  while (world.exteriorDesignGroup.children.length > 0) {
    world.exteriorDesignGroup.remove(world.exteriorDesignGroup.children[0]);
  }

  if (hotelLevel === 1) {
    // Tier 1 Thattukada Striped Awning Canopy at Entrance
    const awning = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.18, 1.8), getMat(0xd97706, 0.7));
    awning.position.set(0, 3.1, 8.9);
    awning.rotation.x = 0.22;
    world.exteriorDesignGroup.add(awning);
  } else if (hotelLevel === 2) {
    // Tier 2 Chayakada Warm Lantern Archway
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.22, 2.0), getMat(0xb45309, 0.5));
    canopy.position.set(0, 3.25, 8.9);
    world.exteriorDesignGroup.add(canopy);
    [-3.5, 3.5].forEach((lx) => {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), getMat(0xfef08a, 0.2, 0, 0xea580c));
      lantern.position.set(lx, 2.85, 8.9);
      world.exteriorDesignGroup.add(lantern);
    });
  }

  if (hotelLevel >= 3) {
    // 2-Story Grand Entrance Portico Pillars + Neon Roof Trim!
    [-2.6, 2.6].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 7.6, 14), getMat(0xf8fafc, 0.25, 0.3));
      col.position.set(px, 3.8, 8.55);
      world.exteriorDesignGroup.add(col);
    });
    const porticoTop = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.55, 1.6), getMat(tier.accentColor, 0.3, 0.6));
    porticoTop.position.set(0, 7.75, 8.55);
    world.exteriorDesignGroup.add(porticoTop);
  }

  if (hotelLevel >= 5) {
    // Malabar Palace Arches & Glowing Roof Neon Strips!
    const neonFront = new THREE.Mesh(
      new THREE.BoxGeometry(22.2, 0.18, 0.18),
      getMat(tier.accentColor, 0.1, 0.5, tier.accentColor)
    );
    neonFront.position.set(0, 7.92, 8.25);
    world.exteriorDesignGroup.add(neonFront);
  }

  if (hotelLevel >= 7) {
    // Royal Darbar Golden Domes atop the 2nd Story Roof!
    [-8.5, 0, 8.5].forEach((dx, idx) => {
      const r = idx === 1 ? 1.85 : 1.15;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(r, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
        getMat(0xffd700, 0.2, 0.88, 0x443300)
      );
      dome.position.set(dx, 7.85, idx === 1 ? 7.8 : -7.6);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.9, 10), getMat(0xffd700, 0.15, 0.95));
      finial.position.set(dx, 7.85 + r + 0.35, idx === 1 ? 7.8 : -7.6);
      world.exteriorDesignGroup.add(dome, finial);
    });
  }

  // Rebuild Ground Checkerboard Luxury Floor
  while (world.floorGroup.children.length > 0) {
    world.floorGroup.remove(world.floorGroup.children[0]);
  }
  const tileW = 2.2;
  for (let ix = -5; ix < 5; ix++) {
    for (let iz = -4; iz < 4; iz++) {
      const isKitchen = iz < 0;
      const checker = (ix + iz) % 2 === 0;
      const color = isKitchen
        ? checker
          ? 0x343a40
          : 0x495057
        : checker
          ? tier.floorColor1
          : tier.floorColor2;
      const tile = new THREE.Mesh(
        new THREE.PlaneGeometry(tileW, 2.05),
        getMat(color, isKitchen ? 0.45 : 0.25, isKitchen ? 0.1 : 0.15)
      );
      tile.rotation.x = -Math.PI / 2;
      tile.position.set((ix + 0.5) * tileW, 0.0, (iz + 0.5) * 2.05);
      tile.receiveShadow = true;
      world.floorGroup.add(tile);
    }
  }

  // Unlock tables (both Ground Floor & 2nd Floor!) according to Hotel Tier
  world.tables.forEach((tbl, idx) => {
    tbl.unlocked = idx < tier.tables && (tbl.floor === 1 || world.hasSecondFloor);
    tbl.group.visible = tbl.unlocked;
    tbl.clothTrim.material = getMat(tier.accentColor, 0.45, 0.2);
  });

  // Update station metallic trim based on tool upgrade level
  const tierTrimColors = [0x6c757d, 0x4ea8de, 0x52b788, 0x9b5de5, 0xf4a261, 0xffbe0b, 0xff006e, 0x00f5d4];
  world.stations.forEach((st) => {
    if (st.toolKey && toolLevels[st.toolKey]) {
      const lvl = toolLevels[st.toolKey];
      const col = tierTrimColors[Math.min(lvl - 1, tierTrimColors.length - 1)];
      st.upgradeTrim.material = new THREE.MeshStandardMaterial({
        color: col,
        metalness: 0.8,
        roughness: 0.2,
        emissive: lvl >= 5 ? col : 0x000000,
        emissiveIntensity: lvl >= 5 ? 0.25 : 0
      });
    }
  });

  // Rebuild Interior Luxury Decor
  while (world.decorGroup.children.length > 0) {
    world.decorGroup.remove(world.decorGroup.children[0]);
  }
  const luxuryScore = hotelLevel + decorLevel;

  if (luxuryScore >= 3) {
    const plantSpots = [
      [-9.8, 0, 1.2],
      [-9.8, 0, 7.0],
      ...(world.hasSecondFloor ? [[-9.6, FLOOR2_Y, 1.8], [6.8, FLOOR2_Y, 6.8]] : [])
    ];
    plantSpots.forEach(([px, py, pz]) => {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.24, 0.48, 12), getMat(tier.accentColor, 0.4, 0.4));
      pot.position.set(px, py + 0.24, pz);
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5, 1), getMat(0x2d6a4f, 0.6));
      bush.position.set(px, py + 0.8, pz);
      world.decorGroup.add(pot, bush);
    });
  }

  if (luxuryScore >= 5) {
    const carpet = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.025, 7.6), getMat(0x9b2226, 0.7));
    carpet.position.set(0, 0.015, 4.0);
    const goldBorder = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.018, 7.7), getMat(0xffbe0b, 0.3, 0.7));
    goldBorder.position.set(0, 0.01, 4.0);
    world.decorGroup.add(goldBorder, carpet);
  }

  if (luxuryScore >= 9) {
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.8, 0.3, 20), getMat(0xf8f9fa, 0.2, 0.3));
    basin.position.set(0, 0.15, 0.6);
    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.84, 0.26, 20),
      getMat(0x00bbf9, 0.15, 0.2, 0x005577)
    );
    water.position.set(0, 0.2, 0.6);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.8, 12), getMat(0xffd700, 0.2, 0.85));
    spire.position.set(0, 0.6, 0.6);
    world.decorGroup.add(basin, water, spire);
  }
}
