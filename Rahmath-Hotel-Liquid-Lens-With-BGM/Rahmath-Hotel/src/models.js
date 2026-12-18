import * as THREE from 'three';
import { createHumanChef } from './humanChef.js';
import { INGREDIENTS, PROCESSED, RECIPES } from './gameData.js';

// Shared geometry & material helpers for snappy 60fps 3D visuals
const matCache = new Map();
export function getMat(color, roughness = 0.45, metalness = 0.08, emissive = 0x000000) {
  const key = `${color}_${roughness}_${metalness}_${emissive}`;
  if (!matCache.has(key)) {
    matCache.set(
      key,
      new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness,
        emissive
      })
    );
  }
  return matCache.get(key);
}


// Low-poly anatomical details shared by chef and customer without external assets.
function addHumanDetails(group, skin, clothing, headY, chef = false) {
  const mesh = (geometry, color, x, y, z) => {
    const m = new THREE.Mesh(geometry, getMat(color, .78, 0));
    m.position.set(x, y, z); m.castShadow = true; group.add(m); return m;
  };
  const neck = mesh(new THREE.CylinderGeometry(.095, .12, .16, 10), skin, 0, headY - .25, 0);
  for (const side of [-1, 1]) {
    mesh(new THREE.SphereGeometry(.065, 8, 6), skin, side * .255, headY, 0);
    const leg = mesh(new THREE.CapsuleGeometry(.085, .19, 4, 8), 0x252b30, side * .14, .21, -.035);
    const shoe = mesh(new THREE.BoxGeometry(.18, .1, .3), 0x17191c, side * .14, .07, .03);
    if (!chef) {
      mesh(new THREE.CapsuleGeometry(.075, .25, 4, 8), clothing, side * .32, .65, 0);
      mesh(new THREE.SphereGeometry(.075, 8, 6), skin, side * .32, .43, .02);
    }
  }
  const nose = mesh(new THREE.SphereGeometry(.055, 8, 8), skin, 0, headY - .025, .255);
  nose.scale.set(.7, 1.1, 1.3);
  const mouth = mesh(new THREE.BoxGeometry(.09, .014, .015), 0x714d40, 0, headY - .12, .243);
  if (chef) {
    mesh(new THREE.BoxGeometry(.42, .44, .03), 0xe0d9ca, 0, .52, .355);
    mesh(new THREE.BoxGeometry(.19, .1, .025), 0xcac6b9, .08, .62, .38);
    for (const side of [-1, 1]) {
      const arm = mesh(new THREE.CapsuleGeometry(.1, .2, 4, 8), clothing, side * .31, .8, .08);
      arm.rotation.x = -.4;
    }
  }
}

export function detailFirstPersonHands(left, right, parent) {
  for (const hand of [left, right]) {
    hand.material = getMat(0xc48b67, .83, 0);
    hand.scale.set(.86, .65, 1.2);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(new THREE.CapsuleGeometry(.013, .065, 3, 6), hand.material);
      finger.rotation.x = Math.PI / 2;
      finger.position.set((i - 1.5) * .032, -.005, -.075); hand.add(finger);
    }
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(.02, .04, 3, 6), hand.material);
    thumb.position.set(.07, 0, -.01); thumb.rotation.z = -.7; hand.add(thumb);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(.065, .08, .27, 10), getMat(0xe8e3d9, .95, 0));
    sleeve.rotation.x = Math.PI / 2; sleeve.position.copy(hand.position); sleeve.position.z += .19; sleeve.position.y -= .035; parent.add(sleeve);
  }
}

