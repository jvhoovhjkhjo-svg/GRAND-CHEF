import { HotelStaff, STAFF_PRICES, STAFF_LIMIT } from './staff.js';
import { BackgroundMusic } from './backgroundMusic.js';
import { loadRustSimulation } from './rustSimulation.js';
import { batchStaticMeshes } from './staticBatching.js';
import { addHotelRealism } from './hotelRealism.js';
import { animateHumanChef } from './humanChef.js';
const accelerator = {status:'Loading Rust/WASM',bounds:()=>false,steer:()=>null,traffic:()=>false,particles:()=>false};
loadRustSimulation().then(ready=>Object.assign(accelerator,ready));
import { createLightingPolish } from './lightingPolish.js';
import { ControlCoach } from './controlCoach.js';
import { enhanceSurfaces, renderPixelRatio } from './visualQuality.js';
import { ShopWaypoint } from './shopWaypoint.js';
import { Supplies, SHOP, PRICES, PACK_SIZE } from './supplies.js';
import { ShiftLife } from './shiftLife.js';
import { expandCity, RideableBike, createBike } from './cityExpansion.js';
import { detailFirstPersonHands } from './models.js';
import * as THREE from 'three';
import {
  INGREDIENTS,
  PROCESSED,
  STATION_PROCESSES,
  RECIPES,
  HOTEL_TIERS,
  TOOL_UPGRADES,
  FUNNY_BONK_QUOTES_CUSTOMER,
  FUNNY_BONK_QUOTES_FRIEND
} from './gameData.js';
import { createChefModel, createCustomerModel, createFoodMesh } from './models.js';
import { buildHotelWorld, applyHotelTierVisuals, updateCityTraffic, FLOOR2_Y } from './hotelWorld.js';
import { sound } from './audio.js';
import { speakCustomer, stopCustomerVoice } from './customerDialogue.js';
import { ServerlessMultiplayer } from './multiplayer.js';

// ============================================================================
// GRAND CHEF HOTEL 3D — MAIN GAME ENGINE
// ============================================================================

const backgroundMusic = new BackgroundMusic(`${import.meta.env.BASE_URL}audio/hotel-background.mp3`);
const SAVE_KEY = 'rahmath_hotel_kozhikode_3d_v2';
const STARTER_RECIPES = ['pazham_pori', 'sulaimani_tea', 'porotta_beef', 'pathiri_egg_roast'];

// Core Game State
const state = {
  started: false,
  coins: 90, // Balanced medium-hard starting capital
  totalServed: 0,
  combo: 1.0,
  comboTimer: 0,
  hotelLevel: 1,
  unlockedRecipes: new Set(STARTER_RECIPES),
  toolLevels: {
    chop: 1,
    grill: 1,
    fryer: 1,
    oven: 1,
    drink: 1,
    chefSpeed: 1,
    sousChef: 1, // Level 1 = 0 bots, Level 2 = 1 bot, Level 3 = 2 bots...
    decorAmbiance: 1
  },
  cameraMode: 3, // Starts immediately in First-Person Chef POV (3)! (0: 3D, 1: Follow, 2: Overview, 3: 1st-Person)
  fpvYaw: Math.PI, // Facing north into the kitchen on start
  fpvPitch: -0.08
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.coins === 'number') state.coins = data.coins;
    if (typeof data.totalServed === 'number') state.totalServed = data.totalServed;
    if (typeof data.hotelLevel === 'number') state.hotelLevel = data.hotelLevel;
    if (Array.isArray(data.unlockedRecipes)) {
      const validIds = new Set(RECIPES.map((r) => r.id));
      const filtered = data.unlockedRecipes.filter((id) => validIds.has(id));
      state.unlockedRecipes = new Set(filtered.length > 0 ? filtered : STARTER_RECIPES);
      STARTER_RECIPES.forEach((id) => state.unlockedRecipes.add(id));
    }
    if (data.toolLevels) {
      Object.assign(state.toolLevels, data.toolLevels);
    }
  } catch (_) {
    // ignore storage errors
  }
}

function saveProgress() {
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        coins: state.coins,
        totalServed: state.totalServed,
        hotelLevel: state.hotelLevel,
        unlockedRecipes: Array.from(state.unlockedRecipes),
        toolLevels: state.toolLevels
      })
    );
  } catch (_) {
    // ignore
  }
}

loadProgress();

// ============================================================================
// THREE.JS SCENE, LIGHTING & CAMERA
// ============================================================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e293b); // Crisp twilight Kerala city sky
scene.fog = new THREE.FogExp2(0x1e293b, 0.0085); // Clear visibility out to the city skyline!

const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 220);
camera.position.set(0, 1.5, -2.0);
camera.lookAt(0, 1.5, -6.0);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(renderPixelRatio(window.innerWidth,window.innerHeight,window.devicePixelRatio,matchMedia('(pointer:coarse)').matches));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
container.appendChild(renderer.domElement);

// Warm Culinary & Hotel Lighting
const hemiLight = new THREE.HemisphereLight(0xfff8e7, 0x2b2d42, 0.9);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff1d0, 1.35);
dirLight.position.set(9, 18, 11);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.camera.left = -15;
dirLight.shadow.camera.right = 15;
dirLight.shadow.camera.top = 15;
dirLight.shadow.camera.bottom = -15;
dirLight.shadow.bias = -0.0005;
dirLight.shadow.autoUpdate=false;
dirLight.shadow.needsUpdate=true;
scene.add(dirLight);

const kitchenWarmLight = new THREE.PointLight(0xff9f43, 0.85, 18);
kitchenWarmLight.position.set(2, 4.5, -5.2);
scene.add(kitchenWarmLight);

const diningLoungeLight = new THREE.PointLight(0xffd166, 0.75, 22);
diningLoungeLight.position.set(0, 5.0, 4.2);
scene.add(diningLoungeLight);

// Build 3D Hotel World
const world = buildHotelWorld(scene);
expandCity(world);
const chefBike = new RideableBike(scene);
applyHotelTierVisuals(world, state.hotelLevel, state.toolLevels.decorAmbiance, state.toolLevels);
const qualitySurfaces=enhanceSurfaces(renderer,scene,world);
const lightingPolish=createLightingPolish(scene,world,dirLight,hemiLight,matchMedia('(pointer:coarse)').matches);
const realismStats=addHotelRealism(scene,world);
const batchStats=batchStaticMeshes(world.cityGroup,{exclude:new Set(world.vehicles.map(v=>v.mesh))});
for(const st of world.stations)batchStaticMeshes(st.group,{cellSize:100,exclude:new Set([st.top,st.upgradeTrim,st.activeGlow,st.highlightRing,st.itemAnchor])});
for(const table of world.tables)batchStaticMeshes(table.group,{cellSize:100,exclude:new Set([table.clothTrim,table.highlightRing,table.dishAnchor])});

// ============================================================================
// PLAYER CHEF, CLICK-TO-MOVE TARGET & PARTICLES
// ============================================================================
const player = {
  id: 'local_p1',
  name: 'Chef 1',
  mesh: createChefModel({ isBot: false, primaryColor: 0xffffff, accentColor: 0xe63946 }),
  x: 0,
  y: 0,
  z: -2.0,
  rotY: Math.PI,
  held: null,
  targetPos: null,
  dashCooldown: 0,
  dashTimer: 0,
  swingTimer: 0,
  dizzyTimer: 0,
  knockVx: 0,
  knockVz: 0
};
player.mesh.position.set(player.x, 0, player.z);
player.mesh.visible = false; // Starts in First-Person View!
scene.add(player.mesh);

// First-Person Viewmodel Group (Attached to Camera so you see your Chef Hands, Held Dish & Frying Pan in 1st Person!)
const fpvHandsGroup = new THREE.Group();
const fpvHandL = new THREE.Mesh(
  new THREE.SphereGeometry(0.085, 12, 12),
  new THREE.MeshStandardMaterial({ color: 0xffcdb2, roughness: 0.5 })
);
fpvHandL.position.set(-0.26, -0.24, -0.52);
const fpvHandR = fpvHandL.clone();
fpvHandR.position.set(0.26, -0.24, -0.52);

// First-Person Chattukam / Frying Pan on right hand
const fpvPan = new THREE.Group();
fpvPan.position.set(0.32, -0.22, -0.55);
const fpHandle = new THREE.Mesh(
  new THREE.CylinderGeometry(0.022, 0.022, 0.34, 8),
  new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.6 })
);
fpHandle.rotation.x = Math.PI / 2.6;
const fpHead = new THREE.Mesh(
  new THREE.CylinderGeometry(0.16, 0.14, 0.045, 16),
  new THREE.MeshStandardMaterial({ color: 0x8e9b9e, metalness: 0.38, roughness: 0.38, emissive: 0x242c2e })
);
fpHead.position.set(0, 0.09, -0.22);
fpHead.rotation.x = Math.PI / 3;
fpvPan.add(fpHandle, fpHead);

const fpvCarryAnchor = new THREE.Group();
fpvCarryAnchor.position.set(0, -0.22, -0.62);
fpvHandsGroup.add(fpvHandL, fpvHandR, fpvPan, fpvCarryAnchor);
detailFirstPersonHands(fpvHandL, fpvHandR, fpvHandsGroup);
const fpSteelRim = new THREE.Mesh(new THREE.TorusGeometry(.155, .009, 6, 20), fpHead.material);
fpSteelRim.rotation.x = Math.PI / 2; fpSteelRim.position.y = .027; fpHead.add(fpSteelRim);
fpvHandsGroup.visible = true; // Active immediately on start!
camera.add(fpvHandsGroup);
scene.add(camera);

// Optional Local 2nd Chef on Same Keyboard (Couch Multiplayer!)
const player2 = {
  id: 'local_p2',
  name: 'Chef 2 (Green)',
  enabled: false,
  mesh: createChefModel({ isBot: false, primaryColor: 0xf1faee, accentColor: 0x22c55e }),
  x: 2.0,
  y: 0,
  z: -2.0,
  rotY: 0,
  held: null,
  pantryIndex: 0,
  swingTimer: 0,
  dizzyTimer: 0,
  knockVx: 0,
  knockVz: 0
};
player2.mesh.position.set(player2.x, 0, player2.z);
player2.mesh.visible = false;
scene.add(player2.mesh);

// Remote Peer-to-Peer Connected Chefs (WebRTC & Multi-Tab BroadcastChannel)
const localSecondBike=new RideableBike(scene);localSecondBike.mesh.position.x=5.5;localSecondBike.mesh.visible=false;
const remoteChefs = new Map(); // peerId -> { id, name, mesh, x, z, rotY, held, lastHeldJson }
const mp = new ServerlessMultiplayer();
const supplies = new Supplies();
const shopWaypoint = new ShopWaypoint();
const controlCoach = new ControlCoach();
const shiftLife = new ShiftLife(scene, world, {sun:dirLight, hemi:hemiLight, kitchen:kitchenWarmLight, dining:diningLoungeLight});

const replayControls=document.createElement('button');replayControls.textContent='🎮 Controls വീണ്ടും പഠിക്കാം';replayControls.onclick=()=>controlCoach.replay();document.getElementById('shift-details').appendChild(replayControls);

// Click-to-walk ring indicator
const clickMarker = new THREE.Mesh(
  new THREE.RingGeometry(0.25, 0.38, 24),
  new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0 })
);
clickMarker.rotation.x = -Math.PI / 2;
clickMarker.position.y = 0.05;
scene.add(clickMarker);

// 3D Steam / Sizzle / Sparkle Particle Pool
const particles = [];
function spawnParticles(x, y, z, color = 0xffffff, count = 7, speed = 1.6) {
  for (let i = 0; i < count; i++) {
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.07 + Math.random() * 0.06, 6, 6),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })
    );
    p.position.set(x + (Math.random() - 0.5) * 0.4, y, z + (Math.random() - 0.5) * 0.4);
    scene.add(p);
    particles.push({
      mesh: p,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (0.7 + Math.random() * 0.9) * speed,
      vz: (Math.random() - 0.5) * 0.8,
      life: 0.65 + Math.random() * 0.4
    });
  }
}

// ============================================================================
// RECIPE MATCHING & ITEM HELPERS
// ============================================================================
function getItemDisplayName(held) {
  if (!held) return '👐 Empty Hands';
  if (held.kind === 'plate') {
    if (held.dishId) {
      const r = RECIPES.find((x) => x.id === held.dishId);
      return r ? `🍽️ ${r.emoji} ${r.name}` : '🍽️ Plated Dish';
    }
    if (!held.components || held.components.length === 0) {
      return '🍽️ Clean Gold Plate';
    }
    const names = held.components.map((cid) => (INGREDIENTS[cid] || PROCESSED[cid])?.emoji || cid);
    return `🍽️ Plate [${names.join(' + ')}]`;
  }
  const info = INGREDIENTS[held.id] || PROCESSED[held.id];
  return info ? `${info.emoji} ${info.name}` : held.id;
}

function refreshChefHeldVisual(actor) {
  const anchor = actor.mesh.userData.carryAnchor;
  if(actor.mesh.userData.humanRig)actor.mesh.userData.humanRig.carrying=!!actor.held;
  if (anchor) {
    while (anchor.children.length > 0) anchor.remove(anchor.children[0]);
    if (actor.held) {
      const foodMesh = createFoodMesh(actor.held);
      anchor.add(foodMesh);
      actor.mesh.userData.handL?.position.set(-0.24, 0.86, 0.42);
      actor.mesh.userData.handR?.position.set(0.24, 0.86, 0.42);
    } else {
      actor.mesh.userData.handL?.position.set(-0.36, 0.76, 0.22);
      actor.mesh.userData.handR?.position.set(0.36, 0.76, 0.22);
    }
  }
  if (actor === player) {
    document.getElementById('held-content').textContent = getItemDisplayName(player.held);
    // Also update First-Person Viewmodel held item!
    while (fpvCarryAnchor.children.length > 0) fpvCarryAnchor.remove(fpvCarryAnchor.children[0]);
    if (player.held) {
      const fpFood = createFoodMesh(player.held);
      fpFood.scale.setScalar(0.85);
      fpvCarryAnchor.add(fpFood);
    }
  }
}

function refreshStationHeldVisual(st) {
  while (st.itemAnchor.children.length > 0) st.itemAnchor.remove(st.itemAnchor.children[0]);
  if (st.heldItem) {
    st.itemAnchor.add(createFoodMesh(st.heldItem));
  }
}

// Checks if components on a plate match a non-oven/non-drink instant assembly recipe!
function evaluatePlateRecipe(components) {
  const sorted = [...components].sort().join('|');
  for (const r of RECIPES) {
    if (r.stationBake) continue; // Requires Oven or Drink Bar
    const rSorted = [...r.components].sort().join('|');
    if (sorted === rSorted) {
      return r.id;
    }
  }
  return null;
}

// Checks if components match an Oven-baked or Drink-bar recipe
function evaluateStationBakeRecipe(components, stationType) {
  const sorted = [...components].sort().join('|');
  for (const r of RECIPES) {
    if (r.stationBake === stationType) {
      const rSorted = [...r.components].sort().join('|');
      if (sorted === rSorted) {
        return r.id;
      }
    }
  }
  return null;
}

function getToolDuration(toolKey, baseSeconds = 3.2) {
  const lvl = state.toolLevels[toolKey] || 1;
  // Each upgrade cuts cooking/prep time markedly (from 3.2s down to ~0.55s at Lv 8!)
  return Math.max(0.45, baseSeconds * Math.pow(0.8, lvl - 1));
}

// ============================================================================
// POINTER LOCK HELPERS (Smooth 360° Mouse-Lock in First-Person View!)
// ============================================================================
const isTouchPrimary = () => window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

function isAnyModalOpen() {
  if (document.getElementById('grocery-modal') && !document.getElementById('grocery-modal').hidden) return true;
  const ids = ['welcome-modal', 'pantry-popup', 'modal-upgrades', 'modal-menu', 'modal-mp'];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.style.display && el.style.display !== 'none') return true;
  }
  return false;
}

function exitPointerLockSafe() {
  if (document.pointerLockElement) {
    try {
      document.exitPointerLock?.();
    } catch (_) {}
  }
}

function requestFpvPointerLock() {
  if (state.cameraMode !== 3 || !state.started || isTouchPrimary() || isAnyModalOpen()) return;
  if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
    return;
  }
  if (document.pointerLockElement !== renderer.domElement) {
    try {
      const p = renderer.domElement.requestPointerLock?.();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) {}
  }
}

document.addEventListener('pointerlockchange', () => {
  const hintEl = document.getElementById('fpv-hint-banner');
  if (!hintEl) return;
  if (document.pointerLockElement === renderer.domElement) {
    hintEl.textContent = '🔒 Mouse Locked • Left-Click: Cook/Serve • Right-Click/[F]: 🍳 തല്ല് • [ESC] Unlock';
  } else if (isTouchPrimary()) {
    hintEl.textContent = '👀 1st-Person Chef View • Drag Screen to Look Around';
  } else {
    hintEl.textContent = '🖱️ Click Screen to Lock Mouse • Left-Click: Cook/Serve • Right-Click/[F]: 🍳 തല്ല്';
  }
});

// ============================================================================
// STATION & CUSTOMER INTERACTION LOGIC
// ============================================================================
let activePantryStation = null;

function openPantryPopup(station) {
  exitPointerLockSafe();
  activePantryStation = station;
  const popup = document.getElementById('pantry-popup');
  const grid = document.getElementById('pantry-grid');
  document.getElementById('pantry-title').textContent = `${station.icon} ${station.title}`;
  grid.innerHTML = '';

  station.items.forEach((itemId, idx) => {
    const info = INGREDIENTS[itemId];
    const btn = document.createElement('button');
    btn.className = 'pantry-item-btn';
    btn.innerHTML = `
      <span class="pantry-emoji">${info.emoji}</span>
      <div>
        <div style="font-weight:800;font-size:0.9rem;">[${idx + 1}] ${info.name}</div>
        <div style="font-size:0.72rem;color:#94a3b8;">📦 Stock: ${supplies.stock[itemId]} ${supplies.stock[itemId] === 0 ? "— തീർന്നു!" : ""}</div>
      </div>
    `;
    btn.disabled = supplies.stock[itemId] <= 0;
    btn.onclick = () => pickFromPantry(itemId);
    grid.appendChild(btn);
  });

  const refill = document.createElement('button'); refill.className = 'buy-btn';
  refill.textContent = '📦 വാങ്ങിയ സാധനങ്ങൾ Refill ചെയ്യുക'; refill.onclick = () => requestSupply({op:'refill'}, () => openPantryPopup(station));
  grid.appendChild(refill);
  popup.style.display = 'flex';
}

