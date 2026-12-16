# Rahmath Hotel: incremental Rust/WASM + human chef update

This is an independent copy of the existing JavaScript/Three.js r170 game. The original `/home/user/src` and deployed website were not modified. No engine/framework upgrade or extra npm dependencies.

## Scope and limitations

Four real simulation kernels now run in Rust/WASM: floor/entrance/divider/stair bounds; actor target steering; packed fleet traffic motion/wrap; packed particle integration. Rendering, input, economy, recipes and multiplayer remain JavaScript. This is NOT a claim that 50% of the game was converted, nor a guaranteed FPS improvement. Rust cannot eliminate GPU/draw-call bottlenecks. New procedural models are human-proportioned, not scanned/photorealistic characters.

Existing JS kernels remain as graceful fallbacks if WebAssembly loading fails. Rust uses f64 and no third-party crates. The compiled module is included at `public/wasm/hotel_simulation.wasm` (about 3.5 KB).

## Visual work

- Human chef: black separated trousers and shoes, tailored off-white shirt/coat, white pleated toque, ears/nose/collar/pocket/buttons, small facial features, walking arm/leg swing and carry pose. Existing carry, hand, bonk and dizzy anchors preserved; robot sous-chef model retained.
- Beveled brushed-metal countertops, cabinet doors/handles, chair backrests/feet, layered facade pilasters, entrance awning.
- Existing render pixel ratio, AA, shadow atlas/update rate, texture resolution, day/night lighting and gameplay settings unchanged. No mesh decimation. Additional detail INCREASES triangles; this remains a mobile performance trade-off needing device testing.

## Optimizations and safety

- Static city batching preserves vertices, normals, UVs, materials, shadows and spatial culling buckets; all traffic roots excluded. 819 static city pieces -> 165 batches (654 fewer potential draws).
- Shared detailed-floor materials + floor batching; station/table static pieces batch without deleting interaction/upgrade/food anchors. Hidden/unlocked floors/tables remain under their original visibility groups.
- Labels still track every frame; HTML only rebuilt when content changes. Progress text rounded to whole percent, screen projection uses a reusable vector.
- New geometry uses modest bevel segments. No dynamic resolution or shadow downgrades.

## Measurements: NOT Android FPS

Chromium headless + SwiftShader, emulated 480x800 touch viewport, DPR 1; diagnostic overview, 36 frames per version. Non-deterministic customers/traffic introduce variation. Baseline and modified scenes are not identical because visual detail was requested. These are exploratory samples, not controlled device benchmarks:

| Metric | Original copy | Updated copy |
|---|---:|---:|
| Visible render calls, sample range | 352–427 | 253–299 |
| Submitted triangles, sample range | 15,460–18,394 | 28,884–32,392 |
| Scene mesh objects | 1,473 | 905 |
| Median frame interval | 664.2 ms | 692.8 ms |
| p95 interval | 1,349.5 ms | 1,392.5 ms |

The software-renderer frame time did NOT improve. Do not interpret these figures as Android FPS or as proof of a speedup. Lower draw submissions may help CPU/driver-bound phones; extra triangles may cost on other devices. No target Android hardware was available. Quality-preserving FPS target remains unverified on the user's phone.

## Verification

- `npm run build`: PASS, preexisting >500KB bundle warning remains.
- Eight existing test scripts: lighting-polish, shift-life, js-polish, city-stage1, supplies, hotel-close, multiplayer-step1, shop-waypoint: PASS.
- `cargo test --manifest-path rust-simulation/Cargo.toml`: PASS.
- `npm run test:rust`: 12,000 original-JS/Rust floor/stair cases; 1,000 steering cases; traffic/particle checks; lossless batch triangle check; chef anchors: PASS.
- Production-browser journey: actual keyboard move + camera cycle in touch-emulated viewport; new rig visible; Rust active; repeat with WASM request blocked verifies JS fallback. Zero page errors in these checks. Phone joystick feel, thermal FPS, two-peer multiplayer with new build, every tier and every upgrade not exhaustively tested.
- Screenshot: `mobile-gameplay.png`. Profiles: baseline.json / after.json. Browser log: browser-journey.json.

## Run / build

`npm ci` then `npm run dev` (or `npm run build` + `npm run preview`). Precompiled WASM needs no Rust installation for normal deployment.
To rebuild Rust: install Rust with the wasm32-unknown-unknown target, then `npm run build:wasm` before `npm run build`. Configure a static host/Vercel to serve `dist`; WASM is copied automatically. Optional `?profile` exposes local diagnostic state for tests only.

## Per-file changes

- src/main.js: native-kernel bridge hooks, batching/realism startup, cached label HTML, reusable projection vector, human gait update, opt-in diagnostic hook.
- src/models.js: human chef delegates to new factory, existing robot/customer/food code kept.
- src/visualQuality.js: reuse detailed-floor materials and batch rebuilt tiles.
- src/rustSimulation.js: optional WASM loader and packed memory bridge.
- src/staticBatching.js: conservative material/shadow/spatial batcher.
- src/humanChef.js: human uniform/model/rig.
- src/hotelRealism.js: architecture and furniture finishing.
- rust-simulation/: dependency-free Rust source/build instructions.
- public/wasm/: actual production module, not a placeholder.
- tests/rust-simulation.mjs + tests/fixtures/: parity and batching regressions.
- updates/rust-human-chef.patch: original/new source diff.

## Device release checklist

1. Record Android model/browser, first-person kitchen and outdoor/bike route on old/new builds, three passes each after warm-up. Compare median and p95 frame intervals, not only capped FPS.
2. Check crowd/bonk/food service, carrying arms, robot unlock, upstairs stairs, all hotel tiers and multiplayer peer views.
3. Keep existing 1024 mobile shadow atlas, textures and pixel ratio. If results regress, use the original copy until profiling identifies CPU vs GPU cost. Do not advertise 60 FPS without actual device measurements.