// Detailed procedural chef, retaining gameplay anchors.
export function createChefModel({ isBot = false, primaryColor = 0xffffff, accentColor = 0xe63946 } = {}) {
  if (!isBot) return createHumanChef(accentColor);
  const group = new THREE.Group();

  // Shadow blob
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.48, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  group.add(shadow);

  // Body / Chef Coat
  const bodyGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.78, 16);
  const bodyMat = getMat(isBot ? 0x4cc9f0 : primaryColor, 0.4, isBot ? 0.5 : 0.05);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 0.58;
  body.castShadow = true;
  group.add(body);

  // Apron / Scarf accent
  const scarf = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.065, 10, 20),
    getMat(accentColor, 0.5, 0.1)
  );
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.94;
  group.add(scarf);

  // Chef Buttons
  for (let i = 0; i < 3; i++) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), getMat(0x222222));
    btn.position.set(0, 0.78 - i * 0.16, 0.34);
    group.add(btn);
  }

  // Head
  const headColor = isBot ? 0xd8e2dc : 0xffcdb2;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.29, 18, 16),
    getMat(headColor, 0.45, isBot ? 0.6 : 0.05)
  );
  head.position.y = 1.24;
  head.castShadow = true;
  group.add(head);

  // Eyes
  const eyeColor = isBot ? 0x00f5d4 : 0x1d1d1d;
  const eyeEmissive = isBot ? 0x00bbf9 : 0x000000;
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), getMat(eyeColor, 0.2, 0.2, eyeEmissive));
  const eyeR = eyeL.clone();
  eyeL.position.set(-0.1, 1.27, 0.25);
  eyeR.position.set(0.1, 1.27, 0.25);
  group.add(eyeL, eyeR);

  // Cute Mustache for main chef or Antenna for Bot
  if (!isBot) {
    const stacheL = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.09, 6, 8), getMat(0x4a2c18));
    stacheL.rotation.z = Math.PI / 2.4;
    stacheL.position.set(-0.06, 1.17, 0.27);
    const stacheR = stacheL.clone();
    stacheR.rotation.z = -Math.PI / 2.4;
    stacheR.position.x = 0.06;
    group.add(stacheL, stacheR);
  } else {
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 8), getMat(0x888888, 0.3, 0.8));
    antenna.position.set(0, 1.65, 0);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), getMat(0x00f5d4, 0.2, 0.2, 0x00f5d4));
    bulb.position.set(0, 1.78, 0);
    group.add(antenna, bulb);
  }

  // Tall Toque Blanche (Chef Hat!)
  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.16, 16), getMat(0xffffff, 0.5));
  hatBand.position.y = 1.5;
  hatBand.castShadow = true;
  group.add(hatBand);

  const hatPuff = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), getMat(0xffffff, 0.55));
  hatPuff.scale.set(1, 0.72, 1);
  hatPuff.position.y = 1.68;
  hatPuff.castShadow = true;
  group.add(hatPuff);

  // Hands (extend forward when carrying tray/items)
  const handMat = getMat(headColor, 0.5, isBot ? 0.5 : 0.05);
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), handMat);
  const handR = handL.clone();
  handL.position.set(-0.36, 0.76, 0.22);
  handR.position.set(0.36, 0.76, 0.22);
  group.add(handL, handR);

  // Carry anchor in front of chef
  const carryAnchor = new THREE.Group();
  carryAnchor.position.set(0, 0.92, 0.56);
  group.add(carryAnchor);

  // Funny 3D Cast-Iron Frying Pan / ചട്ടുകം (Swings when bonking friends or customers!)
  const panGroup = new THREE.Group();
  panGroup.position.set(0.44, 0.88, 0.25);
  const panHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.42, 8), getMat(0x222222, 0.4, 0.6));
  panHandle.rotation.x = Math.PI / 2;
  panHandle.position.z = 0.2;
  const panHead = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.06, 16), getMat(0x8e9b9e, 0.38, 0.38, 0x242c2e));
  panHead.position.set(0, 0, 0.48);
  const panRim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.065, 14), getMat(0xa7b4b7, 0.4, 0.35, 0x202627));
  panRim.position.set(0, 0.005, 0.48);
  const steelRim = new THREE.Mesh(new THREE.TorusGeometry(.205, .014, 6, 20), getMat(0xb9c0c2, .25, .85));
  steelRim.rotation.x = Math.PI / 2; steelRim.position.set(0, .04, .48);
  panGroup.add(panHandle, panHead, panRim, steelRim);
  panGroup.visible = false;
  group.add(panGroup);

  // Dizzy Cartoon Stars Halo above head when bonked!
  const dizzyGroup = new THREE.Group();
  dizzyGroup.position.set(0, 1.92, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.085, 0),
      getMat(0xffd700, 0.2, 0.5, 0xaa7700)
    );
    star.position.set(Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36);
    dizzyGroup.add(star);
  }
  dizzyGroup.visible = false;
  group.add(dizzyGroup);

  if (!isBot) addHumanDetails(group, headColor, primaryColor, 1.24, true);
  group.userData = { handL, handR, carryAnchor, body, head, panGroup, dizzyGroup };
  return group;
}