function closePantryPopup() {
  activePantryStation = null;
  document.getElementById('pantry-popup').style.display = 'none';
  requestFpvPointerLock();
}

function pickFromPantry(itemId, actor = player, approved = false) {
  if (!INGREDIENTS[itemId]) return;
  if (!approved) {
    if (actor === player) { requestSupply({op:'take',itemId}, () => pickFromPantry(itemId,actor,true)); return; }
    if (!supplies.take(itemId)) return;
  }
  if (actor.held && actor.held.kind === 'plate' && !actor.held.dishId) {
    actor.held.components.push(itemId);
    const matched = evaluatePlateRecipe(actor.held.components);
    if (matched) {
      actor.held.dishId = matched;
      sound.playDing();
      spawnParticles(actor.x, 1.3, actor.z, 0xffd166, 10, 1.6);
    } else {
      sound.playPickup();
    }
  } else {
    actor.held = { kind: 'item', id: itemId };
    sound.playPickup();
  }
  refreshChefHeldVisual(actor);
  if (actor === player) closePantryPopup();
}

function tryCombineOnPlate(plateObj, itemObj) {
  if (plateObj.dishId) return false;
  if (itemObj.kind !== 'item') return false;
  if (plateObj.components.length >= 5) return false;
  plateObj.components.push(itemObj.id);
  const matched = evaluatePlateRecipe(plateObj.components);
  if (matched) {
    plateObj.dishId = matched;
    sound.playDing();
  } else {
    sound.playDrop();
  }
  return true;
}

function interactWithStation(st, actor = player) {
  // If Online Guest interacts with a shared station, notify Host too so authoritative kitchen updates!
  if (mp.role === 'guest' && actor === player && st.type !== 'pantry') {
    mp.sendPacket({
      type: 'guest_action',
      action: { kind: 'station', stationId: st.id, held: player.held }
    });
  }

  // 1. Pantry Crate
  if (st.type === 'pantry') {
    if (actor === player) {
      openPantryPopup(st);
    } else {
      // For Local Chef 2 on keyboard, cycle through the 4 pantry items cleanly on each press!
      const idx = (actor.pantryIndex || 0) % st.items.length;
      actor.pantryIndex = idx + 1;
      const picked = st.items[idx];
      pickFromPantry(picked, actor);
      spawnFloatingText(st.x, 1.6, st.z, `${INGREDIENTS[picked].emoji} ${INGREDIENTS[picked].name}`, '#4ade80');
    }
    return;
  }

  // 2. Trash Bin
  if (st.type === 'trash') {
    if (actor.held) {
      actor.held = null;
      refreshChefHeldVisual(actor);
      sound.playDrop();
      spawnFloatingText(st.x, 1.4, st.z, '🗑️ Cleared', '#94a3b8');
    }
    return;
  }

  // 3. Clean Gold Plates Stack
  if (st.type === 'plates') {
    if (!actor.held) {
      actor.held = { kind: 'plate', components: [], dishId: null };
      refreshChefHeldVisual(actor);
      sound.playPickup();
    } else if (actor.held.kind === 'item') {
      const newPlate = { kind: 'plate', components: [actor.held.id], dishId: null };
      const matched = evaluatePlateRecipe(newPlate.components);
      if (matched) {
        newPlate.dishId = matched;
        sound.playDing();
      } else {
        sound.playPickup();
      }
      actor.held = newPlate;
      refreshChefHeldVisual(actor);
    }
    return;
  }

  // 4. Plating / Assembly Counter
  if (st.type === 'counter') {
    if (!st.heldItem && actor.held) {
      st.heldItem = actor.held;
      actor.held = null;
      refreshStationHeldVisual(st);
      refreshChefHeldVisual(actor);
      sound.playDrop();
    } else if (st.heldItem && !actor.held) {
      actor.held = st.heldItem;
      st.heldItem = null;
      refreshStationHeldVisual(st);
      refreshChefHeldVisual(actor);
      sound.playPickup();
    } else if (st.heldItem && actor.held) {
      if (st.heldItem.kind === 'plate' && actor.held.kind === 'item') {
        if (tryCombineOnPlate(st.heldItem, actor.held)) {
          actor.held = null;
          refreshStationHeldVisual(st);
          refreshChefHeldVisual(actor);
          spawnParticles(st.x, 1.25, st.z, 0xffd166, 8);
        }
      } else if (actor.held.kind === 'plate' && st.heldItem.kind === 'item') {
        if (tryCombineOnPlate(actor.held, st.heldItem)) {
          st.heldItem = null;
          refreshStationHeldVisual(st);
          refreshChefHeldVisual(actor);
          spawnParticles(st.x, 1.25, st.z, 0xffd166, 8);
        }
      } else if (actor.held.kind === 'item' && st.heldItem.kind === 'item') {
        const comboPlate = { kind: 'plate', components: [st.heldItem.id, actor.held.id], dishId: null };
        comboPlate.dishId = evaluatePlateRecipe(comboPlate.components);
        st.heldItem = comboPlate;
        actor.held = null;
        refreshStationHeldVisual(st);
        refreshChefHeldVisual(actor);
        sound.playDing();
        spawnParticles(st.x, 1.25, st.z, 0x4ade80, 9);
      }
    }
    return;
  }

  // 5. Processing Appliances: Chop, Grill, Fryer, Brick Oven, Drink Bar
  if (st.processTimer > 0) {
    spawnFloatingText(st.x, 1.6, st.z, '⏳ Cooking...', '#fbbf24');
    return;
  }

  if (st.heldItem && !actor.held) {
    actor.held = st.heldItem;
    st.heldItem = null;
    refreshStationHeldVisual(st);
    refreshChefHeldVisual(actor);
    sound.playPickup();
    return;
  }

  if (st.heldItem && actor.held && actor.held.kind === 'plate' && !actor.held.dishId) {
    if (st.heldItem.kind === 'item') {
      if (tryCombineOnPlate(actor.held, st.heldItem)) {
        st.heldItem = null;
        refreshStationHeldVisual(st);
        refreshChefHeldVisual(actor);
      }
      return;
    } else if (st.heldItem.kind === 'plate' && st.heldItem.dishId && actor.held.components.length === 0) {
      actor.held = st.heldItem;
      st.heldItem = null;
      refreshStationHeldVisual(st);
      refreshChefHeldVisual(actor);
      sound.playPickup();
      return;
    }
  }

  if (!st.heldItem && actor.held) {
    if (st.type === 'chop' || st.type === 'grill' || st.type === 'fryer') {
      if (actor.held.kind === 'item') {
        const outId = STATION_PROCESSES[st.type]?.[actor.held.id];
        if (outId) {
          st.heldItem = actor.held;
          actor.held = null;
          refreshChefHeldVisual(actor);
          refreshStationHeldVisual(st);
          st.processDuration = getToolDuration(st.toolKey, st.type === 'chop' ? 2.4 : 3.4);
          st.processTimer = st.processDuration;
          st.preparedBy = actor===player ? mp.myId : actor.id;
          if(actor===player) shiftLife.prepStation=st;
          st.processOutput = { kind: 'item', id: outId };
          st.type === 'chop' ? sound.playChop() : sound.playSizzle();
          spawnParticles(st.x, 1.2, st.z, st.type === 'chop' ? 0xffffff : 0xff9f1c, 6);
        } else {
          spawnFloatingText(st.x, 1.5, st.z, `Cannot ${st.type} this!`, '#f87171');
          sound.playFail();
        }
      }
    } else if (st.type === 'oven') {
      if (actor.held.kind === 'plate' && !actor.held.dishId) {
        const bakeDish = evaluateStationBakeRecipe(actor.held.components, 'oven');
        if (bakeDish) {
          st.heldItem = actor.held;
          actor.held = null;
          refreshChefHeldVisual(actor);
          refreshStationHeldVisual(st);
          st.processDuration = getToolDuration('oven', 3.8);
          st.processTimer = st.processDuration;
          st.preparedBy = actor===player ? mp.myId : actor.id;
          if(actor===player) shiftLife.prepStation=st;
          st.processOutput = { kind: 'plate', components: [], dishId: bakeDish };
          sound.playSizzle();
          spawnParticles(st.x, 1.3, st.z, 0xff6b00, 9);
        } else {
          spawnFloatingText(st.x, 1.5, st.z, 'Check Oven Recipe in Menu!', '#f87171');
          sound.playFail();
        }
      } else {
        spawnFloatingText(st.x, 1.5, st.z, 'Assemble on Plate first!', '#fbbf24');
      }
    } else if (st.type === 'drink') {
      const comps =
        actor.held.kind === 'item'
          ? [actor.held.id]
          : actor.held.kind === 'plate' && !actor.held.dishId
            ? actor.held.components
            : [];
      const drinkDish = evaluateStationBakeRecipe(comps, 'drink');
      if (drinkDish) {
        st.heldItem = actor.held;
        actor.held = null;
        refreshChefHeldVisual(actor);
        refreshStationHeldVisual(st);
        st.processDuration = getToolDuration('drink', 2.6);
        st.processTimer = st.processDuration;
          st.preparedBy = actor===player ? mp.myId : actor.id;
          if(actor===player) shiftLife.prepStation=st;
        st.processOutput = { kind: 'plate', components: [], dishId: drinkDish };
        sound.playSizzle();
        spawnParticles(st.x, 1.3, st.z, 0x38bdf8, 8);
      } else {
        spawnFloatingText(st.x, 1.5, st.z, 'ചായപ്പൊടി + നാരങ്ങ പ്ലേറ്റിൽ വെച്ച് കൊണ്ടുവരൂ! (Check Menu)', '#fbbf24');
        sound.playFail();
      }
    }
  }
}

function interactWithTable(tbl, actor = player) {
  if (!tbl.customer || tbl.customer.phase !== 'waiting') return;

  if (actor.held && actor.held.kind === 'plate' && actor.held.dishId === tbl.customer.recipe.id) {
    if (mp.role === 'guest' && actor === player) {
      mp.sendPacket({
        type: 'guest_action',
        action: { kind: 'serve_table', tableId: tbl.id, dishId: actor.held.dishId }
      });
      shiftLife.event('served');
      actor.held = null;
      refreshChefHeldVisual(actor);
      sound.playCash();
      return;
    }
    completeOrderAtTable(tbl, actor);
  } else {
    const wanted = tbl.customer.recipe;
    spawnFloatingText(tbl.x, (tbl.y || 0) + 1.8, tbl.z, `Wants ${wanted.emoji} ${wanted.name}!`, '#fde68a');
    sound.playFail();
  }
}

// ============================================================================
// CUSTOMERS & HOTEL DINING SIMULATION
// ============================================================================
const customers = [];
let spawnCooldown = 1.5;

function spawnCustomer() {
  if (!supplies.open) return;
  const freeTables = world.tables.filter((t) => t.unlocked && !t.customer);
  if (freeTables.length === 0) return;

  const tbl = freeTables[Math.floor(Math.random() * freeTables.length)];
  const availableRecipes = RECIPES.filter((r) => state.unlockedRecipes.has(r.id));
  const recipe = availableRecipes[Math.floor(Math.random() * availableRecipes.length)];

  const isVIP = Math.random() < Math.min(0.24, 0.05 + state.hotelLevel * 0.02);
  const mesh = createCustomerModel({ isVIP });
  mesh.position.set((Math.random() - 0.5) * 2.0, 0, 10.6); // Walks in from the outside city sidewalk!
  scene.add(mesh);

  const tier = HOTEL_TIERS[state.hotelLevel - 1];
  const decorBonus = (state.toolLevels.decorAmbiance - 1) * 4;
  const maxPatience = 50 + tier.patienceBonus + decorBonus + recipe.components.length * 8;

    const cust = {
    id: Math.random().toString(36).slice(2),
    mesh,
    x: mesh.position.x,
    y: 0,
    z: mesh.position.z,
    rotY: Math.PI,
    table: tbl,
    recipe,
    isVIP,
    phase: 'entering_door',
    patience: maxPatience,
    maxPatience,
    eatTimer: 0
  };
  tbl.customer = cust;
  customers.push(cust);
  sound.playBell();
  renderOrdersUI();
}

function completeOrderAtTable(tbl, serverActor) {
  const cust = tbl.customer;
  if (!cust) return;

  serverActor.held = null;
  refreshChefHeldVisual(serverActor);

  // Place 3D dish on the dining table while customer eats!
  tbl.servedMesh = createFoodMesh({ kind: 'plate', components: [], dishId: cust.recipe.id });
  tbl.dishAnchor.add(tbl.servedMesh);

  const tier = HOTEL_TIERS[state.hotelLevel - 1];
  const speedRatio = cust.patience / cust.maxPatience;
  const speedTip = speedRatio > 0.68 ? 1.15 : speedRatio > 0.35 ? 1.05 : 1.0;
  const vipMult = cust.isVIP ? 1.4 : 1.0;

  state.combo = Math.min(1.85, +(state.combo + 0.08).toFixed(2));
  state.comboTimer = 15;

  const payout = Math.round(cust.recipe.price * tier.tipMultiplier * speedTip * vipMult * state.combo);
  state.coins += payout;
  state.totalServed += 1;
  shiftLife.served(cust, payout, serverActor === player);

  cust.phase = 'eating';
  cust.eatTimer = 8.5;
  speakCustomer('thanks', cust);

  const ty = tbl.y || 0;
  sound.playCash();
  spawnParticles(tbl.x, ty + 1.3, tbl.z, 0x4ade80, 14, 1.9);
  spawnFloatingText(
    tbl.x,
    ty + 1.9,
    tbl.z,
    `+₹${payout} ${cust.isVIP ? '👑 അടിപൊളി VIP ടിപ്പ്!' : '✨ പൊളി!'}`,
    cust.isVIP ? '#fbbf24' : '#4ade80'
  );

  saveProgress();
  updateHUD();
  renderOrdersUI();
}

// ============================================================================
// SMART PREP [Q] & AI SOUS-CHEF BOTS!
// ============================================================================
// Smart Prep [Q] helps players quickly prepare complex 20-dish recipes step-by-step without tedium!
function triggerSmartPrep() {
  if (supplyPending.size) return;
  if (chefBike.active) return;
  const waitingCusts = customers.filter((c) => c.phase === 'waiting');
  if (waitingCusts.length === 0) {
    spawnFloatingText(player.x, 2.0, player.z, 'Waiting for next guest!', '#38bdf8');
    return;
  }

  // Pick most urgent waiting customer
  waitingCusts.sort((a, b) => a.patience - b.patience);
  const targetOrder = waitingCusts[0];
  const recipe = targetOrder.recipe;

  // If player is outside on the street (z > 8.2), walk through the front entrance first!
  if (player.z > 8.2) {
    player.targetPos = { x: 0, y: 0, z: 9.6, nextStep: {x:0,y:0,z:6.8} };
    spawnFloatingText(player.x, 2.0, player.z, `⚡ ഹോട്ടലിന് അകത്തേക്ക് കയറുന്നു!`, '#38bdf8');
    return;
  }

  // If player already holds the finished dish, walk straight to the customer's table and serve!
  if (player.held && player.held.kind === 'plate' && player.held.dishId === recipe.id) {
    const tbl = targetOrder.table;
    if (tbl.floor === 2 && (player.y || 0) < 1.0) {
      player.targetPos = { x: 9.35, y: 0, z: 5.8, nextStep: { x: 9.35, y: FLOOR2_Y, z: 1.1, nextStep: { x: tbl.x, y: FLOOR2_Y, z: tbl.z - 1.35, table: tbl } } };
    } else {
      player.targetPos = { x: tbl.x, y: tbl.y || 0, z: tbl.z - 1.35, table: tbl };
    }
    spawnFloatingText(player.x, (player.y || 0) + 2.0, player.z, `⚡ Delivering ${recipe.emoji}!`, '#4ade80');
    return;
  }

  // If player is upstairs on 2nd floor and needs to cook, guide them down the stairs first!
  if ((player.y || 0) > 1.5) {
    player.targetPos = { x: 9.35, y: FLOOR2_Y, z: 1.0, nextStep: { x: 9.35, y: 0, z: 5.8 } };
    spawnFloatingText(player.x, (player.y || 0) + 2.0, player.z, `⚡ Heading downstairs to kitchen!`, '#38bdf8');
    return;
  }

  // Check if any appliance or counter already has the finished dish ready to pick up
  const readySt = world.stations.find(
    (s) => s.heldItem && s.heldItem.kind === 'plate' && s.heldItem.dishId === recipe.id && s.processTimer <= 0
  );
  if (readySt && !player.held) {
    player.targetPos = { x: readySt.x, z: readySt.z + 1.25, station: readySt };
    return;
  }

  // Express Smart-Cook Assist: For $5 ingredients fee (or free if low coins), assemble next step onto Chef's hands!
  if (!player.held) {
    // Check if any appliance finished cooking a required component
    for (const comp of recipe.components) {
      const doneApp = world.stations.find(
        (s) => s.heldItem && s.heldItem.kind === 'item' && s.heldItem.id === comp && s.processTimer <= 0
      );
      if (doneApp) {
        player.targetPos = { x: doneApp.x, z: doneApp.z + 1.25, station: doneApp };
        spawnFloatingText(player.x, 2.0, player.z, `⚡ Grabbing cooked item!`, '#38bdf8');
        return;
      }
    }
  }

  // Find a plating counter (or hold a plate) and check what component is still missing
  let plateCounter = world.stations.find(
    (s) => s.type === 'counter' && s.heldItem && s.heldItem.kind === 'plate' && !s.heldItem.dishId
  );
  if (!plateCounter) {
    plateCounter = world.stations.find((s) => s.type === 'counter' && !s.heldItem);
  }

  const existingComps =
    player.held && player.held.kind === 'plate'
      ? player.held.components
      : plateCounter?.heldItem?.components || [];

  const neededList = [...recipe.components];
  for (const c of existingComps) {
    const idx = neededList.indexOf(c);
    if (idx !== -1) neededList.splice(idx, 1);
  }

  if (neededList.length === 0 && recipe.stationBake) {
    // Ready to bake in Oven or Drink Bar!
    const bakeSt = world.stations.find((s) => s.type === recipe.stationBake && !s.heldItem && s.processTimer <= 0);
    if (bakeSt) {
      if (!player.held && plateCounter?.heldItem) {
        player.held = plateCounter.heldItem;
        plateCounter.heldItem = null;
        refreshStationHeldVisual(plateCounter);
        refreshChefHeldVisual(player);
      }
      player.targetPos = { x: bakeSt.x, z: bakeSt.z + 1.25, station: bakeSt };
      spawnFloatingText(player.x, 2.0, player.z, `⚡ Heading to ${bakeSt.title}!`, '#fbbf24');
      return;
    }
  }

  if (neededList.length > 0) {
    const nextComp = neededList[0];
    // Is nextComp raw or processed?
    if (INGREDIENTS[nextComp]) {
      if (player.held && (player.held.kind !== 'plate' || player.held.dishId)) return;
      requestSupply({op:'take',itemId:nextComp}, () => {
      if (!player.held) {
        player.held = { kind: 'plate', components: [nextComp], dishId: null };
        player.held.dishId = evaluatePlateRecipe(player.held.components);
      } else if (player.held.kind === 'plate' && !player.held.dishId) {
        player.held.components.push(nextComp);
        player.held.dishId = evaluatePlateRecipe(player.held.components);
      }
      refreshChefHeldVisual(player);
      sound.playPickup();
      spawnFloatingText(player.x, 2.0, player.z, `⚡ Grabbed ${INGREDIENTS[nextComp].emoji}!`, '#38bdf8');
      });
      return;
    }

    // Find how to produce processed ingredient (e.g. cooked_meat, fried_potato, chopped_fish)
    for (const [stType, map] of Object.entries(STATION_PROCESSES)) {
      for (const [inputId, outId] of Object.entries(map)) {
        if (outId === nextComp && INGREDIENTS[inputId]) {
          const freeApp = world.stations.find((s) => s.type === stType && !s.heldItem && s.processTimer <= 0);
          if (freeApp && !player.held) {
            requestSupply({op:'take',itemId:inputId}, () => {
            player.held = { kind: 'item', id: inputId };
            refreshChefHeldVisual(player);
            player.targetPos = { x: freeApp.x, z: freeApp.z + 1.25, station: freeApp };
            sound.playPickup();
            spawnFloatingText(
              player.x,
              2.0,
              player.z,
              `⚡ Prepping ${INGREDIENTS[inputId].emoji} -> ${freeApp.icon}`,
              '#fbbf24'
            );
            });
            return;
          }
        }
      }
    }
  }
}

// Autonomous 3D AI Sous-Chef Bots (Unlocked by upgrading 'sousChef' tool!)
const sousBots = [];
function syncSousChefBots() {
  const desiredCount = Math.max(0, (state.toolLevels.sousChef || 1) - 1);
  while (sousBots.length < desiredCount) {
    const idx = sousBots.length;
    const botMesh = createChefModel({ isBot: true, accentColor: 0x00bbf9 });
    const bx = -4.0 + idx * 2.5;
    const bz = -1.8;
    botMesh.position.set(bx, 0, bz);
    scene.add(botMesh);
    sousBots.push({
      mesh: botMesh,
      x: bx,
      z: bz,
      rotY: 0,
      held: null,
      state: 'idle', // 'idle' | 'cooking' | 'delivering'
      timer: 1.5,
      targetTable: null,
      workStation: null
    });
  }
}
syncSousChefBots();
const staffPassMarker=new THREE.Mesh(new THREE.RingGeometry(.45,.55,24),new THREE.MeshBasicMaterial({color:0x4ade80,side:THREE.DoubleSide}));staffPassMarker.rotation.x=-Math.PI/2;staffPassMarker.position.set(0,.035,-1.6);staffPassMarker.visible=false;scene.add(staffPassMarker);
const humanStaff=new HotelStaff({scene,world,state,supplies,customers,
 createModel:role=>createChefModel({accentColor:role==='cook'?0x2c805c:0x25496b}),
 move:moveActorTowards3D,refresh:refreshChefHeldVisual,serve:completeOrderAtTable,refreshStation:refreshStationHeldVisual,
 robotClaims:()=>sousBots.map(b=>b.targetTable).filter(Boolean)});

function updateSousBots(dt) {
  const botSpeed = 4.2 + state.toolLevels.sousChef * 0.5;

  sousBots.forEach((bot, bIdx) => {
    if (typeof bot.y !== 'number') bot.y = 0;

    if (bot.state === 'idle') {
      bot.timer -= dt;
      if (bot.timer <= 0) {
        const claimedTables = new Set([...sousBots.map((b) => b.targetTable),...humanStaff.actors.map(a=>a.task?.table),...humanStaff.ready.map(t=>t.table)]);
        const candidate = customers.find((c) => c.phase === 'waiting' && !claimedTables.has(c.table));
        if (candidate) {
          bot.targetTable = candidate.table;
          const apps = world.stations.filter((s) => ['grill', 'oven', 'fryer', 'drink'].includes(s.type));
          bot.workStation = apps[bIdx % apps.length];
          bot.state = bot.y > 0.5 ? 'descending_stairs' : 'going_to_cook';
        } else {
          bot.timer = 1.0;
        }
      }
    } else if (bot.state === 'descending_stairs') {
      // Walk to top of stairs (9.35, FLOOR2_Y, 0.9) then down to (9.35, 0, 5.8)
      if (bot.y > 0.2 && Math.hypot(bot.x - 9.35, bot.z - 5.8) > 0.35) {
        if (bot.z < 0.95 && Math.abs(bot.x - 9.35) > 0.4) {
          moveActorTowards3D(bot, 9.35, FLOOR2_Y, 0.9, botSpeed, dt);
        } else {
          moveActorTowards3D(bot, 9.35, 0, 5.8, botSpeed, dt);
        }
      } else {
        bot.y = 0;
        bot.state = 'going_to_cook';
      }
    } else if (bot.state === 'going_to_cook') {
      if (!bot.targetTable?.customer || bot.targetTable.customer.phase !== 'waiting') {
        bot.state = 'idle';
        bot.targetTable = null;
        return;
      }
      if (moveActorTowards3D(bot, bot.workStation.x, 0, bot.workStation.z + 1.35, botSpeed, dt)) {
        bot.state = 'cooking_dish';
        bot.timer = Math.max(1.8, 5.2 - state.toolLevels.sousChef * 0.65);
        spawnParticles(bot.workStation.x, 1.25, bot.workStation.z, 0x00f5d4, 6);
      }
    } else if (bot.state === 'cooking_dish') {
      if (!bot.targetTable?.customer || bot.targetTable.customer.phase !== 'waiting') {
        bot.state = 'idle';
        bot.targetTable = null;
        return;
      }
      bot.timer -= dt;
      if (bot.timer <= 0) {
        if (!supplies.takeRecipe(bot.targetTable.customer.recipe)) { bot.state='idle'; bot.timer=3; bot.targetTable=null; return; }
        bot.held = {
          kind: 'plate',
          components: [],
          dishId: bot.targetTable.customer.recipe.id
        };
        refreshChefHeldVisual(bot);
        sound.playDing();
        bot.state = bot.targetTable.floor === 2 ? 'climbing_stairs_foot' : 'delivering';
      }
    } else if (bot.state === 'climbing_stairs_foot') {
      if (moveActorTowards3D(bot, 9.35, 0, 5.8, botSpeed, dt)) {
        bot.state = 'climbing_stairs_up';
      }
    } else if (bot.state === 'climbing_stairs_up') {
      if (moveActorTowards3D(bot, 9.35, FLOOR2_Y, 1.2, botSpeed, dt)) {
        bot.state = 'delivering';
      }
    } else if (bot.state === 'delivering') {
      if (!bot.targetTable?.customer || bot.targetTable.customer.phase !== 'waiting') {
        bot.held = null;
        refreshChefHeldVisual(bot);
        bot.state = 'idle';
        bot.targetTable = null;
        return;
      }
      const ty = bot.targetTable.y || 0;
      if (moveActorTowards3D(bot, bot.targetTable.x, ty, bot.targetTable.z - 1.35, botSpeed, dt)) {
        completeOrderAtTable(bot.targetTable, bot);
        bot.targetTable = null;
        bot.state = 'idle';
        bot.timer = 1.0;
      }
    }
  });
}

function moveActorTowards(actor, tx, tz, speed, dt) {
  return moveActorTowards3D(actor, tx, actor.y || 0, tz, speed, dt);
}

function moveActorTowards3D(actor, tx, ty, tz, speed, dt) {
  const nativeResult=accelerator.steer(actor,tx,ty,tz,speed,dt);
  if(nativeResult!==null){
    actor.mesh.position.set(actor.x,actor.y+(nativeResult?0:Math.abs(Math.sin(performance.now()*.012))*.05),actor.z);
    if(!nativeResult) actor.mesh.rotation.y=actor.rotY;
    return nativeResult;
  }
  const curY = actor.y || 0;
  const dx = tx - actor.x;
  const dy = ty - curY;
  const dz = tz - actor.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 0.25) {
    actor.x = tx;
    actor.y = ty;
    actor.z = tz;
    actor.mesh.position.set(tx, ty, tz);
    return true;
  }
  const step = Math.min(dist, speed * dt);
  actor.x += (dx / dist) * step;
  actor.y = curY + (dy / dist) * step;
  actor.z += (dz / dist) * step;
  if (Math.hypot(dx, dz) > 0.02) {
    actor.rotY = Math.atan2(dx, dz);
  }
  actor.mesh.position.set(actor.x, actor.y + Math.abs(Math.sin(performance.now() * 0.012)) * 0.05, actor.z);
  actor.mesh.rotation.y = actor.rotY;
  return false;
}

// ============================================================================
// INPUT HANDLING (WASD + Arrows + Raycast Click-to-Move/Interact + Shortcuts)
// ============================================================================
// ============================================================================
// FUNNY CHATTUKAM / FRYING PAN BONK MECHANIC (Beat Friends & Hit Customers!)
// ============================================================================
function triggerBonkAttack(attacker = player) {
  if(attacker===player && state.started) controlCoach.record('bonk');
  if ((attacker === player && chefBike.active) || (attacker===player2 && localSecondBike.active)) return;
  if (!state.started) return;
  attacker.swingTimer = 0.36;
  sound.playSwing();

  const reach = 2.65;
  let hitSomeone = false;

  // 1. Check Remote P2P Friends!
  for (const [peerId, rc] of remoteChefs.entries()) {
    const dx = rc.mesh.position.x - attacker.x;
    const dz = rc.mesh.position.z - attacker.z;
    const d = Math.hypot(dx, dz);
    if (d < reach) {
      hitSomeone = true;
      const nx = dx / (d || 1);
      const nz = dz / (d || 1);
      rc.dizzyTimer = 2.6;
      sound.playBonk();
      spawnParticles(rc.mesh.position.x, 1.5, rc.mesh.position.z, 0xffd700, 14, 2.2);
      const quote = FUNNY_BONK_QUOTES_FRIEND[Math.floor(Math.random() * FUNNY_BONK_QUOTES_FRIEND.length)];
      spawnFloatingText(rc.mesh.position.x, 2.2, rc.mesh.position.z, quote, '#fde68a');

      // Broadcast Bonk across WebRTC / Multi-Tab so our friend gets knocked back & sees dizzy stars!
      mp.sendPacket({
        type: 'bonk_hit',
        targetId: peerId,
        attackerName: mp.myName,
        kx: +(nx * 8.5).toFixed(2),
        kz: +(nz * 8.5).toFixed(2),
        quote
      });
    }
  }

  // 2. Check Local Couch Multiplayer Chef 1 <-> Chef 2!
  const otherLocal = attacker === player ? (player2.enabled ? player2 : null) : player;
  if (otherLocal) {
    const dx = otherLocal.x - attacker.x;
    const dz = otherLocal.z - attacker.z;
    const d = Math.hypot(dx, dz);
    if (d < reach) {
      hitSomeone = true;
      const nx = dx / (d || 1);
      const nz = dz / (d || 1);
      otherLocal.knockVx = nx * 8.5;
      otherLocal.knockVz = nz * 8.5;
      otherLocal.dizzyTimer = 2.5;
      sound.playBonk();
      spawnParticles(otherLocal.x, 1.5, otherLocal.z, 0xffd700, 14, 2.2);
      const quote = FUNNY_BONK_QUOTES_FRIEND[Math.floor(Math.random() * FUNNY_BONK_QUOTES_FRIEND.length)];
      spawnFloatingText(otherLocal.x, 2.2, otherLocal.z, quote, '#fde68a');
    }
  }

  // 3. Check AI Sous-Chef Bots (Boosts their speed with funny panic!)
  for (const bot of sousBots) {
    const dx = bot.x - attacker.x;
    const dz = bot.z - attacker.z;
    const d = Math.hypot(dx, dz);
    if (d < reach) {
      hitSomeone = true;
      bot.dizzyTimer = 2.0;
      bot.timer = Math.max(0.2, bot.timer * 0.4); // Works 2x faster after getting bonked!
      sound.playBonk();
      spawnParticles(bot.x, 1.4, bot.z, 0x00f5d4, 12, 2.0);
      spawnFloatingText(bot.x, 2.1, bot.z, '🤖💥 അയ്യോ മുതലാളി! സ്പീഡ് കൂട്ടി!!', '#38bdf8');
    }
  }

  // 4. Check Hotel Customers! (NO money increase — ONLY adds extra waiting time / patience!)
  const ay = attacker.y || 0;
  for (const c of customers) {
    const cx = c.mesh.position.x;
    const cy = c.mesh.position.y;
    const cz = c.mesh.position.z;
    if (Math.abs(cy - ay) > 1.8) continue; // Must be on the same floor!
    const dx = cx - attacker.x;
    const dz = cz - attacker.z;
    const d = Math.hypot(dx, dz);
    if (d < reach) {
      hitSomeone = true;
      c.dizzyTimer = 2.8;
      c.bonkBounce = 0.45;
      // Only increases customer waiting time (patience) — NO extra coins!
      if (c.phase === 'waiting') {
        c.patience = Math.min(c.maxPatience + 15, c.patience + 20);
      }
      renderOrdersUI();

      sound.playBonk();
      spawnParticles(cx, cy + 1.5, cz, 0xfbbf24, 15, 2.2);
      const quote = speakCustomer('bonk', c) || 'അയ്യോ ഷെഫേ!';
      spawnFloatingText(cx, cy + 2.3, cz, `${quote} (⏳ +20s സമയം കൂടി!)`, '#fbbf24');
    }
  }

  if (!hitSomeone) {
    spawnFloatingText(attacker.x, ay + 1.95, attacker.z, '🍳 വീശി! (അടുത്ത് ആരുമില്ല)', '#cbd5e1');
  }
}

// ============================================================================
// MOBILE VIRTUAL JOYSTICK & FIRST-PERSON TOUCH-LOOK
// ============================================================================
const joystick = { active: false, pointerId: null, dx: 0, dy: 0, startX: 0, startY: 0 };
const joyZone = document.getElementById('joystick-zone');
const joyStickEl = document.getElementById('joystick-stick');

if (joyZone && joyStickEl) {
  joyZone.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    sound.init();
    joystick.active = true;
    joystick.pointerId = e.pointerId;
    const rect = joyZone.getBoundingClientRect();
    joystick.startX = rect.left + rect.width / 2;
    joystick.startY = rect.top + rect.height / 2;
    joyZone.setPointerCapture(e.pointerId);
    updateJoystickMove(e.clientX, e.clientY);
  });

  joyZone.addEventListener('pointermove', (e) => {
    if (!joystick.active || e.pointerId !== joystick.pointerId) return;
    updateJoystickMove(e.clientX, e.clientY);
  });

  const endJoy = (e) => {
    if (e.pointerId !== joystick.pointerId) return;
    joystick.active = false;
    joystick.dx = 0;
    joystick.dy = 0;
    joyStickEl.style.transform = 'translate(-50%, -50%)';
  };
  joyZone.addEventListener('pointerup', endJoy);
  joyZone.addEventListener('pointercancel', endJoy);
}

function updateJoystickMove(cx, cy) {
  const maxR = 38;
  let vx = cx - joystick.startX;
  let vy = cy - joystick.startY;
  const dist = Math.hypot(vx, vy);
  if (dist > maxR) {
    vx = (vx / dist) * maxR;
    vy = (vy / dist) * maxR;
  }
  joystick.dx = vx / maxR;
  joystick.dy = vy / maxR;
  joyStickEl.style.transform = `translate(calc(-50% + ${vx}px), calc(-50% + ${vy}px))`;
}

// First-Person Drag-to-Look state on main 3D canvas
const fpvLook = { dragging: false, pointerId: null, lastX: 0, lastY: 0, moved: false };

const bikeButton = document.createElement('button');
bikeButton.id = 'btn-chef-bike'; bikeButton.type = 'button'; bikeButton.textContent = '🏍️ Bike [B]';
bikeButton.hidden = true; bikeButton.setAttribute('aria-label', 'ബൈക്കിൽ കയറുക / ഇറങ്ങുക');
document.body.appendChild(bikeButton);
function toggleChefBike() {
  if (!state.started) return;
  chefBike.toggle(player, state, text => spawnFloatingText(player.x, 2.2, player.z, text, '#fde68a'));
  setCameraMode(state.cameraMode);
}
bikeButton.addEventListener('click', toggleChefBike);
const bikeViewButton = document.createElement('button');
bikeViewButton.id = 'btn-bike-view'; bikeViewButton.textContent = '👀 Bike POV'; bikeViewButton.hidden = true;
document.body.appendChild(bikeViewButton);
bikeViewButton.onclick = () => setCameraMode(state.cameraMode === 3 ? 1 : 3);