// Creates a 3D Hotel Customer with randomized outfit, hair, VIP crown option
export function createCustomerModel({ isVIP = false } = {}) {
  const group = new THREE.Group();

  const outfitPalette = [0x3a86ff, 0x8338ec, 0xff006e, 0xfb5607, 0x2a9d8f, 0xe76f51, 0x52b788, 0x4361ee];
  const skinPalette = [0xffcdb2, 0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524];
  const hairPalette = [0x1b1b1b, 0x4a2c18, 0xb5651d, 0xd4a373, 0x6d597a];

  const outfitColor = isVIP ? 0xffbe0b : outfitPalette[Math.floor(Math.random() * outfitPalette.length)];
  const skinColor = skinPalette[Math.floor(Math.random() * skinPalette.length)];
  const hairColor = hairPalette[Math.floor(Math.random() * hairPalette.length)];

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 16),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  group.add(shadow);

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.74, 14),
    getMat(outfitColor, 0.45, isVIP ? 0.35 : 0.05)
  );
  body.position.y = 0.54;
  body.castShadow = true;
  group.add(body);

  addHumanDetails(group, skinColor, outfitColor, 1.16);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), getMat(skinColor, 0.8, 0));
  head.position.y = 1.16;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.275, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), getMat(hairColor, 0.7));
  hair.position.y = 1.18;
  hair.rotation.x = -0.18;
  group.add(hair);

  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), getMat(0x111111));
  const eyeR = eyeL.clone();
  eyeL.position.set(-0.09, 1.18, 0.23);
  eyeR.position.set(0.09, 1.18, 0.23);
  group.add(eyeL, eyeR);

  if (isVIP) {
    // Golden Crown for VIP Hotel Critic / Royalty!
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.16, 0.15, 8),
      getMat(0xffd700, 0.2, 0.85, 0x332200)
    );
    crown.position.y = 1.48;
    group.add(crown);
  }

  // Dizzy Cartoon Stars Halo when customer gets bonked!
  const dizzyGroup = new THREE.Group();
  dizzyGroup.position.set(0, 1.65, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.075, 0),
      getMat(0xffbe0b, 0.2, 0.5, 0xaa6600)
    );
    star.position.set(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34);
    dizzyGroup.add(star);
  }
  dizzyGroup.visible = false;
  group.add(dizzyGroup);

  group.userData = { isVIP, body, head, dizzyGroup };
  return group;
}