const keys = {};
window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
    return;
  }

  keys[e.code] = true;

  if (activePantryStation && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
    const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
    const itemId = activePantryStation.items[idx];
    if (itemId) pickFromPantry(itemId, player);
    return;
  }

  if (e.code === 'Escape') {
    groceryModal.hidden=true;
    closePantryPopup();
    document.getElementById('modal-upgrades').style.display = 'none';
    document.getElementById('modal-menu').style.display = 'none';
    document.getElementById('modal-mp').style.display = 'none';
    return;
  }

  if (!state.started) return;
  if(player2.enabled && e.code==='KeyN' && !e.repeat){const temp={cameraMode:1};localSecondBike.toggle(player2,temp,text=>spawnFloatingText(player2.x,2,player2.z,text,'#a5e4ff'));return;}
  if (e.code === 'KeyB' && !e.repeat) { toggleChefBike(); return; }
  if (chefBike.active && ['KeyE', 'Space', 'KeyF', 'KeyQ'].includes(e.code)) return;

  if (e.code === 'KeyE' || e.code === 'Space') {
    e.preventDefault();
    handleNearestInteract(player);
  } else if (e.code === 'KeyF') {
    e.preventDefault();
    triggerBonkAttack(player);
  } else if (player2.enabled && e.code === 'Period') {
    e.preventDefault();
    triggerBonkAttack(player2);
  } else if (player2.enabled && (e.code === 'Enter' || e.code === 'Slash')) {
    e.preventDefault();
    handleNearestInteract(player2);
  } else if (e.code === 'KeyQ') {
    triggerSmartPrep();
  } else if (e.code === 'KeyV') {
    toggleFirstPersonView();
  } else if (e.code === 'KeyT') {
    e.preventDefault();
    openAndFocusChat();
  } else if (e.code === 'KeyC') {
    cycleCameraMode();
  } else if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && player.dashCooldown <= 0) {
    player.dashTimer = 0.26;
    player.dashCooldown = 1.1;
    spawnParticles(player.x, 0.3, player.z, 0x38bdf8, 6, 1.2);
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

// Raycaster for 3D Mouse/Touch Click-to-Walk & Click-Station-to-Interact
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

// Prevent right-click context menu on 3D game canvas so Right-Click performs 🍳 Bonk Attack!
renderer.domElement.addEventListener('contextmenu', (e) => {
  e.preventDefault();
});

// Desktop Pointer Lock Mouse Look (360° Smooth FPS Head Rotation!)
document.addEventListener('mousemove', (e) => {
  if (state.cameraMode === 3 && document.pointerLockElement === renderer.domElement) {
    if(Math.abs(e.movementX||0)+Math.abs(e.movementY||0)>2) controlCoach.record('look');
    state.fpvYaw -= (e.movementX || 0) * 0.0026;
    state.fpvPitch = THREE.MathUtils.clamp(state.fpvPitch - (e.movementY || 0) * 0.0022, -0.95, 0.78);
    player.rotY = state.fpvYaw;
  }
});

renderer.domElement.addEventListener('pointerdown', (e) => {
  if (!state.started) return;
  if (activePantryStation) return;

  // In First-Person View (cameraMode === 3):
  if (state.cameraMode === 3) {
    // Desktop Mouse: Lock Pointer on Click, Left-Click to Cook/Serve, Right-Click to Bonk!
    if (e.pointerType !== 'touch' && !isTouchPrimary()) {
      if (document.pointerLockElement !== renderer.domElement) {
        requestFpvPointerLock();
        // Also allow immediate interaction if right next to a station/table
        if (e.button === 2) triggerBonkAttack(player);
        else if (e.button === 0) handleNearestInteract(player);
      } else {
        if (e.button === 2) {
          triggerBonkAttack(player);
        } else if (e.button === 0) {
          handleNearestInteract(player);
        }
      }
      return;
    }

    // Mobile Touch: Drag anywhere on screen to rotate Chef POV, quick tap to interact!
    fpvLook.dragging = true;
    fpvLook.pointerId = e.pointerId;
    fpvLook.lastX = e.clientX;
    fpvLook.lastY = e.clientY;
    fpvLook.moved = false;
    renderer.domElement.setPointerCapture?.(e.pointerId);
    return;
  }

  // Right-click in 3rd-person view also triggers Bonk!
  if (e.button === 2) {
    triggerBonkAttack(player);
    return;
  }

  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  // Intersect against current floor plane (Ground y=0 or 2nd Floor y=FLOOR2_Y)
  const activePlaneY = (player.y || 0) > 1.8 ? FLOOR2_Y : 0;
  groundPlane.constant = -activePlaneY;
  const hitPoint = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(groundPlane, hitPoint)) return;

  const hx = activePlaneY > 1.0 ? THREE.MathUtils.clamp(hitPoint.x, -10.0, 10.0) : THREE.MathUtils.clamp(hitPoint.x, -220.0, 220.0);
  const hz = activePlaneY > 1.0 ? THREE.MathUtils.clamp(hitPoint.z, 0.9, 7.6) : THREE.MathUtils.clamp(hitPoint.z, -7.2, 21.8);

  // Check if user clicked on/near a Kitchen Station (Ground floor only)
  if (activePlaneY < 1.0) {
    let clickedStation = null;
    let bestStDist = 1.45;
    for (const st of world.stations) {
      const d = Math.hypot(hx - st.x, hz - st.z);
      if (d < bestStDist) {
        bestStDist = d;
        clickedStation = st;
      }
    }

    if (clickedStation) {
      const approachX = clickedStation.x < -8.5 ? clickedStation.x + 1.45 : clickedStation.x > 8.5 ? clickedStation.x - 1.45 : clickedStation.x;
      const approachZ = clickedStation.z < -6.2 ? clickedStation.z + 1.45 : clickedStation.z;
      player.targetPos = { x: approachX, y: 0, z: approachZ, station: clickedStation };
      showClickRing(clickedStation.x, clickedStation.z, 0);
      return;
    }
  }

  let clickedTable = null;
  let bestTblDist = 1.5;
  for (const tbl of world.tables) {
    if (!tbl.unlocked) continue;
    if (Math.abs((tbl.y || 0) - activePlaneY) > 1.2) continue;
    const d = Math.hypot(hx - tbl.x, hz - tbl.z);
    if (d < bestTblDist) {
      bestTblDist = d;
      clickedTable = tbl;
    }
  }

  if (clickedTable) {
    player.targetPos = { x: clickedTable.x, y: clickedTable.y || 0, z: clickedTable.z - 1.35, table: clickedTable };
    showClickRing(clickedTable.x, clickedTable.z, clickedTable.y || 0);
    return;
  }

  player.targetPos = { x: hx, y: activePlaneY, z: hz };
  showClickRing(hx, hz, activePlaneY);
});

renderer.domElement.addEventListener('pointermove', (e) => {
  if (state.cameraMode === 3 && fpvLook.dragging && e.pointerId === fpvLook.pointerId) {
    const dx = e.clientX - fpvLook.lastX;
    const dy = e.clientY - fpvLook.lastY;
    if (Math.hypot(dx, dy) > 4) {fpvLook.moved = true;controlCoach.record('look');}
    fpvLook.lastX = e.clientX;
    fpvLook.lastY = e.clientY;
    state.fpvYaw -= dx * 0.0055;
    state.fpvPitch = THREE.MathUtils.clamp(state.fpvPitch - dy * 0.0042, -0.85, 0.65);
    player.rotY = state.fpvYaw;
  }
});

const endFpvLook = (e) => {
  if (fpvLook.dragging && e.pointerId === fpvLook.pointerId) {
    fpvLook.dragging = false;
    if (!fpvLook.moved && state.cameraMode === 3) {
      handleNearestInteract(player);
    }
  }
};
renderer.domElement.addEventListener('pointerup', endFpvLook);
renderer.domElement.addEventListener('pointercancel', endFpvLook);

function showClickRing(x, z, y = 0) {
  clickMarker.position.set(x, y + 0.05, z);
  clickMarker.material.opacity = 0.9;
}

function findNearestInteractable(actor = player) {
  let best = null;
  let bestScore = 2.45;
  const ay = actor.y || 0;
  const useFpvAim = actor === player && state.cameraMode === 3;
  const lookX = Math.sin(state.fpvYaw);
  const lookZ = Math.cos(state.fpvYaw);

  // Kitchen stations are on Ground Floor (y = 0)
  if (ay < 1.6) {
    for (const st of world.stations) {
      const dx = st.x - actor.x;
      const dz = st.z - actor.z;
      const d = Math.hypot(dx, dz);
      if (d > 2.45) continue;
      let score = d;
      if (useFpvAim && d > 0.2) {
        const dot = (dx / d) * lookX + (dz / d) * lookZ;
        if (dot < -0.25) continue; // Ignore stations behind the player in FPV
        score = d - dot * 0.65; // Prefer station directly in crosshair!
      }
      if (score < bestScore) {
        bestScore = score;
        best = { kind: 'station', ref: st };
      }
    }
  }

  for (const tbl of world.tables) {
    if (!tbl.unlocked) continue;
    const ty = tbl.y || 0;
    if (Math.abs(ay - ty) > 1.6) continue; // Only match tables on the same floor!
    const dx = tbl.x - actor.x;
    const dz = tbl.z - actor.z;
    const d = Math.hypot(dx, dz);
    if (d > 2.55) continue;
    let score = d;
    if (useFpvAim && d > 0.2) {
      const dot = (dx / d) * lookX + (dz / d) * lookZ;
      if (dot < -0.25) continue;
      score = d - dot * 0.65;
    }
    if (score < bestScore) {
      bestScore = score;
      best = { kind: 'table', ref: tbl };
    }
  }
  return best;
}

function handleNearestInteract(actor = player) {
  if(actor===player && state.started) controlCoach.record('use');
  if (actor === player && supplyPending.size) return;
  if ((actor === player && chefBike.active) || (actor===player2 && localSecondBike.active)) return;
  if (actor === player && activePantryStation) {
    closePantryPopup();
    return;
  }
  if(mp.role!=='guest' && humanStaff.takeReady(actor)){sound.playPickup();return;}
  const nearest = findNearestInteractable(actor);
  if (!nearest) return;
  if (nearest.kind === 'station') interactWithStation(nearest.ref, actor);
  else if (nearest.kind === 'table') interactWithTable(nearest.ref, actor);
}

// ============================================================================
// UI MODALS: HOTEL UPGRADES (10 TIERS), TOOLS (8 TIERS), & 20 FOOD MENU
// ============================================================================
function updateHUD() {
  const tier = HOTEL_TIERS[state.hotelLevel - 1];
  document.getElementById('hud-stars').textContent = tier.stars;
  document.getElementById('hud-hotel-name').textContent = tier.name;
  document.getElementById('hud-hotel-sub').textContent =
    `Tier ${state.hotelLevel}/${HOTEL_TIERS.length} • +${Math.round((tier.tipMultiplier - 1) * 100)}% Tips`;

  document.getElementById('hud-coins').textContent = `₹${state.coins.toLocaleString()}`;
  document.getElementById('hud-served').textContent = state.totalServed.toString();
  document.getElementById('hud-combo').textContent = `x${state.combo.toFixed(1)}`;
  document.getElementById('hud-menu-count').textContent = `${state.unlockedRecipes.size}/${RECIPES.length}`;

  // Show notification dot if any upgrade or recipe is affordable!
  const nextHotel = HOTEL_TIERS[state.hotelLevel];
  let canBuySomething = nextHotel && state.coins >= nextHotel.cost;
  if (!canBuySomething) {
    for (const key of Object.keys(TOOL_UPGRADES)) {
      const cfg = TOOL_UPGRADES[key];
      const lvl = state.toolLevels[key] || 1;
      if (lvl < cfg.maxLevel) {
        const cost = Math.round(cfg.baseCost * Math.pow(cfg.costScale, lvl - 1));
        if (state.coins >= cost) {
          canBuySomething = true;
          break;
        }
      }
    }
  }
  document.getElementById('upgrade-dot').style.display = canBuySomething ? 'inline-block' : 'none';
}

function renderUpgradesModal() {
  // 1. Hotel Prestige Banner + 10-Tier Roadmap
  const banner = document.getElementById('hotel-upgrade-banner');
  const nextTier = HOTEL_TIERS[state.hotelLevel];

  if (nextTier) {
    const canAfford = state.coins >= nextTier.cost;
    banner.innerHTML = `
      <div class="hotel-next-card">
        <div>
          <div style="font-size:0.78rem;color:#fbbf24;font-weight:800;">NEXT GRAND HOTEL EXPANSION (TIER ${nextTier.level}/10)</div>
          <h3 style="font-size:1.25rem;margin-top:3px;">${nextTier.stars} ${nextTier.name}</h3>
          <p style="font-size:0.84rem;color:#cbd5e1;margin-top:4px;">${nextTier.desc}</p>
        </div>
        <button class="buy-btn" id="btn-buy-hotel-tier" ${canAfford ? '' : 'disabled'}>
          🏨 Upgrade Hotel (₹${nextTier.cost.toLocaleString()})
        </button>
      </div>
    `;
    document.getElementById('btn-buy-hotel-tier').onclick = () => {
      if (state.coins < nextTier.cost) return;
      state.coins -= nextTier.cost;
      state.hotelLevel += 1;
      sound.playUpgrade();
      applyHotelTierVisuals(world, state.hotelLevel, state.toolLevels.decorAmbiance, state.toolLevels);
      spawnParticles(0, 2.2, 2.0, 0xffd700, 26, 2.5);
      spawnFloatingText(0, 2.5, 1.5, `🎉 UPGRADED TO ${nextTier.name.toUpperCase()}!`, '#fbbf24');
      saveProgress();
      updateHUD();
      renderUpgradesModal();
    };
  } else {
    banner.innerHTML = `
      <div class="hotel-next-card">
        <div>
          <h3 style="font-size:1.25rem;color:#fde68a;">👑 MAXIMUM CELESTIAL EMPIRE REACHED!</h3>
          <p style="font-size:0.85rem;color:#cbd5e1;">Your 5-Star Palace is at peak architectural prestige (+325% VIP Tips)!</p>
        </div>
      </div>
    `;
  }

  const tierList = document.getElementById('hotel-tier-list');
  tierList.innerHTML = HOTEL_TIERS.map((t) => {
    const cls = t.level === state.hotelLevel ? 'current' : t.level < state.hotelLevel ? 'unlocked' : '';
    return `
      <div class="tier-card ${cls}">
        <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.86rem;">
          <span>Lv.${t.level} ${t.name}</span>
          <span>${t.stars}</span>
        </div>
        <div style="font-size:0.74rem;color:#cbd5e1;margin-top:4px;">${t.desc}</div>
        <div style="font-size:0.72rem;color:#4ade80;margin-top:6px;font-weight:700;">
          Floors: ${t.floors || 1}F • Tables: ${t.tables} • Tips: x${t.tipMultiplier.toFixed(2)}
        </div>
      </div>
    `;
  }).join('');

  // 2. Kitchen Tools, Chef Speed, Decor & AI Sous-Chef Bots
  const toolsGrid = document.getElementById('tools-upgrade-grid');
  toolsGrid.innerHTML = '';
  renderStaffHiring(toolsGrid);

  Object.values(TOOL_UPGRADES).forEach((cfg) => {
    const lvl = state.toolLevels[cfg.id] || 1;
    const isMax = lvl >= cfg.maxLevel;
    const cost = Math.round(cfg.baseCost * Math.pow(cfg.costScale, lvl - 1));
    const hireLocked = cfg.id==='sousChef' && (state.hotelLevel<(cfg.minHotelLevel||3) || mp.role==='guest');
    const canAfford = !isMax && !hireLocked && state.coins >= cost;
    const tierName = cfg.tiers[Math.min(lvl - 1, cfg.tiers.length - 1)];
    const nextTierName = !isMax ? cfg.tiers[Math.min(lvl, cfg.tiers.length - 1)] : 'MAXED';

    let dotsHtml = '<div class="lvl-dots">';
    for (let i = 1; i <= cfg.maxLevel; i++) {
      dotsHtml += `<div class="lvl-dot ${i <= lvl ? 'on' : ''}"></div>`;
    }
    dotsHtml += '</div>';

    const card = document.createElement('div');
    card.className = 'upgrade-card';
    card.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3>${cfg.icon} ${cfg.name}</h3>
          <span style="font-size:0.76rem;color:#fbbf24;font-weight:800;">Lv.${lvl}/${cfg.maxLevel}</span>
        </div>
        <div style="font-size:0.78rem;color:#38bdf8;font-weight:700;margin-top:3px;">Current: ${tierName}</div>
        ${dotsHtml}
        <p style="font-size:0.75rem;color:#cbd5e1;margin-top:7px;line-height:1.35;">${cfg.desc}</p>
      </div>
      <button class="buy-btn" ${canAfford ? '' : 'disabled'}>
        ${hireLocked ? (mp.role==='guest' ? '🔒 Host മാത്രം hire ചെയ്യാം' : '🔒 Hotel Level 3-ൽ തുറക്കും') : isMax ? '✨ MAX LEVEL' : `${cfg.id==='sousChef'?'👨‍🍳 Hire':'⬆️'} ${nextTierName} (₹${cost.toLocaleString()})`}
      </button>
    `;

    card.querySelector('button').onclick = () => {
      if (isMax || state.coins < cost || (cfg.id==='sousChef' && (state.hotelLevel<(cfg.minHotelLevel||3) || mp.role==='guest'))) return;
      state.coins -= cost;
      state.toolLevels[cfg.id] = lvl + 1;
      sound.playUpgrade();
      applyHotelTierVisuals(world, state.hotelLevel, state.toolLevels.decorAmbiance, state.toolLevels);
      syncSousChefBots();
      spawnParticles(player.x, 1.5, player.z, 0x38bdf8, 16, 2.0);
      saveProgress();
      updateHUD();
      renderUpgradesModal();
    };
    toolsGrid.appendChild(card);
  });
}

function renderStaffHiring(grid){
 const panel=document.createElement('section');panel.className='upgrade-card';panel.id='staff-hire-panel';panel.style.gridColumn='1 / -1';
 panel.innerHTML=`<h3>👨‍🍳🍽️ ആളുകളെ ജോലിക്ക് എടുക്കാം</h3><p>Single-player ✅ · AI bot helpers · Level 1 മുതൽ · Hire fee ഒറ്റത്തവണ · ഓരോ ആളിനും ഓരോ shift-നും salary ₹150 · Pantry stock വേണം</p><p>Cook stock ഉപയോഗിച്ച് ഭക്ഷണം തയ്യാറാക്കും; waiter pass / counter-ലെ ready dishes എടുത്ത് serve ചെയ്യും. Ready dish ഉള്ളപ്പോൾ pass marker-ൽ E / Use അമർത്തി നിങ്ങൾക്കും എടുക്കാം.</p><div id="staff-hire-buttons" style="display:flex;flex-wrap:wrap;gap:10px"></div><p>👨‍🍳 ${humanStaff.counts.cook}/2 cooks · 🍽️ ${humanStaff.counts.waiter}/2 waiters</p><p>☀️ 06:00 / 🌙 18:00: ₹${150*(humanStaff.counts.cook+humanStaff.counts.waiter)} / shift · കുടിശ്ശിക ₹${humanStaff.salaryDebt}. Salary ബാക്കിയുണ്ടെങ്കിൽ staff ജോലി നിർത്തും.</p>`;
 for(const role of ['cook','waiter']){const button=document.createElement('button');button.className='buy-btn';button.id=`hire-human-${role}`;
 button.disabled=mp.role==='guest'||humanStaff.counts[role]>=STAFF_LIMIT||state.coins<STAFF_PRICES[role];
 button.textContent=mp.role==='guest'?'🔒 Host മാത്രം hire ചെയ്യാം':`${role==='cook'?'👨‍🍳 Cook':'🍽️ Waiter'} hire ₹${STAFF_PRICES[role]} (${humanStaff.counts[role]}/2)`;
 button.onclick=()=>{const r=humanStaff.hire(role,mp.role!=='guest');if(r.ok){saveProgress();updateHUD();sound.playUpgrade();renderUpgradesModal();}else supplyToast(r.reason);};panel.querySelector('#staff-hire-buttons').appendChild(button);}
 grid.appendChild(panel);
}

function renderMenuModal() {
  const grid = document.getElementById('recipes-grid');
  grid.innerHTML = '';

  RECIPES.forEach((r) => {
    const isUnlocked = state.unlockedRecipes.has(r.id);
    const hotelReqMet = state.hotelLevel >= r.minHotelLevel;
    const canUnlock = !isUnlocked && hotelReqMet && state.coins >= r.unlockCost;

    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.style.borderColor = isUnlocked ? 'rgba(74, 222, 128, 0.5)' : 'rgba(148, 163, 184, 0.25)';

    card.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3>${r.emoji} ${r.name}</h3>
          <span style="color:#4ade80;font-weight:800;font-size:0.88rem;">₹${r.price}</span>
        </div>
        <div style="font-size:0.7rem;color:#fbbf24;font-weight:700;margin-top:2px;">
          ${r.category} • Min Hotel Lv.${r.minHotelLevel}
        </div>
        <div style="font-size:0.76rem;color:#e2e8f0;margin-top:8px;background:rgba(0,0,0,0.28);padding:7px 9px;border-radius:8px;">
          <b>Recipe:</b> ${r.guide}
        </div>
      </div>
      ${
        isUnlocked
          ? `<button class="buy-btn" disabled style="background:#14532d;color:#86efac;">✅ Active on Hotel Menu</button>`
          : !hotelReqMet
            ? `<button class="buy-btn" disabled>🔒 Needs Hotel Tier ${r.minHotelLevel}</button>`
            : `<button class="buy-btn" ${canUnlock ? '' : 'disabled'}>🔓 Unlock Dish (₹${r.unlockCost})</button>`
      }
    `;

    if (!isUnlocked && hotelReqMet) {
      card.querySelector('button').onclick = () => {
        if (state.coins < r.unlockCost) return;
        state.coins -= r.unlockCost;
        state.unlockedRecipes.add(r.id);
        sound.playUpgrade();
        saveProgress();
        updateHUD();
        renderMenuModal();
      };
    }

    grid.appendChild(card);
  });
}