// Builds distinct 3D food meshes for Raw Ingredients, Processed Items, Plates, and all 20 Finished Dishes!
export function createFoodMesh(itemState) {
  // itemState:
  // { kind: 'item', id: 'meat' }
  // OR { kind: 'plate', components: ['bun', 'cooked_meat'], dishId: 'classic_burger' | null }
  const group = new THREE.Group();

  if (!itemState) return group;

  if (itemState.kind === 'plate') {
    // Porcelain Hotel Plate with Gold Rim
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.28, 0.06, 20), getMat(0xffffff, 0.25, 0.1));
    rim.position.y = 0.03;
    rim.castShadow = true;
    group.add(rim);

    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.015, 8, 24), getMat(0xf4c430, 0.25, 0.7));
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = 0.062;
    group.add(goldRing);

    if (itemState.dishId) {
      const recipe = RECIPES.find((r) => r.id === itemState.dishId);
      if (recipe) {
        const dishVisual = buildFinishedDishVisual(recipe);
        dishVisual.position.y = 0.06;
        group.add(dishVisual);
        return group;
      }
    }

    // Stack unbaked/partial components neatly on plate
    const comps = itemState.components || [];
    comps.forEach((compId, idx) => {
      const sub = buildSingleIngredientVisual(compId);
      sub.scale.setScalar(0.75);
      sub.position.set(
        Math.cos(idx * 2.1) * (comps.length > 1 ? 0.08 : 0),
        0.08 + idx * 0.085,
        Math.sin(idx * 2.1) * (comps.length > 1 ? 0.08 : 0)
      );
      group.add(sub);
    });
    return group;
  }

  // Single raw or processed item
  const single = buildSingleIngredientVisual(itemState.id);
  group.add(single);
  return group;
}

function buildSingleIngredientVisual(id) {
  const g = new THREE.Group();
  const info = INGREDIENTS[id] || PROCESSED[id] || { color: 0xcccccc };
  const c = info.color;

  if (id === 'porotta' || id === 'pathiri' || id === 'bun') {
    // Layered flaky Porotta / Pathiri stack
    for (let i = 0; i < 2; i++) {
      const layer = new THREE.Mesh(new THREE.CylinderGeometry(0.23 - i * 0.01, 0.23, 0.04, 16), getMat(c, 0.55));
      layer.position.y = 0.04 + i * 0.045;
      g.add(layer);
    }
  } else if (id === 'rice' || id === 'cooked_rice') {
    // Bowl/Mound of Kaima Biryani Rice!
    const mound = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), getMat(c, 0.5));
    mound.position.y = 0.02;
    g.add(mound);
    if (id === 'cooked_rice') {
      const garnish = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), getMat(0xd97706, 0.4));
      garnish.position.y = 0.21;
      g.add(garnish);
    }
  } else if (id === 'pazham' || id === 'sliced_pazham' || id === 'fried_pazham') {
    // Nendran Pazham / Golden Pazham Pori strips!
    const count = id === 'pazham' ? 2 : 4;
    for (let i = 0; i < count; i++) {
      const banana = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.34, 10), getMat(c, 0.4));
      banana.rotation.x = Math.PI / 2;
      banana.rotation.z = (i - (count - 1) / 2) * 0.16;
      banana.position.set((i - (count - 1) / 2) * 0.08, 0.07 + (i % 2) * 0.03, 0);
      g.add(banana);
    }
  } else if (id === 'meat' || id === 'chopped_meat' || id === 'cooked_meat') {
    const patty = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 14), getMat(c, 0.5));
    patty.position.y = 0.06;
    g.add(patty);
    if (id === 'cooked_meat') {
      for (let i = -1; i <= 1; i++) {
        const sear = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.015, 0.03), getMat(0x2b1108));
        sear.position.set(0, 0.115, i * 0.08);
        g.add(sear);
      }
    }
  } else if (id.includes('fish')) {
    const fillet = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.18), getMat(c, 0.4));
    fillet.position.y = 0.06;
    g.add(fillet);
  } else if (id.includes('kallummakaya')) {
    for (let i = 0; i < 3; i++) {
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), getMat(c, 0.45));
      shell.scale.set(1.3, 0.65, 0.9);
      shell.position.set((i - 1) * 0.11, 0.07, (i % 2) * 0.05);
      g.add(shell);
    }
  } else if (id.includes('chicken')) {
    const leg = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), getMat(c, 0.5));
    leg.scale.set(1.25, 0.75, 0.9);
    leg.position.y = 0.12;
    g.add(leg);
  } else if (id.includes('onion')) {
    const slice = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 14), getMat(c, 0.35));
    slice.position.y = 0.05;
    g.add(slice);
  } else if (id.includes('tapioca')) {
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), getMat(c, 0.7));
    pot.scale.set(1.2, 0.85, 0.95);
    pot.position.y = 0.14;
    g.add(pot);
  } else if (id === 'egg' || id === 'cooked_egg') {
    if (id === 'egg') {
      const egg = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), getMat(0xfff8eb, 0.35));
      egg.scale.set(0.85, 1.15, 0.85);
      egg.position.y = 0.16;
      g.add(egg);
    } else {
      const white = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.03, 14), getMat(0xffffff, 0.3));
      white.position.y = 0.02;
      const yolk = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), getMat(0xffb703, 0.25));
      yolk.scale.set(1, 0.55, 1);
      yolk.position.y = 0.05;
      g.add(white, yolk);
    }
  } else {
    const blob = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 1), getMat(c, 0.45));
    blob.position.y = 0.16;
    g.add(blob);
  }
  return g;
}