function renderOrdersUI() {
  const list = document.getElementById('orders-list');
  const waiting = customers.filter((c) => c.phase === 'waiting');

  list.innerHTML = waiting
    .map((c) => {
      const pct = Math.max(0, Math.min(100, (c.patience / c.maxPatience) * 100));
      const barCol = pct > 55 ? '#22c55e' : pct > 25 ? '#f59e0b' : '#ef4444';
      const tierMult = HOTEL_TIERS[state.hotelLevel - 1].tipMultiplier * (c.isVIP ? 1.75 : 1);
      const estPay = Math.round(c.recipe.price * tierMult);
      return `
        <div class="order-ticket ${c.isVIP ? 'vip' : ''}" data-cid="${c.id}">
          <div class="ticket-top">
            <span>${c.isVIP ? '👑 ' : ''}${c.recipe.emoji} ${c.recipe.name}</span>
            <span class="ticket-price">~₹${estPay}</span>
          </div>
          <div class="ticket-guide">${c.table.floor === 2 ? '⬆️ 2nd Floor' : '1F'} Table #${c.table.id + 1} • ${c.recipe.guide}</div>
          <div class="patience-bar">
            <div class="patience-fill" style="width:${pct}%;background:${barCol};"></div>
          </div>
        </div>
      `;
    })
    .join('');

  // Clicking an order ticket triggers Smart Prep step for convenience!
  list.querySelectorAll('.order-ticket').forEach((el) => {
    el.onclick = () => triggerSmartPrep();
  });
}

// ============================================================================
// FLOATING WORLD-SPACE 2D LABELS & POPUPS
// ============================================================================
const labelsLayer = document.getElementById('world-labels');
const stationTags = new Map();
const customerTags = new Map();

const projectedPoint = new THREE.Vector3();
function projectToScreen(x, y, z) {
  const v = projectedPoint.set(x, y, z);
  v.project(camera);
  if (v.z > 1 || v.z < -1 || Math.abs(v.x)>1.1 || Math.abs(v.y)>1.1) return null;
  return {
    sx: (v.x * 0.5 + 0.5) * window.innerWidth,
    sy: (-v.y * 0.5 + 0.5) * window.innerHeight
  };
}

function spawnFloatingText(x, y, z, text, color = '#4ade80') {
  const pt = projectToScreen(x, y, z);
  if (!pt) return;
  const el = document.createElement('div');
  el.className = 'floating-fx';
  el.style.left = `${pt.sx}px`;
  el.style.top = `${pt.sy}px`;
  el.style.color = color;
  el.textContent = text;
  labelsLayer.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}

function setLabelHTML(el,html){if(el._lastHTML!==html){el.innerHTML=html;el._lastHTML=html;}}
function updateWorldLabels() {
  const insideHotel=state.started && Math.abs(player.x)<11.5 && player.z>-8 && player.z<8.6;
  for(const el of [...stationTags.values(),...customerTags.values()])if(!insideHotel)el.style.display='none';
  // Station tags (always show icon + progress bar when cooking or item placed)
  for (const st of world.stations) {
    let tag = stationTags.get(st.id);
    if (!tag) {
      tag = document.createElement('div');
      tag.className = 'world-tag';
      labelsLayer.appendChild(tag);
      stationTags.set(st.id, tag);
    }

    if(!insideHotel || Math.hypot(player.x-st.x,player.z-st.z)>9 || (player.y||0)>2){tag.style.display='none';continue;}
    const pt = projectToScreen(st.x, 1.75, st.z);
    if (!pt) {
      tag.style.display = 'none';
      continue;
    }
    tag.style.display = 'block';
    tag.style.left = `${pt.sx}px`;
    tag.style.top = `${pt.sy}px`;

    if (st.processTimer > 0) {
      const pct = Math.round(Math.min(100, ((st.processDuration - st.processTimer) / st.processDuration) * 100));
      tag.className = 'world-tag cooking';
      setLabelHTML(tag, `
        <div>${st.icon} Cooking...</div>
        <div class="mini-prog"><div class="mini-prog-fill" style="width:${pct}%"></div></div>
      `);
    } else if (st.heldItem) {
      tag.className = 'world-tag';
      setLabelHTML(tag, `✅ ${getItemDisplayName(st.heldItem)}`);
    } else {
      tag.className = 'world-tag';
      const lvlTxt = st.toolKey ? ` <span style="color:#fbbf24;">Lv.${state.toolLevels[st.toolKey]}</span>` : '';
      setLabelHTML(tag, `${st.icon} ${st.title.split('#')[0].trim()}${lvlTxt}`);
    }
  }

  // Customer speech bubbles above dining tables
  const activeIds = new Set(customers.map((c) => c.id));
  for (const [cid, el] of customerTags.entries()) {
    if (!activeIds.has(cid)) {
      el.remove();
      customerTags.delete(cid);
    }
  }

  for (const c of customers) {
    let bubble = customerTags.get(c.id);
    if (!bubble) {
      bubble = document.createElement('div');
      bubble.className = 'world-tag order-bubble';
      labelsLayer.appendChild(bubble);
      customerTags.set(c.id, bubble);
    }

    if (!insideHotel || Math.hypot(player.x-c.mesh.position.x,player.z-c.mesh.position.z)>10 || Math.abs((player.y||0)-(c.mesh.position.y||0))>2 || (c.phase !== 'waiting' && c.phase !== 'eating')) {
      bubble.style.display = 'none';
      continue;
    }
    const pt = projectToScreen(c.mesh.position.x, c.mesh.position.y + 2.15, c.mesh.position.z);
    if (!pt) {
      bubble.style.display = 'none';
      continue;
    }
    bubble.style.display = 'block';
    bubble.style.left = `${pt.sx}px`;
    bubble.style.top = `${pt.sy}px`;

    if (c.phase === 'waiting') {
      const pct = Math.round(Math.max(0, Math.min(100, (c.patience / c.maxPatience) * 100)));
      const col = pct > 55 ? '#22c55e' : pct > 25 ? '#f59e0b' : '#ef4444';
      setLabelHTML(bubble, `
        <div>${c.isVIP ? '👑 ' : ''}${c.recipe.emoji} ${c.recipe.name}</div>
        <div class="mini-prog" style="width:100%;background:#e2e8f0;">
          <div class="mini-prog-fill" style="width:${pct}%;background:${col};"></div>
        </div>
      `);
    } else {
      setLabelHTML(bubble, `😋 Delicious! ⭐`);
    }
  }

  // Floating Name Badges over Local Chef 2 & Remote P2P Chefs!
  updateChefNameTags();
}

const chefNameTags = new Map();
function updateChefNameTags() {
  const activeActors = [];
  if (player2.enabled) {
    activeActors.push({ key: 'local_p2', name: '🟢 Chef 2 (You)', x: player2.x, y: player2.y || 0, z: player2.z });
  }
  for (const [pid, rc] of remoteChefs.entries()) {
    activeActors.push({ key: pid, name: `👨‍🍳 ${rc.name}`, x: rc.mesh.position.x, y: rc.mesh.position.y || 0, z: rc.mesh.position.z });
  }

  const keepKeys = new Set(activeActors.map((a) => a.key));
  for (const [k, el] of chefNameTags.entries()) {
    if (!keepKeys.has(k)) {
      el.remove();
      chefNameTags.delete(k);
    }
  }

  for (const a of activeActors) {
    let el = chefNameTags.get(a.key);
    if (!el) {
      el = document.createElement('div');
      el.className = 'world-tag';
      el.style.borderColor = '#c4b5fd';
      el.style.background = 'rgba(30, 27, 75, 0.9)';
      labelsLayer.appendChild(el);
      chefNameTags.set(a.key, el);
    }
    const pt = projectToScreen(a.x, a.y + 2.05, a.z);
    if (!pt) {
      el.style.display = 'none';
      continue;
    }
    el.style.display = 'block';
    el.style.left = `${pt.sx}px`;
    el.style.top = `${pt.sy}px`;
    el.textContent = a.name;
  }

  // Update 3D Overhead Speech Bubbles for Chefs!
  updateChefSpeechBubbles();
}

// ============================================================================
// REAL-TIME P2P KITCHEN CHAT + 3D SPEECH BUBBLES
// ============================================================================
const chefSpeechMap = new Map(); // senderKey -> { text, expiresAt, el }
let unreadChatCount = 0;

function showChef3DSpeech(senderKey, text) {
  let entry = chefSpeechMap.get(senderKey);
  if (!entry) {
    const el = document.createElement('div');
    el.className = 'world-tag chef-speech';
    labelsLayer.appendChild(el);
    entry = { text, expiresAt: performance.now() + 4500, el };
    chefSpeechMap.set(senderKey, entry);
  } else {
    entry.text = text;
    entry.expiresAt = performance.now() + 4500;
  }
  entry.el.textContent = `💬 ${text}`;
}

function updateChefSpeechBubbles() {
  const now = performance.now();
  for (const [key, entry] of chefSpeechMap.entries()) {
    if (now > entry.expiresAt) {
      entry.el.remove();
      chefSpeechMap.delete(key);
      continue;
    }
    let ax = player.x;
    let ay = player.y || 0;
    let az = player.z;
    if (key !== 'self' && key !== mp.myId) {
      const rc = remoteChefs.get(key);
      if (!rc) {
        entry.el.style.display = 'none';
        continue;
      }
      ax = rc.mesh.position.x;
      ay = rc.mesh.position.y || 0;
      az = rc.mesh.position.z;
    }
    const pt = projectToScreen(ax, ay + 2.55, az);
    if (!pt) {
      entry.el.style.display = 'none';
      continue;
    }
    entry.el.style.display = 'block';
    entry.el.style.left = `${pt.sx}px`;
    entry.el.style.top = `${pt.sy}px`;
  }
}

function appendChatMessageUI({ senderId, name, text, color = '#fde68a', isSelf = false }) {
  const box = document.getElementById('chat-messages');
  if (!box) return;
  const row = document.createElement('div');
  row.className = 'chat-msg';

  const authorSpan = document.createElement('span');
  authorSpan.className = 'chat-author';
  authorSpan.style.color = isSelf ? '#fde68a' : color;
  authorSpan.textContent = `${name}:`;

  const textSpan = document.createElement('span');
  textSpan.textContent = text;

  row.appendChild(authorSpan);
  row.appendChild(textSpan);
  box.appendChild(row);

  while (box.children.length > 50) {
    box.removeChild(box.firstChild);
  }
  box.scrollTop = box.scrollHeight;

  // Trigger 3D speech bubble right above that chef's head!
  showChef3DSpeech(isSelf ? 'self' : senderId, text);

  // If chat dock is minimized when a friend chats, increment unread badge!
  const dock = document.getElementById('chat-dock');
  if (!isSelf && dock && dock.classList.contains('minimized')) {
    unreadChatCount += 1;
    const dot = document.getElementById('chat-unread-dot');
    if (dot) {
      dot.textContent = unreadChatCount.toString();
      dot.style.display = 'inline-block';
    }
  }
}

function sendLocalChat(rawText) {
  const clean = (rawText || '').trim();
  if (!clean) return;
  const nameInput = document.getElementById('mp-chef-name');
  if (nameInput && nameInput.value.trim()) {
    mp.myName = nameInput.value.trim();
  }
  const msgObj = mp.sendChatMessage(clean, '#38bdf8');
  if (msgObj) {
    appendChatMessageUI(msgObj);
    sound.playPickup();
  }
}

function openAndFocusChat() {
  exitPointerLockSafe();
  const dock = document.getElementById('chat-dock');
  const dot = document.getElementById('chat-unread-dot');
  if (dock) dock.classList.remove('minimized');
  unreadChatCount = 0;
  if (dot) dot.style.display = 'none';
  document.getElementById('chat-input')?.focus();
}

mp.onChatMessage = (chatObj) => {
  appendChatMessageUI({ ...chatObj, isSelf: false });
  sound.playBell();
};

mp.onBonkEvent = (msg) => {
  // Did a friend slap US with their frying pan?!
  if (msg.targetId === mp.myId || !msg.targetId) {
    player.knockVx = msg.kx || 0;
    player.knockVz = msg.kz || 5;
    player.dizzyTimer = 2.6;
    sound.playBonk();
    spawnParticles(player.x, 1.5, player.z, 0xffd700, 16, 2.3);
    spawnFloatingText(
      player.x,
      2.25,
      player.z,
      `💥 ${msg.attackerName || 'Friend'} നിങ്ങളെ ചട്ടുകം കൊണ്ട് തല്ലി!!`,
      '#ef4444'
    );
  } else {
    const rc = remoteChefs.get(msg.targetId);
    if (rc) {
      rc.dizzyTimer = 2.5;
      sound.playBonk();
      spawnParticles(rc.mesh.position.x, 1.5, rc.mesh.position.z, 0xffd700, 12, 2.0);
    }
  }
};

// ============================================================================
// SERVERLESS MULTIPLAYER SYNC (WebRTC P2P + Multi-Tab + Couch Multiplayer)
// ============================================================================
mp.onRosterChange = (rows, connecting) => {
  for (const id of ['btn-mp-host', 'btn-mp-join', 'btn-mp-tab-host', 'btn-mp-tab-join']) {
    const button = document.getElementById(id);
    if (button) button.disabled = connecting;
  }
  const list = document.getElementById('mp-roster');
  if (!list) return;
  list.replaceChildren(...rows.map((row) => {
    const item = document.createElement('li');
    const label = row.id === mp.myId ? 'നിങ്ങൾ' : row.role === 'host' ? 'Host' : row.role === 'local' ? 'Keyboard' : 'Guest';
    item.textContent = `🟢 ${row.name} · ${label}`;
    return item;
  }));
};

mp.onStatusChange = (statusText, count) => {
  const stEl = document.getElementById('mp-status-text');
  if (stEl) stEl.textContent = statusText;
  if(!chefBike.everMounted){const ids=[...new Set([mp.myId,...remoteChefs.keys()])].sort();const slot=Math.max(0,ids.indexOf(mp.myId));chefBike.mesh.position.x=4+slot*1.5;}
  const cntEl = document.getElementById('hud-mp-count');
  if (cntEl) cntEl.textContent = `${count}P`;
};

mp.onToast = (msg) => {
  spawnFloatingText(player.x, 2.25, player.z, msg, '#c4b5fd');
};

mp.onRemoteChefUpdate = (peerId, data) => {
  let rc = remoteChefs.get(peerId);
  if (!rc) {
    const palette = [0x38bdf8, 0xa855f7, 0xf59e0b, 0xec4899];
    const col = data.color || palette[remoteChefs.size % palette.length];
    const mesh = createChefModel({ isBot: false, primaryColor: 0xffffff, accentColor: col });
    mesh.position.set(data.x || 0, data.y || 0, data.z || -2);
    scene.add(mesh);
    rc = {
      id: peerId,
      name: data.name || 'Friend Chef',
      mesh,
      targetX: data.x || 0,
      targetY: data.y || 0,
      targetZ: data.z || -2,
      targetRotY: data.rotY || 0,
      held: null,
      lastHeldJson: 'null'
    };
    remoteChefs.set(peerId, rc);
    sound.playBell();
    mp.notifyStatus(mp.role === 'host' ? `Hosting ${mp.roomCode || 'Room'}` : `Connected to ${mp.roomCode || 'Host'}`);
  }
  if (!rc.bikeMesh) { rc.bikeMesh = createBike(); scene.add(rc.bikeMesh); }
  const parked=data.bike;
  rc.bikeMesh.visible=true;
  if(parked && Number.isFinite(parked.x) && Number.isFinite(parked.z)){
    rc.bikeMesh.position.set(THREE.MathUtils.clamp(parked.x,-220,220),0,THREE.MathUtils.clamp(parked.z,9.2,21.4));
    rc.bikeMesh.rotation.y=Number.isFinite(parked.heading)?parked.heading:0;
    if(rc.bikeMesh.userData.handlebar)rc.bikeMesh.userData.handlebar.rotation.y=THREE.MathUtils.clamp(parked.steer||0,-.5,.5);
  }else if(data.riding){rc.bikeMesh.position.set(data.x||0,0,data.z||10);rc.bikeMesh.rotation.y=data.rotY||0;}
  rc.riding = !!data.riding;
  rc.name = data.name || rc.name;
  rc.targetX = data.x;
  rc.targetY = typeof data.y === 'number' ? data.y : 0;
  rc.targetZ = data.z;
  rc.targetRotY = data.rotY;

  const heldJson = JSON.stringify(data.held || null);
  if (heldJson !== rc.lastHeldJson) {
    rc.lastHeldJson = heldJson;
    rc.held = data.held || null;
    refreshChefHeldVisual(rc);
  }
};

mp.onRemoteChefLeave = (peerId) => {
  const rc = remoteChefs.get(peerId);
  if (rc) {
    scene.remove(rc.mesh);
    if (rc.bikeMesh) scene.remove(rc.bikeMesh);
    remoteChefs.delete(peerId);
  }
};

// Host executes Guest actions on authoritative kitchen stations/tables
mp.onGuestAction = (peerId, action) => {
  if (!action) return;
  if (action.kind === 'supply') { handleSupplyRequest(peerId, action); return; }
  if (action.kind === 'station') {
    const st = world.stations.find((s) => s.id === action.stationId);
    if (st) {
      const proxyActor = {
        id: peerId,
        x: st.x,
        z: st.z,
        held: action.held || null,
        mesh: { userData: { carryAnchor: new THREE.Group(), handL: { position: { set() {} } }, handR: { position: { set() {} } } } }
      };
      interactWithStation(st, proxyActor);
    }
  } else if (action.kind === 'serve_table') {
    const tbl = world.tables.find((t) => t.id === action.tableId);
    if (tbl && tbl.customer && tbl.customer.phase === 'waiting') {
      const proxyServer = {
        held: { kind: 'plate', components: [], dishId: action.dishId },
        mesh: { userData: { carryAnchor: new THREE.Group(), handL: { position: { set() {} } }, handR: { position: { set() {} } } } }
      };
      completeOrderAtTable(tbl, proxyServer);
    }
  }
};

// Guest applies authoritative World State snapshot from Host
mp.onWorldSync = (snap) => {
  if (!snap) return;
  if (snap.supplies) { supplies.apply(snap.supplies); renderSupplyUI(); qualitySurfaces.decorate(); }
  if (Number.isFinite(snap.shiftMinute)) shiftLife.data.minute = snap.shiftMinute;
  if (Array.isArray(snap.reviews)) shiftLife.data.reviews = snap.reviews.slice(-30);
  if (snap.daily && typeof snap.daily.date === "string") shiftLife.data.daily = snap.daily;
  let tierChanged = false;
  if (snap.hotelLevel && snap.hotelLevel !== state.hotelLevel) {
    state.hotelLevel = snap.hotelLevel;
    tierChanged = true;
  }
  if (typeof snap.coins === 'number') state.coins = snap.coins;
  if (typeof snap.totalServed === 'number') state.totalServed = snap.totalServed;
  if (Array.isArray(snap.unlockedRecipes)) {
    state.unlockedRecipes = new Set(snap.unlockedRecipes);
  }
  if (snap.toolLevels) {
    if (JSON.stringify(snap.toolLevels) !== JSON.stringify(state.toolLevels)) {
      Object.assign(state.toolLevels, snap.toolLevels);
      tierChanged = true;
    }
  }
  if (tierChanged) {
    applyHotelTierVisuals(world, state.hotelLevel, state.toolLevels.decorAmbiance, state.toolLevels);
    syncSousChefBots();
  }

  // Sync stations
  if (Array.isArray(snap.stations)) {
    for (const sData of snap.stations) {
      const st = world.stations.find((x) => x.id === sData.id);
      if (!st) continue;
      if(st.processTimer>0 && sData.processTimer<=0 && sData.heldItem && sData.preparedBy===mp.myId) shiftLife.event('processed');
      st.preparedBy=sData.preparedBy;
      st.processOutput=sData.processOutput||null;
      st.processTimer = sData.processTimer;
      st.processDuration = sData.processDuration;
      if (JSON.stringify(st.heldItem) !== JSON.stringify(sData.heldItem)) {
        st.heldItem = sData.heldItem;
        refreshStationHeldVisual(st);
      }
    }
  }

  // Sync seated waiting/eating customers at tables
  if (Array.isArray(snap.tables)) {
    for (const tData of snap.tables) {
      const tbl = world.tables.find((t) => t.id === tData.id);
      if (!tbl) continue;
      if (!tData.cust && tbl.servedMesh) { tbl.dishAnchor.remove(tbl.servedMesh); tbl.servedMesh=null; }
      if (tData.cust) {
        if (!tbl.customer || tbl.customer.id !== tData.cust.id) {
          if (tbl.customer) {
            scene.remove(tbl.customer.mesh);
            const idx = customers.indexOf(tbl.customer);
            if (idx !== -1) customers.splice(idx, 1);
          }
          const recipe = RECIPES.find((r) => r.id === tData.cust.recipeId) || RECIPES[0];
          const mesh = createCustomerModel({ isVIP: tData.cust.isVIP });
          const ty = tbl.y || 0;
          mesh.position.set(tbl.x, ty + 0.08, tbl.z + 1.1);
          mesh.rotation.y = Math.PI;
          scene.add(mesh);
          const newCust = {
            id: tData.cust.id,
            mesh,
            x: tbl.x,
            y: ty,
            z: tbl.z + 1.1,
            rotY: Math.PI,
            table: tbl,
            recipe,
            isVIP: tData.cust.isVIP,
            phase: tData.cust.phase,
            patience: tData.cust.patience,
            maxPatience: tData.cust.maxPatience,
            eatTimer: 2.0
          };
          tbl.customer = newCust;
          customers.push(newCust);
        } else {
          tbl.customer.phase = tData.cust.phase;
          tbl.customer.patience = tData.cust.patience;
        }
      } else if (tbl.customer) {
        scene.remove(tbl.customer.mesh);
        const idx = customers.indexOf(tbl.customer);
        if (idx !== -1) customers.splice(idx, 1);
        tbl.customer = null;
      }
    }
  }

  humanStaff.apply(snap.staff);
  updateHUD();
  renderOrdersUI();
};

function buildWorldSnapshot() {
  return {
    staff: humanStaff.snapshot(),
    supplies: supplies.snapshot(),
    shiftMinute: shiftLife.data.minute,
    reviews: shiftLife.data.reviews,
    daily: shiftLife.data.daily,
    coins: state.coins,
    totalServed: state.totalServed,
    hotelLevel: state.hotelLevel,
    unlockedRecipes: Array.from(state.unlockedRecipes),
    toolLevels: state.toolLevels,
    stations: world.stations.map((s) => ({
      id: s.id,
      heldItem: s.heldItem,
      processTimer: s.processTimer,
      processDuration: s.processDuration,
      processOutput: s.processOutput,
      preparedBy: s.preparedBy
    })),
    tables: world.tables.map((t) => ({
      id: t.id,
      cust: t.customer
        ? {
            id: t.customer.id,
            recipeId: t.customer.recipe.id,
            isVIP: t.customer.isVIP,
            phase: t.customer.phase,
            patience: t.customer.patience,
            maxPatience: t.customer.maxPatience
          }
        : null
    }))
  };
}

// ============================================================================
// BUTTON WIRING & CAMERA MODES
// ============================================================================
document.getElementById('btn-start-game').onclick = () => {
  state.started = true;
    backgroundMusic.setStarted(true);
  sound.init();
  sound.playUpgrade();
  document.getElementById('welcome-modal').style.display = 'none';
  setCameraMode(3, true); // Guarantee game starts in First-Person View!
  requestFpvPointerLock(); // Lock mouse right as gameplay starts!
};

document.getElementById('btn-close-pantry').onclick = closePantryPopup;

document.getElementById('btn-open-upgrades').onclick = () => {
  exitPointerLockSafe();
  renderUpgradesModal();
  document.getElementById('modal-upgrades').style.display = 'flex';
};
document.getElementById('hud-hotel-badge').onclick = () => {
  exitPointerLockSafe();
  renderUpgradesModal();
  document.getElementById('modal-upgrades').style.display = 'flex';
};

document.getElementById('btn-open-menu').onclick = () => {
  exitPointerLockSafe();
  renderMenuModal();
  document.getElementById('modal-menu').style.display = 'flex';
};

mp.notifyStatus('Multiplayer Ready');

// Shared pantry inventory, grocery cargo and hotel service switch.
const supplyPending = new Map();
const supplySeen = new Set();
let supplySerial = 0;
let supplyUiSecond = -1;
const supplyPanel = document.createElement('section'); supplyPanel.id='supply-panel'; supplyPanel.hidden=true;
supplyPanel.innerHTML = `<div class="supply-toolbar"><button id="hotel-service">🏨 Hotel</button><button id="grocery-open">📦 Stock / കട</button></div><div id="grocery-modal" hidden><div class="grocery-header"><h3>PALACHARAK KADA · പലചരക്ക് കട</h3><button id="grocery-close" aria-label="Close store">✕</button></div><p id="supply-location"></p><button id="supply-refill">📦 Hotel pantry-ൽ Refill</button><div id="supply-items"></div><p id="supply-message" role="status"></p></div>`;
document.body.appendChild(supplyPanel);
const groceryModal=supplyPanel.querySelector('#grocery-modal');
function supplyToast(text){ supplyPanel.querySelector('#supply-message').textContent=text; spawnFloatingText(player.x,2.2,player.z,text,'#fde68a'); }
function nearPantry(actor){return (actor.y||0)<1 && world.stations.some(st=>st.type==='pantry'&&Math.hypot(actor.x-st.x,actor.z-st.z)<3.2);}
function closeHotelCustomers(){
  for(const c of customers){
    if(['leaving','leaving_street','walking_to_top_stairs','descending_stairs'].includes(c.phase))continue;
    if(c.table.customer===c)c.table.customer=null;
    if(c.table.servedMesh){c.table.dishAnchor.remove(c.table.servedMesh);c.table.servedMesh=null;}
    c.phase=(c.y||0)>.5?'walking_to_top_stairs':'leaving';c.mesh.rotation.x=0;
  }
  for(const bot of sousBots){bot.state='idle';bot.targetTable=null;bot.timer=2;bot.held=null;refreshChefHeldVisual(bot);}
  renderOrdersUI();
}
function executeSupply(action,actor,isOwner){
  if(action.op==='toggle'){
    if(!isOwner)return {ok:false,text:'🏨 Open/Close host മാത്രം'};
    supplies.open=!supplies.open;if(!supplies.open)closeHotelCustomers();supplies.save();
    return {ok:true,text:supplies.open?'🟢 Hotel OPEN':'🔴 Hotel CLOSED — എല്ലാവരും പുറത്തേക്ക് പോകുന്നു'};
  }
  if(action.op==='take')return supplies.take(action.itemId)?{ok:true}:{ok:false,text:'📦 Stock തീർന്നു! PALACHARAK KADA-യിൽ നിന്ന് വാങ്ങി refill ചെയ്യൂ'};
  if(action.op==='buy'){
    if((actor.y||0)>1||Math.hypot(actor.x-SHOP.x,actor.z-SHOP.z)>4||actor.riding)return {ok:false,text:'🏪 കടയ്ക്ക് മുന്നിൽ bike നിർത്തി ഇറങ്ങൂ (റോഡിൽ വലത്തേക്ക് 90m)'};
    const error=supplies.buy(action.itemId,state);saveProgress();
    return {ok:!error,text:error||`📦 +${PACK_SIZE} വാങ്ങി — hotel pantry-ൽ refill ചെയ്യൂ`};
  }
  if(action.op==='refill'){
    if(!nearPantry(actor))return {ok:false,text:'📦 Hotel pantry-യുടെ അടുത്തെത്തൂ'};
    const n=supplies.refill();return {ok:true,refilled:n,text:n?`✅ ${n} ingredients refill ചെയ്തു`:'📦 ബാഗ് കാലിയാണ് — കടയിൽ നിന്ന് വാങ്ങൂ'};
  }
  return {ok:false,text:'Invalid supply action'};
}
function requestSupply(action,callback){
  if(mp.role==='guest'){
    if(supplyPending.size){supplyToast('⏳ മുമ്പത്തെ request പൂർത്തിയാകട്ടെ');return;}
    const requestId=`${mp.myId}:${++supplySerial}`;
    const timer=setTimeout(()=>{supplyPending.delete(requestId);supplyToast('കണക്ഷൻ മറുപടി കിട്ടിയില്ല — stock പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ');},8000);
    supplyPending.set(requestId,{callback,timer,op:action.op});
    mp.sendPacket({type:'guest_action',action:{kind:'supply',...action,requestId}});return;
  }
  const result=executeSupply(action,{...player,riding:chefBike.active},true);
  if(result.text)supplyToast(result.text);if(result.ok) { if(action.op==='take') shiftLife.event('pickup'); if(action.op==='buy') shiftLife.event('shop_buy'); if(action.op==='refill' && result.refilled>0) shiftLife.event('shop_refill'); callback?.(); }renderSupplyUI();updateHUD();
}
function handleSupplyRequest(peerId,action){
  const rc=remoteChefs.get(peerId);if(!rc||typeof action.requestId!=='string')return;
  const key=peerId+':'+action.requestId;if(supplySeen.has(key))return;
  supplySeen.add(key);if(supplySeen.size>512)supplySeen.delete(supplySeen.values().next().value);
  const result=executeSupply(action,{x:rc.targetX,z:rc.targetZ,y:rc.targetY,riding:rc.riding},false);
  mp.sendPacket({type:'supply_result',targetId:peerId,requestId:action.requestId,result,supplies:supplies.snapshot(),coins:state.coins});
  renderSupplyUI();updateHUD();
}
mp.onSupplyResult=msg=>{
  if(msg.targetId!==mp.myId)return;
  const pending=supplyPending.get(msg.requestId);if(!pending)return;
  clearTimeout(pending.timer);supplyPending.delete(msg.requestId);
  supplies.apply(msg.supplies);state.coins=msg.coins;
  if(msg.result.text)supplyToast(msg.result.text);if(msg.result.ok) { if(pending.op==='take') shiftLife.event('pickup'); if(pending.op==='buy') shiftLife.event('shop_buy'); if(pending.op==='refill' && msg.result.refilled>0) shiftLife.event('shop_refill'); pending.callback?.(); }renderSupplyUI();updateHUD();
};
function canUseGrocery(){return state.started && !chefBike.active && (player.y||0)<1 && Math.hypot(player.x-SHOP.x,player.z-SHOP.z)<=4;}
function renderSupplyUI(){
  const atShop=canUseGrocery();
  supplyPanel.querySelector('#grocery-open').hidden=!atShop;
  if(!atShop)groceryModal.hidden=true;
  const toggle=supplyPanel.querySelector('#hotel-service');toggle.textContent=supplies.open?'🟢 OPEN · Close':'🔴 CLOSED · Open';toggle.disabled=mp.role==='guest';
  const count=Object.values(supplies.cargo).reduce((a,b)=>a+b,0);
  supplyPanel.querySelector('#supply-location').textContent=`ബാഗ് ${count}/42 · പണം ₹${state.coins} · കട: hotel-ന്റെ വലത്ത് x=90m. 6 എണ്ണം വീതമുള്ള പാക്കുകൾ.`;
  if(groceryModal.hidden)return;
  const list=supplyPanel.querySelector('#supply-items');list.replaceChildren(...Object.entries(INGREDIENTS).map(([id,info])=>{
    const row=document.createElement('div');row.className='supply-row';
    const label=document.createElement('span');label.textContent=`${info.emoji} ${info.name} · Stock ${supplies.stock[id]} · Bag ${supplies.cargo[id]}`;
    const buy=document.createElement('button');buy.textContent=`+6 · ₹${PRICES[id]}`;
    buy.disabled=Math.hypot(player.x-SHOP.x,player.z-SHOP.z)>4||chefBike.active||state.coins<PRICES[id]||count+6>42;
    buy.onclick=()=>requestSupply({op:'buy',itemId:id});row.append(label,buy);return row;
  }));
}
supplyPanel.querySelector('#hotel-service').onclick=()=>requestSupply({op:'toggle'});
supplyPanel.querySelector('#grocery-open').onclick=()=>{if(!canUseGrocery())return;exitPointerLockSafe();groceryModal.hidden=false;renderSupplyUI();};
supplyPanel.querySelector('#grocery-close').onclick=()=>{groceryModal.hidden=true;requestFpvPointerLock();};
supplyPanel.querySelector('#supply-refill').onclick=()=>requestSupply({op:'refill'});
renderSupplyUI();

// Serverless Multiplayer Modal Buttons
document.getElementById('btn-open-mp').onclick = () => {
  exitPointerLockSafe();
  document.getElementById('modal-mp').style.display = 'flex';
};

document.getElementById('btn-mp-host').onclick = () => {
  const cname = document.getElementById('mp-chef-name').value.trim() || 'Host Chef';
  const code = mp.hostOnlineRoom(cname, 0xe63946);
  document.getElementById('mp-room-display').style.display = 'flex';
  document.getElementById('mp-room-code-val').textContent = code;
  sound.playUpgrade();
};

document.getElementById('btn-copy-code').onclick = () => {
  const url = `${window.location.origin}${window.location.pathname}?room=${mp.roomCode}`;
  navigator.clipboard?.writeText(url);
  spawnFloatingText(player.x, 2.2, player.z, `📋 Copied Invite Link (${mp.roomCode})!`, '#4ade80');
};

document.getElementById('btn-mp-join').onclick = () => {
  const cname = document.getElementById('mp-chef-name').value.trim() || 'Guest Chef';
  const code = document.getElementById('mp-join-code').value.trim().toUpperCase();
  if (!code) return;
  mp.joinOnlineRoom(code, cname, 0x38bdf8);
  sound.playBell();
};

document.getElementById('btn-mp-local2p').onclick = (e) => {
  player2.enabled = !player2.enabled;
  player2.mesh.visible = player2.enabled;
  localSecondBike.mesh.visible=player2.enabled;
  if(!player2.enabled){localSecondBike.active=false;localSecondBike.speed=0;}
  mp.toggleLocalKeyboardCoop(player2.enabled);
  e.currentTarget.textContent = player2.enabled
    ? '✅ 2-Player Keyboard Active (Click to Disable)'
    : '➕ Enable 2-Player Keyboard Multiplayer';
  if (player2.enabled) {
    sound.playUpgrade();
    spawnParticles(player2.x, 1.2, player2.z, 0x22c55e, 14, 1.8);
    spawnFloatingText(player2.x, 2.0, player2.z, '🟢 Chef 2 Joined! (Arrows + Enter)', '#4ade80');
  }
};

document.getElementById('btn-mp-tab-host').onclick = () => {
  const cname = document.getElementById('mp-chef-name').value.trim() || 'Tab Host';
  mp.enableSameBrowserTabSync(cname, 0xe63946, true);
  sound.playUpgrade();
};

document.getElementById('btn-mp-tab-guest').onclick = () => {
  const cname = document.getElementById('mp-chef-name').value.trim() || 'Tab Guest';
  mp.enableSameBrowserTabSync(cname, 0x38bdf8, false);
  sound.playBell();
};

document.getElementById('btn-mp-disconnect').onclick = () => {
  mp.disconnectAll();
  for (const rc of remoteChefs.values()) scene.remove(rc.mesh);
  remoteChefs.clear();
  document.getElementById('mp-room-display').style.display = 'none';
};