function buildFinishedDishVisual(recipe) {
  const g = new THREE.Group();
  const c1 = recipe.color;
  const c2 = recipe.accentColor;

  switch (recipe.shape) {
    case 'burger':
    case 'burger_tall': {
      const tall = recipe.shape === 'burger_tall';
      const btm = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.08, 16), getMat(0xd99b52));
      btm.position.y = 0.04;
      const patty = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.09, 16), getMat(0x5c2616));
      patty.position.y = 0.12;
      g.add(btm, patty);
      let y = 0.18;
      if (tall) {
        const chz = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.38), getMat(0xffbe0b));
        chz.position.y = y;
        chz.rotation.y = 0.4;
        const grn = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 12), getMat(0x52b788));
        grn.position.y = y + 0.04;
        const patty2 = patty.clone();
        patty2.position.y = y + 0.1;
        g.add(chz, grn, patty2);
        y += 0.16;
      }
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), getMat(0xd99b52));
      top.position.y = y - 0.02;
      g.add(top);
      break;
    }
    case 'pizza': {
      const crust = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.045, 20), getMat(0xe09f3e));
      crust.position.y = 0.025;
      const cheese = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.052, 20), getMat(c2));
      cheese.position.y = 0.03;
      g.add(crust, cheese);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 10), getMat(c1));
        top.position.set(Math.cos(ang) * 0.14, 0.06, Math.sin(ang) * 0.14);
        g.add(top);
      }
      break;
    }
    case 'cup': {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.32, 16), getMat(0xffffff, 0.2));
      cup.position.y = 0.16;
      const drink = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.03, 16), getMat(c1, 0.2));
      drink.position.y = 0.31;
      const foam = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), getMat(c2, 0.4));
      foam.position.y = 0.33;
      foam.scale.set(1, 0.5, 1);
      g.add(cup, drink, foam);
      break;
    }
    case 'bowl': {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.16, 0.16, 18), getMat(0xfafafa, 0.25));
      bowl.position.y = 0.08;
      const fill = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), getMat(c1, 0.45));
      fill.scale.set(1, 0.45, 1);
      fill.position.y = 0.15;
      const garnish = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), getMat(c2));
      garnish.position.y = 0.23;
      g.add(bowl, fill, garnish);
      break;
    }
    case 'cake': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.2, 18), getMat(c1, 0.4));
      base.position.y = 0.1;
      const icing = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.05, 18), getMat(0xfff8f0, 0.3));
      icing.position.y = 0.2;
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), getMat(c2, 0.25));
      berry.position.y = 0.25;
      g.add(base, icing, berry);
      break;
    }
    case 'sushi': {
      for (let i = -1; i <= 1; i += 2) {
        const rice = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.24), getMat(0xffffff));
        rice.position.set(i * 0.09, 0.045, 0);
        const salm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.045, 0.26), getMat(c1, 0.3));
        salm.position.set(i * 0.09, 0.11, 0);
        g.add(rice, salm);
      }
      break;
    }
    default: {
      const main = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.2), getMat(c1, 0.4));
      main.position.set(-0.04, 0.06, 0);
      const side = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), getMat(c2, 0.45));
      side.position.set(0.12, 0.08, 0.06);
      g.add(main, side);
      break;
    }
  }
  return g;
}