// Auto-join WebRTC room if URL contains ?room=CODE
const urlRoom = new URLSearchParams(window.location.search).get('room');
if (urlRoom) {
  document.getElementById('mp-join-code').value = urlRoom.toUpperCase();
  setTimeout(() => {
    state.started = true;
    backgroundMusic.setStarted(true);
    document.getElementById('welcome-modal').style.display = 'none';
    mp.joinOnlineRoom(urlRoom.toUpperCase(), 'Friend Chef', 0x38bdf8);
  }, 500);
}

// Start with Chat minimized on Portrait/Mobile screens so 3D Hotel view is 100% clean!
if (window.innerWidth <= 860) {
  document.getElementById('chat-dock')?.classList.add('minimized');
}

const quickCookBtn = document.getElementById('btn-quick-cook');
if (quickCookBtn) {
  quickCookBtn.onclick = () => {
    sound.init();
    triggerSmartPrep();
  };
}

// Mobile Action Pad + Desktop Bonk + First-Person View Buttons
document.getElementById('mob-btn-interact')?.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  sound.init();
  handleNearestInteract(player);
});

document.getElementById('mob-btn-bonk')?.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  sound.init();
  triggerBonkAttack(player);
});

document.getElementById('btn-desktop-bonk')?.addEventListener('click', () => {
  sound.init();
  triggerBonkAttack(player);
});

document.getElementById('mob-btn-smart')?.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  sound.init();
  triggerSmartPrep();
});

document.getElementById('mob-btn-dash')?.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  sound.init();
  if (player.dashCooldown <= 0) {
    player.dashTimer = 0.28;
    player.dashCooldown = 1.0;
    spawnParticles(player.x, 0.3, player.z, 0x38bdf8, 7, 1.3);
  }
});

function setCameraMode(mode, silent = false) {
  if (chefBike.active) mode = mode === 3 ? 3 : 1;
  state.cameraMode = mode;
  const isFPV = mode === 3;
  player.mesh.visible = !isFPV;
  fpvHandsGroup.visible = isFPV;
  fpvPan.visible = !chefBike.active;
  const cross = document.getElementById('fpv-crosshair');
  if (cross) cross.style.display = isFPV ? 'flex' : 'none';
  const fpvBtn = document.getElementById('btn-fpv');
  if (fpvBtn) fpvBtn.classList.toggle('active', isFPV);

  if (isFPV) {
    state.fpvYaw = player.rotY;
    state.fpvPitch = -0.08;
    requestFpvPointerLock();
  } else {
    exitPointerLockSafe();
  }

  if (!silent) {
    const names = [
      'Balanced 3D View',
      'Close Action Follow',
      'Grand Hotel Overview',
      '👀 First-Person Chef POV!'
    ];
    spawnFloatingText(player.x, (player.y || 0) + 2.1, player.z, `🎥 ${names[mode]}`, '#fde68a');
  }
}

document.getElementById('btn-fpv')?.classList.toggle('active', state.cameraMode === 3);

function toggleFirstPersonView() {
  if(state.started) controlCoach.record('camera');
  setCameraMode(state.cameraMode === 3 ? 0 : 3);
}

function cycleCameraMode() {
  if(state.started) controlCoach.record('camera');
  setCameraMode((state.cameraMode + 1) % 4);
}

document.getElementById('btn-fpv')?.addEventListener('click', toggleFirstPersonView);
document.getElementById('btn-camera').onclick = cycleCameraMode;

// Real-Time Chat UI Listeners
document.getElementById('btn-toggle-chat').onclick = () => {
  const dock = document.getElementById('chat-dock');
  if (dock.classList.contains('minimized')) {
    openAndFocusChat();
  } else {
    dock.classList.add('minimized');
  }
};

document.getElementById('btn-minimize-chat').onclick = () => {
  document.getElementById('chat-dock').classList.add('minimized');
};

document.getElementById('chat-form').onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  sendLocalChat(input.value);
  input.value = '';
  input.blur();
};

document.querySelectorAll('.quick-chat-chip').forEach((chip) => {
  chip.onclick = () => {
    sendLocalChat(chip.dataset.msg);
  };
});

document.getElementById('btn-mute').onclick = (e) => {
  const muted = sound.toggleMute();
    backgroundMusic.setMuted(muted);
  if (sound.muted) stopCustomerVoice();
  e.currentTarget.textContent = muted ? '🔇' : '🔊';
};

document.querySelectorAll('.modal-close').forEach((btn) => {
  btn.onclick = () => {
    document.getElementById(btn.dataset.close).style.display = 'none';
    requestFpvPointerLock();
  };
});

document.querySelectorAll('.utab').forEach((tabBtn) => {
  tabBtn.onclick = () => {
    document.querySelectorAll('.utab').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.utab-content').forEach((c) => c.classList.remove('active'));
    tabBtn.classList.add('active');
    document.getElementById(tabBtn.dataset.tab).classList.add('active');
  };
});

window.addEventListener('resize', () => {
  renderer.setPixelRatio(renderPixelRatio(window.innerWidth,window.innerHeight,window.devicePixelRatio,isTouchPrimary()));
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

let roadHornCooldown=0;
function updateRoadHorns(dt){
  roadHornCooldown=Math.max(0,roadHornCooldown-dt);
  if(!state.started||sound.muted||roadHornCooldown>0||(player.y||0)>1||player.z<11||player.z>19.6)return;
  const near=world.vehicles.filter(v=>['auto','bus'].includes(v.kind))
    .map(v=>({v,d:Math.hypot(player.x-v.mesh.position.x,player.z-v.laneZ)}))
    .filter(({v,d})=>d<22 && performance.now()-(v.lastHornAt||-10000)>5500)
    .sort((a,b)=>a.d-b.d)[0];
  if(!near)return;
  const {v,d}=near;
  if(sound.playTrafficHorn(v.kind,d,(v.mesh.position.x-player.x)/18)){v.lastHornAt=performance.now();roadHornCooldown=1.4;}
}

// ============================================================================
// MAIN 60FPS GAME LOOP
// ============================================================================
let lastTime = performance.now();
let uiRefreshAccum = 0;
let netPoseAccum = 0;
let netWorldAccum = 0;

// ============================================================================
// 2-FLOOR MEZZANINE, STAIRCASE & OUTDOOR KERALA CITY WALKING PHYSICS!
// ============================================================================
function resolveActorFloorAndBounds(actor, prevX, prevZ) {
  const has2ndFloor = HOTEL_TIERS[state.hotelLevel - 1]?.floors >= 2;
  if (accelerator.bounds(actor,prevX,prevZ,has2ndFloor)) return;
  const curY = actor.y || 0;

  // 1. If Upstairs on 2nd Floor (or climbing the right-side staircase)
  if (has2ndFloor) {
    const inStairLaneX = actor.x >= 8.05 && actor.x <= 10.35;
    const inStairRangeZ = actor.z >= 0.65 && actor.z <= 6.1 && actor.z <= 7.8;

    if (inStairLaneX && inStairRangeZ && prevZ <= 7.8) {
      actor.x = THREE.MathUtils.clamp(actor.x, -9.9, 10.2);
      const t = THREE.MathUtils.clamp((5.8 - actor.z) / (5.8 - 0.8), 0, 1);
      actor.y = t * FLOOR2_Y;
      return;
    }

    if (curY > FLOOR2_Y * 0.55) {
      actor.x = THREE.MathUtils.clamp(actor.x, -9.9, 10.2);
      actor.z = THREE.MathUtils.clamp(actor.z, 0.75, 7.55); // Balcony glass railing keeps you safe upstairs!
      if (actor.z < 0.9 && actor.x < 8.05) {
        actor.z = 0.9;
      }
      if (actor.x > 8.0 && actor.z > 1.35) {
        if (prevX <= 8.0) actor.x = 8.0;
        else actor.z = 1.35;
      }
      actor.y = FLOOR2_Y;
      return;
    }
  }

  // 2. Ground Floor (Inside Hotel z <= 8.2 AND Outside Kerala City Street z > 8.2!)
  actor.y = 0;

  // Front Wall & Main Entrance Doorway at z = 8.2:
  // Doorway opening is x in [-2.35 .. +2.35]. Left & Right front glass walls block x outside [-2.35 .. +2.35]!
  if (Math.abs(actor.z - 8.2) < 0.45 && Math.abs(actor.x) > 2.35 && Math.abs(actor.x) < 11.35) {
    actor.z = prevZ <= 8.2 ? 7.74 : 8.66;
  }

  if (actor.z <= 8.2) {
    // Inside Hotel (or walking along outer side alleys):
    if (Math.abs(prevX) <= 10.5) {
      // Keep inside hotel left/right/back walls unless exiting via front door
      actor.x = THREE.MathUtils.clamp(actor.x, -10.2, 10.2);
      actor.z = Math.max(-6.5, actor.z);

      // Kitchen-Dining half-wall divider at z = -0.4
      if (Math.abs(actor.z - -0.4) < 0.48 && (actor.x < -3.4 || (actor.x > 5.4 && (!has2ndFloor || actor.x < 8.1)))) {
        actor.z = prevZ < -0.4 ? -0.88 : 0.08;
      }
    } else {
      // Outside flanking the hotel walls
      actor.x = THREE.MathUtils.clamp(actor.x, -220.0, 220.0);
      actor.z = THREE.MathUtils.clamp(actor.z, -8.0, 22.0);
      if (Math.abs(actor.x) < 11.45 && actor.z < 8.5) {
        actor.x = prevX < 0 ? -11.45 : 11.45;
      }
    }
  } else {
    // OUTSIDE IN KOZHIKODE CITY STREET! (Sidewalks, Main Road, Zebra Crossing & Shops up to z = 22.0!)
    actor.x = THREE.MathUtils.clamp(actor.x, -220.0, 220.0);
    actor.z = THREE.MathUtils.clamp(actor.z, 7.6, 22.0); // Far shopfront wall at z = 22.2
  }
}

updateHUD();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);

  lastTime = now;

  // Animate Outside Kerala City Traffic (Auto-Rickshaws, KSRTC Bus & Cars!)
  if (!accelerator.traffic(world.vehicles,dt)) updateCityTraffic(world, dt);

  if (state.started) {
    // 1. Player 1 Movement (Keyboard WASD + Mobile Portrait Virtual Joystick + FPV Camera-Relative!)
    const prevP1X = player.x;
    const prevP1Z = player.z;
    let mx = joystick.active ? joystick.dx : 0;
    let mz = joystick.active ? joystick.dy : 0;

    if (keys['KeyW'] || (!player2.enabled && keys['ArrowUp'])) mz -= 1;
    if (keys['KeyS'] || (!player2.enabled && keys['ArrowDown'])) mz += 1;
    if (keys['KeyA'] || (!player2.enabled && keys['ArrowLeft'])) mx -= 1;
    if (keys['KeyD'] || (!player2.enabled && keys['ArrowRight'])) mx += 1;

    if (player.dashCooldown > 0) player.dashCooldown -= dt;
    if (player.dashTimer > 0) player.dashTimer -= dt;

    // Apply Knockback Physics when slapped by a friend's frying pan!
    if (Math.abs(player.knockVx) > 0.05 || Math.abs(player.knockVz) > 0.05) {
      player.x += player.knockVx * dt;
      player.z += player.knockVz * dt;
      player.knockVx *= Math.pow(0.04, dt);
      player.knockVz *= Math.pow(0.04, dt);
    }

    const baseSpeed = 5.4 + (state.toolLevels.chefSpeed - 1) * 0.65;
    const dizzyMult = player.dizzyTimer > 0 ? 0.68 : 1.0;
    const curSpeed = (player.dashTimer > 0 ? baseSpeed * 1.95 : baseSpeed) * dizzyMult;

    let stepBob = 0;
    if (chefBike.active) {
      chefBike.update(dt, -mz, mx, player, world.vehicles);
    } else if (Math.hypot(mx, mz) > 0.06) {
      player.targetPos = null;
      const len = Math.min(1, Math.hypot(mx, mz));
      const nmx = mx / (Math.hypot(mx, mz) || 1);
      const nmz = mz / (Math.hypot(mx, mz) || 1);

      if (state.cameraMode === 3) {
        // First-Person View: forward (-mz) moves along fpvYaw, right (+mx) strafes!
        const forwardX = Math.sin(state.fpvYaw);
        const forwardZ = Math.cos(state.fpvYaw);
        const rightX = -Math.cos(state.fpvYaw);
        const rightZ = Math.sin(state.fpvYaw);
        const worldVx = forwardX * -nmz + rightX * nmx;
        const worldVz = forwardZ * -nmz + rightZ * nmx;
        player.x += worldVx * curSpeed * len * dt;
        player.z += worldVz * curSpeed * len * dt;
        player.rotY = state.fpvYaw;
      } else {
        player.x += nmx * curSpeed * len * dt;
        player.z += nmz * curSpeed * len * dt;
        player.rotY = Math.atan2(nmx, nmz);
      }
      stepBob = Math.abs(Math.sin(now * 0.015)) * 0.07;
      resolveActorFloorAndBounds(player, prevP1X, prevP1Z);
    } else if (player.targetPos) {
      const targetY = typeof player.targetPos.y === 'number' ? player.targetPos.y : player.y || 0;
      const arrived = moveActorTowards3D(player, player.targetPos.x, targetY, player.targetPos.z, curSpeed, dt);
      if (arrived) {
        const tp = player.targetPos;
        if (tp.nextStep) {
          player.targetPos = tp.nextStep;
        } else {
          player.targetPos = null;
          if (tp.station) interactWithStation(tp.station, player);
          else if (tp.table) interactWithTable(tp.table, player);
        }
      }
    } else {
      resolveActorFloorAndBounds(player, prevP1X, prevP1Z);
    }

    supplyPanel.hidden = !state.started;
    supplyPanel.querySelector('#grocery-open').hidden=!canUseGrocery();
    if(!canUseGrocery())groceryModal.hidden=true;
    bikeViewButton.hidden = !chefBike.active;
    bikeViewButton.textContent = state.cameraMode === 3 ? "🎥 Bike Follow" : "👀 Bike POV";
    bikeButton.textContent = chefBike.active ? `🛑 ${Math.round(Math.abs(chefBike.speed) * 3.6)} km/h · ഇറങ്ങുക` : '🏍️ Bike [B]';
    bikeButton.hidden = !chefBike.active && (player.z < 8 || Math.hypot(player.x - chefBike.mesh.position.x, player.z - chefBike.mesh.position.z) > 5);
    if (chefBike.active) {
      player.mesh.visible = state.cameraMode !== 3;
      fpvHandsGroup.visible = state.cameraMode === 3;
      fpvPan.visible = false; fpvCarryAnchor.visible = false;
      if (state.cameraMode === 3) { state.fpvYaw = chefBike.heading; state.fpvPitch = -.2; }
    } else { fpvPan.visible = true; fpvCarryAnchor.visible = true; }
    player.mesh.position.set(player.x, (player.y || 0) + stepBob, player.z);
    player.mesh.rotation.y = player.rotY;

    // Animate 3D Frying Pan Swing & Dizzy Stars on Player 1 + FPV Pan!
    const p1Pan = player.mesh.userData.panGroup;
    const p1Dizzy = player.mesh.userData.dizzyGroup;
    if (player.swingTimer > 0) {
      player.swingTimer = Math.max(0, player.swingTimer - dt);
      const prog = 1 - player.swingTimer / 0.36;
      if (p1Pan) {
        p1Pan.visible = true;
        p1Pan.rotation.y = Math.sin(prog * Math.PI) * -1.8;
        p1Pan.rotation.x = Math.sin(prog * Math.PI) * 0.65;
      }
      fpvPan.rotation.z = Math.sin(prog * Math.PI) * 1.35;
      fpvPan.position.z = -0.55 - Math.sin(prog * Math.PI) * 0.25;
    } else {
      if (p1Pan) p1Pan.visible = false;
      fpvPan.rotation.z = 0;
      fpvPan.position.z = -0.55;
    }
    if (player.dizzyTimer > 0) {
      player.dizzyTimer = Math.max(0, player.dizzyTimer - dt);
      if (p1Dizzy) {
        p1Dizzy.visible = true;
        p1Dizzy.rotation.y += dt * 6.5;
      }
    } else if (p1Dizzy) {
      p1Dizzy.visible = false;
    }

    // 1b. Local Chef 2 Movement & Bonk Physics (Couch Multiplayer on Arrow Keys!)
    if (player2.enabled) {
      const prevP2X = player2.x;
      const prevP2Z = player2.z;
      if (Math.abs(player2.knockVx) > 0.05 || Math.abs(player2.knockVz) > 0.05) {
        player2.x += player2.knockVx * dt;
        player2.z += player2.knockVz * dt;
        player2.knockVx *= Math.pow(0.04, dt);
        player2.knockVz *= Math.pow(0.04, dt);
      }
      let m2x = 0;
      let m2z = 0;
      if (keys['ArrowUp']) m2z -= 1;
      if (keys['ArrowDown']) m2z += 1;
      if (keys['ArrowLeft']) m2x -= 1;
      if (keys['ArrowRight']) m2x += 1;
      let p2Bob = 0;
      if(localSecondBike.active){localSecondBike.update(dt,-m2z,m2x,player2,world.vehicles);}
      else if (m2x !== 0 || m2z !== 0) {
        const l2 = Math.hypot(m2x, m2z);
        player2.x += (m2x / l2) * baseSpeed * dt;
        player2.z += (m2z / l2) * baseSpeed * dt;
        player2.rotY = Math.atan2(m2x, m2z);
        p2Bob = Math.abs(Math.sin(now * 0.015 + 1.2)) * 0.07;
      }
      if(!localSecondBike.active)resolveActorFloorAndBounds(player2, prevP2X, prevP2Z);
      player2.mesh.position.set(player2.x, (player2.y || 0) + p2Bob, player2.z);
      player2.mesh.rotation.y = player2.rotY;

      const p2Pan = player2.mesh.userData.panGroup;
      const p2Dizzy = player2.mesh.userData.dizzyGroup;
      if (player2.swingTimer > 0) {
        player2.swingTimer = Math.max(0, player2.swingTimer - dt);
        if (p2Pan) {
          p2Pan.visible = true;
          p2Pan.rotation.y = Math.sin((1 - player2.swingTimer / 0.36) * Math.PI) * -1.8;
        }
      } else if (p2Pan) {
        p2Pan.visible = false;
      }
      if (player2.dizzyTimer > 0) {
        player2.dizzyTimer = Math.max(0, player2.dizzyTimer - dt);
        if (p2Dizzy) {
          p2Dizzy.visible = true;
          p2Dizzy.rotation.y += dt * 6.5;
        }
      } else if (p2Dizzy) {
        p2Dizzy.visible = false;
      }
    }

    // 1c. Smoothly Interpolate Remote P2P Chefs, Dizzy Stars & Broadcast Our Pose
    for (const rc of remoteChefs.values()) {
      rc.mesh.position.x += (rc.targetX - rc.mesh.position.x) * 0.25;
      rc.mesh.position.y += ((rc.targetY || 0) - rc.mesh.position.y) * 0.25;
      rc.mesh.position.z += (rc.targetZ - rc.mesh.position.z) * 0.25;
      rc.mesh.rotation.y = rc.targetRotY;
      const rcDizzy = rc.mesh.userData?.dizzyGroup;
      if (rc.dizzyTimer > 0) {
        rc.dizzyTimer = Math.max(0, rc.dizzyTimer - dt);
        if (rcDizzy) {
          rcDizzy.visible = true;
          rcDizzy.rotation.y += dt * 6.5;
        }
      } else if (rcDizzy) {
        rcDizzy.visible = false;
      }
    }

    if (mp.role !== 'offline') {
      netPoseAccum += dt;
      if (netPoseAccum >= 0.065) {
        netPoseAccum = 0;
        mp.sendPacket({
          type: 'chef_pose',
          bike:{x:+chefBike.mesh.position.x.toFixed(2),z:+chefBike.mesh.position.z.toFixed(2),heading:chefBike.heading,steer:chefBike.mesh.userData.handlebar?.rotation.y||0},
          riding: chefBike.active,
          name: mp.myName,
          color: mp.myColor,
          x: +player.x.toFixed(2),
          y: +(player.y || 0).toFixed(2),
          z: +player.z.toFixed(2),
          rotY: +player.rotY.toFixed(2),
          held: player.held
        });
      }
      if (mp.role === 'host') {
        netWorldAccum += dt;
        if (netWorldAccum >= 0.28) {
          netWorldAccum = 0;
          mp.sendPacket({
            type: 'world_sync',
            snapshot: buildWorldSnapshot()
          });
        }
      }
    }

    if (clickMarker.material.opacity > 0) {
      clickMarker.material.opacity = Math.max(0, clickMarker.material.opacity - dt * 1.5);
    }

    // 2. Highlight Nearest Station or Table + Update Bottom Prompt
    const nearest = findNearestInteractable();
    world.stations.forEach((st) => {
      st.highlightRing.material.opacity = nearest?.ref === st ? 0.85 : 0.0;
    });
    world.tables.forEach((tbl) => {
      tbl.highlightRing.material.opacity = nearest?.ref === tbl ? 0.85 : 0.0;
    });

    const promptTitle = document.getElementById('prompt-title');
    if (chefBike.active) {
      promptTitle.textContent = '🏍️ W/S മുന്നോട്ട് / ബ്രേക്ക് · A/D തിരിക്കുക · നിർത്തിയ ശേഷം B ഇറങ്ങുക';
    } else if (nearest?.kind === 'station') {
      const st = nearest.ref;
      promptTitle.textContent = `${st.icon} ${st.title} — Left-Click or Press [E / Space]`;
    } else if (nearest?.kind === 'table') {
      const tbl = nearest.ref;
      const flLbl = tbl.floor === 2 ? '⬆️ 2nd Floor ' : '';
      promptTitle.textContent = tbl.customer
        ? `🍽️ ${flLbl}Table #${tbl.id + 1}: Wants ${tbl.customer.recipe.emoji} ${tbl.customer.recipe.name} — Left-Click / [E]`
        : `🪑 ${flLbl}Table #${tbl.id + 1} (Ready for Guests)`;
    } else if ((player.y || 0) > 1.8) {
      promptTitle.textContent = '⬆️ 2nd Floor VIP Balcony • Walk right to Stairs to return to Kitchen!';
    } else if (player.z > 8.3) {
      promptTitle.textContent = '🌴 കോഴിക്കോട് സിറ്റി റോഡ് (Kozhikode Street) • സൂക്ഷിച്ചു റോഡ് മുറിച്ചുകടക്കുക! വാതിലിലൂടെ അകത്തേക്ക് കയറാം';
    } else {
      promptTitle.textContent = 'WASD Move • Mouse Look • Left-Click Cook/Serve • Right-Click/[F] 🍳 തല്ല് • [Q] Smart Prep';
    }

    // Friendly Vehicle Bump when Chef walks onto the busy Kozhikode Main Road (no damage — just a funny auto/KSRTC horn bump!)
    if (!chefBike.active && player.z > 11.4 && player.z < 19.2 && (player.y || 0) < 0.5 && player.dizzyTimer <= 0) {
      for (const v of world.vehicles) {
        const halfLen = v.kind === 'bus' ? 2.4 : 1.5;
        if (Math.abs(player.x - v.mesh.position.x) < halfLen && Math.abs(player.z - v.laneZ) < 1.15) {
          player.knockVx = v.dir * 6.5;
          player.knockVz = player.z < 15.3 ? -5.5 : 5.5;
          player.dizzyTimer = 1.4;
          sound.playBonk();
          spawnParticles(player.x, 1.2, player.z, 0xfacc15, 12, 2.0);
          spawnFloatingText(
            player.x,
            2.1,
            player.z,
            v.kind === 'bus' ? '🚌 പയ്യെ പോ ഷെഫേ! KSRTC വരുന്നു!!' : '🛺 പീം പീം!! ഓട്ടോ വരുന്നേ മാറി നിൽക്ക്!',
            '#fde047'
          );
          break;
        }
      }
    }

    // 3. Update Cooking Appliances
    for (const st of world.stations) {
      if (st.processTimer > 0) {
        st.processTimer -= dt;
        if (st.activeGlow && st.activeGlow.material && 'opacity' in st.activeGlow.material) {
          st.activeGlow.material.opacity = 0.45 + Math.sin(now * 0.02) * 0.25;
        }
        if (Math.random() < 0.16) {
          spawnParticles(st.x, 1.18, st.z, st.type === 'chop' ? 0xe2e8f0 : 0xffbe0b, 1, 0.9);
        }
        if (st.processTimer <= 0) {
          st.processTimer = 0;
          st.heldItem = st.processOutput;
          st.processOutput = null;
          if(st.preparedBy===mp.myId) shiftLife.event('processed');
          refreshStationHeldVisual(st);
          sound.playDing();
          spawnParticles(st.x, 1.3, st.z, 0x4ade80, 10, 1.5);
          spawnFloatingText(st.x, 1.65, st.z, '✨ Ready!', '#4ade80');
        }
      } else if (st.activeGlow && st.activeGlow.material && st.type === 'grill') {
        st.activeGlow.material.opacity = 0.05;
      }
    }

    // 4. Customer Spawning & Lifecycle (Host or Offline runs authoritative customer spawning)
    if (mp.role !== 'guest') {
      spawnCooldown -= dt;
      const maxDesiredGuests = HOTEL_TIERS[state.hotelLevel - 1].tables;
      if (supplies.open && spawnCooldown <= 0 && customers.length < maxDesiredGuests) {
        spawnCustomer();
        spawnCooldown = Math.max(2.4, 6.8 - state.hotelLevel * 0.45);
      }

      for (let i = customers.length - 1; i >= 0; i--) {
        const c = customers[i];
        const tblY = c.table.y || 0;
        if (typeof c.y !== 'number') c.y = 0;

        if (c.phase === 'entering_door') {
          if (moveActorTowards3D(c, 0, 0, 7.2, 3.4, dt)) {
            c.phase = c.table.floor === 2 ? 'walking_to_stairs' : 'walking_in';
          }
        } else if (c.phase === 'walking_to_stairs') {
          if (moveActorTowards3D(c, 9.35, 0, 5.8, 3.4, dt)) {
            c.phase = 'climbing_stairs';
          }
        } else if (c.phase === 'climbing_stairs') {
          if (moveActorTowards3D(c, 9.35, FLOOR2_Y, 1.15, 3.3, dt)) {
            c.phase = 'walking_in';
          }
        } else if (c.phase === 'walking_in') {
          const seatX = c.table.x;
          const seatZ = c.table.z + 1.1;
          if (moveActorTowards3D(c, seatX, tblY, seatZ, 3.3, dt)) {
            c.y = tblY;
            c.mesh.position.set(seatX, tblY + 0.08, seatZ);
            c.mesh.rotation.y = Math.PI; // Face table
            c.phase = 'waiting';
            renderOrdersUI();
          }
        } else if (c.phase === 'waiting') {
          c.patience -= dt;
          c.mesh.position.y = tblY + 0.08 + Math.sin(now * 0.004 + i) * 0.03;
          if (c.patience <= 0) {
            c.phase = c.table.floor === 2 ? 'walking_to_top_stairs' : 'leaving';
            c.table.customer = null;
            state.combo = 1.0;
            sound.playFail();
            spawnFloatingText(c.table.x, tblY + 1.8, c.table.z, '💢 Guest Left!', '#ef4444');
            updateHUD();
            renderOrdersUI();
          }
        } else if (c.phase === 'eating') {
          c.eatTimer -= dt;
          c.mesh.rotation.x = Math.sin(now * 0.018) * 0.08;
          if (c.eatTimer <= 0) {
            c.mesh.rotation.x = 0;
            if (c.table.servedMesh) {
              c.table.dishAnchor.remove(c.table.servedMesh);
              c.table.servedMesh = null;
            }
            c.table.customer = null;
            c.phase = c.table.floor === 2 ? 'walking_to_top_stairs' : 'leaving';
          }
        } else if (c.phase === 'walking_to_top_stairs') {
          if (moveActorTowards3D(c, 9.35, FLOOR2_Y, 1.15, 3.6, dt)) {
            c.phase = 'descending_stairs';
          }
        } else if (c.phase === 'descending_stairs') {
          if (moveActorTowards3D(c, 9.35, 0, 5.8, 3.6, dt)) {
            c.phase = 'leaving';
          }
        } else if (c.phase === 'leaving') {
          if (moveActorTowards3D(c, 0, 0, 7.6, 3.8, dt)) {
            c.phase = 'leaving_street';
          }
        } else if (c.phase === 'leaving_street') {
          if (moveActorTowards3D(c, c.id.charCodeAt(0) % 2 === 0 ? -16 : 16, 0, 10.2, 3.8, dt)) {
            scene.remove(c.mesh);
            customers.splice(i, 1);
          }
        }
      }

      // 5. Combo Decay & Sous-Chef Bots
      if (state.comboTimer > 0) {
        state.comboTimer -= dt;
        if (state.comboTimer <= 0) {
          state.combo = 1.0;
          updateHUD();
        }
      }
      humanStaff.update(dt,true);
      updateSousBots(dt);
    }

    // Animate Dizzy Stars & Funny Bonk Bounce on Customers & Sous-Chef Bots
    for (const c of customers) {
      const cDizzy = c.mesh.userData?.dizzyGroup;
      if (c.dizzyTimer > 0) {
        c.dizzyTimer = Math.max(0, c.dizzyTimer - dt);
        if (cDizzy) {
          cDizzy.visible = true;
          cDizzy.rotation.y += dt * 7.0;
        }
      } else if (cDizzy) {
        cDizzy.visible = false;
      }
      if (c.bonkBounce > 0) {
        c.bonkBounce = Math.max(0, c.bonkBounce - dt * 1.4);
        c.mesh.scale.set(1 + Math.sin(c.bonkBounce * 18) * 0.2, 1 - Math.sin(c.bonkBounce * 18) * 0.22, 1);
      } else {
        c.mesh.scale.set(1, 1, 1);
      }
    }
    for (const bot of sousBots) {
      const bDizzy = bot.mesh.userData?.dizzyGroup;
      if (bot.dizzyTimer > 0) {
        bot.dizzyTimer = Math.max(0, bot.dizzyTimer - dt);
        if (bDizzy) {
          bDizzy.visible = true;
          bDizzy.rotation.y += dt * 7.0;
        }
      } else if (bDizzy) {
        bDizzy.visible = false;
      }
    }

    // Periodic Order Ticket Patience Bar Refresh
    uiRefreshAccum += dt;
    if (uiRefreshAccum > 0.35) {
      uiRefreshAccum = 0;
      renderOrdersUI();
    }
  }

  player.riding=chefBike.active;
  controlCoach.update(player,state.started,isTouchPrimary());
  const payrollMinuteBefore=shiftLife.data.minute;
  shiftLife.update(dt, player, state, customers, mp.role, STATION_PROCESSES);
  if(state.started && mp.role!=='guest'){
    const payroll=humanStaff.payroll(payrollMinuteBefore,shiftLife.data.minute);
    if(payroll){saveProgress();shiftLife.save();updateHUD();supplyToast(`💵 Staff salary: ₹${payroll.paid} paid${payroll.debt>0?` · കുടിശ്ശിക ₹${payroll.debt} — staff paused`:''}`);}
  }
  updateRoadHorns(dt);
  sound.updateBikeEngine(state.started && chefBike.active,chefBike.speed);
  if (Math.floor(now / 1000) !== supplyUiSecond) { supplyUiSecond=Math.floor(now / 1000); renderSupplyUI(); qualitySurfaces.decorate(); }

  // 6. Update 3D Particles
  const particlesAccelerated=accelerator.particles(particles,dt);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    if(!particlesAccelerated){
    p.life -= dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    }
    p.mesh.material.opacity = Math.max(0, p.life);
    if (p.life <= 0) {
      scene.remove(p.mesh);
      particles.splice(i, 1);
    }
  }

  // 7. Smooth Dynamic 3D Camera (Auto-Portraits cleanly on vertical screens + True First-Person Chef POV!)
  const isPortrait = window.innerHeight > window.innerWidth;
  const portraitZoomOut = isPortrait ? 4.2 : 0.0;

  const py = player.y || 0;
  if (state.cameraMode === 3) {
    // FIRST-PERSON CHEF VIEW (Eye-level inside റഹ്മത്ത് ഹോട്ടൽ — seamlessly climbs 2nd floor!)
    const bob =
      Math.hypot(joystick.dx, joystick.dy) > 0.1 || keys['KeyW'] || keys['KeyS'] || keys['KeyA'] || keys['KeyD']
        ? Math.sin(now * 0.016) * 0.045
        : 0;
    const eyeY = chefBike.active ? 1.62 : py + 1.48 + bob;
    camera.position.set(player.x, eyeY, player.z);
    const lookDist = 6.0;
    const lx = player.x + Math.sin(state.fpvYaw) * Math.cos(state.fpvPitch) * lookDist;
    const ly = eyeY + Math.sin(state.fpvPitch) * lookDist;
    const lz = player.z + Math.cos(state.fpvYaw) * Math.cos(state.fpvPitch) * lookDist;
    camera.lookAt(lx, ly, lz);
    if (camera.fov !== 68) {
      camera.fov = 68;
      camera.updateProjectionMatrix();
    }
  } else {
    const targetFov = isPortrait ? 54 : 44;
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    let camTargetX = player.x * (isPortrait ? 0.62 : 0.38);
    let camTargetY = 14.8 + py * 0.75 + portraitZoomOut;
    let camTargetZ = 13.8 + portraitZoomOut * 0.85 + player.z * (isPortrait ? 0.52 : 0.32);
    let lookX = player.x * (isPortrait ? 0.55 : 0.25);
    let lookY = 0.4 + py * 0.85;
    let lookZ = player.z * (isPortrait ? 0.5 : 0.25) + 0.3;

    if (player.z > 8.2) {
      camTargetX = player.x; camTargetZ = player.z + 9; lookX = player.x; lookZ = player.z;
    }
    if (state.cameraMode === 1) {
      // Close Action Follow Chef
      camTargetX = player.x;
      camTargetY = 9.0 + py + portraitZoomOut * 0.45;
      camTargetZ = player.z + 8.6 + portraitZoomOut * 0.45;
      lookX = player.x;
      lookY = py + 0.6;
      lookZ = player.z - 0.5;
    } else if (state.cameraMode === 2) {
      // Grand Hotel & City Overview
      camTargetX = 0;
      camTargetY = 22.5 + portraitZoomOut * 1.2;
      camTargetZ = 21.5 + portraitZoomOut * 1.1;
      lookX = 0;
      lookY = 1.2;
      lookZ = 2.0;
    }

    camera.position.x += (camTargetX - camera.position.x) * 0.1;
    camera.position.y += (camTargetY - camera.position.y) * 0.1;
    camera.position.z += (camTargetZ - camera.position.z) * 0.1;
    camera.lookAt(lookX, lookY, lookZ);
  }

  shopWaypoint.update(camera, player, state.started);
  lightingPolish.update(dt,shiftLife.data.minute,camera,player,[player,...(player2.enabled?[player2]:[]),...customers,...sousBots,...humanStaff.actors,...remoteChefs.values()],[chefBike,...(player2.enabled?[localSecondBike]:[])]);
  animateHumanChef(player.mesh,dt);
  if(player2.enabled)animateHumanChef(player2.mesh,dt);
  for(const a of humanStaff.actors)animateHumanChef(a.mesh,dt);
  staffPassMarker.visible=state.started && humanStaff.ready.length>0;
  for(const rc of remoteChefs.values())animateHumanChef(rc.mesh,dt);
  renderer.render(scene, camera);
  updateWorldLabels();
}

// Compact touch HUD: secondary features remain one tap away.
const mobileMore=document.createElement('button');mobileMore.id='mobile-more';mobileMore.textContent='☰';mobileMore.type='button';mobileMore.setAttribute('aria-label','More game controls');mobileMore.setAttribute('aria-expanded','false');
document.getElementById('top-hud').appendChild(mobileMore);
const shiftShortcut=document.createElement('button');shiftShortcut.className='hud-btn';shiftShortcut.textContent='🌤️ Shift';shiftShortcut.onclick=()=>document.getElementById('shift-toggle').click();document.querySelector('.hud-right').appendChild(shiftShortcut);
mobileMore.onclick=()=>{const open=document.body.classList.toggle('mobile-more-open');mobileMore.setAttribute('aria-expanded',String(open));};
document.querySelector('.hud-right').addEventListener('click',()=>{document.body.classList.remove('mobile-more-open');mobileMore.setAttribute('aria-expanded','false');});
document.addEventListener('visibilitychange',()=>{if(document.hidden)sound.updateBikeEngine(false);});
window.addEventListener('pagehide',()=>sound.updateBikeEngine(false));

// Start render loop immediately so 3D hotel shines behind welcome card!
requestAnimationFrame(animate);

// Opt-in local diagnostics; never exposed in ordinary player sessions.
if (new URLSearchParams(location.search).has('profile')) {
  window.__hotelDebug = { renderer, scene, world, state, player, camera, accelerator, batchStats, realismStats, backgroundMusic, humanStaff, renderUpgradesModal, buildWorldSnapshot };
}
