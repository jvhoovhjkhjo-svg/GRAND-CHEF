# JavaScript edition — controls, shop access, traffic audio and visual polish

This update is for the original Vite + Three.js game, not the Rust edition. No new dependencies.

## File-by-file exact changes

Full source changes are in `js-controls-horns-polish.patch` and the updated deployment ZIP.

- `src/audio.js`: synthesized WebAudio bus dual-tone horn and auto double-beep, proximity gain, stereo pan, mute handling and node cleanup. No bike/engine audio added.
- `src/main.js`: shop button/open handler gated to started gameplay, on foot, ground floor, within 4m of PALACHARAK KADA. Leaving closes shop UI. Pantry stock and refill remain at pantry stations. Road-only bus/auto horn selection with global/per-vehicle cooldowns. Personal successful pickup/process events drive the cooking tutorial; process ownership/output are included in multiplayer station snapshots. Smart Prep return route goes through the doorway rather than diagonally through front glass. Controls coach input hooks, pixel-budget-aware renderer settings and reduced shadow-update frequency.
- `src/shiftLife.js`: removes held-item-based false pickup advancement, targets the active cooking station, resets movement baseline on replay, uses doorway waypoints for shop travel/return and requires on-foot shop arrival.
- `src/controlCoach.js` (new): separate five-step controls coach (move, look, interact, pan swing, camera) with localStorage progress, Skip and Replay. It teaches actual controls; cooking progress remains its own eight-step guide.
- `src/visualQuality.js` (new): bounded supersampling (3.2M-pixel budget), generated tile/asphalt maps, anisotropic filtering, light bump detail and a baked RoomEnvironment reflection map for metal/material readability. No remote textures required.
- `src/style.css`: controls coach placement and hidden shop button rules; narrow fine-pointer desktop windows no longer show the mobile gamepad.
- `tests/js-polish.mjs`: controls progression/replay, render-resolution limits, shop access gates and traffic horn selection/cooldown/mute checks.

## Tutorial changes and scope

A held plate no longer counts as a new ingredient pickup. Another chef's station completion no longer advances your processing step. When cooking, the guide points to your active appliance instead of defaulting back to a cutting board. Replay resets its movement reference. Finished-dish and serving steps retain the existing mechanics. The controls coach is independent and can be skipped without blocking the game.

This addresses identified progression/access bugs, not a guarantee that every multiplayer/tutorial edge case is solved. Ground arrows are guidance, not navmesh pathfinding.

## Graphics scope

Sharper sampling, surface detail and environment reflections improve the existing procedural art. Increasing pixel density does not create photorealistic characters. Existing models and architecture remain; no realistic scanned assets or new skeletal animations were introduced. Actual phone FPS is not claimed. Shadows refresh four times per simulation second to limit rendering cost; no mobile hardware benchmark was run.

## Completed verification

- `npm run build`: passed (existing chunk-size advisory remains).
- All existing inventory, hotel-close, city, multiplayer, tutorial and shop-waypoint unit tests passed.
- `node tests/js-polish.mjs`: passed.
- Real browser smoke test (headless Chromium/software WebGL): original JavaScript game loaded and started; shop button hidden at hotel; controls coach visible; fine-pointer desktop gamepad hidden; environment/material setup produced no page exceptions. Screenshot `updates/js-polish-desktop.png` was inspected.
- Horn selection and gating were tested in code; subjective horn sound was not auditioned on physical speakers. Physical Android/iPhone performance and two-device tutorial ownership still need manual verification.

## Manual test checklist

1. Start/replay Controls: move, look, interact, swing pan, change camera in order. Confirm all five steps, Skip and saved completion.
2. Replay cooking tutorial: pick a fresh pantry ingredient, process it, assemble/pick up a dish and serve. Holding an old plate must not advance the pickup step. A friend's cooking completion must not advance your step.
3. Follow shop travel guide through the front door. While riding near the store, shop button must stay hidden. Stop/dismount within 4m: it appears. Walk away: it disappears and shop dialog closes.
4. Buy, return and refill via a pantry popup. Stock counts/refill must remain accessible in hotel without a global shop button.
5. Walk/ride onto the road near a bus/auto: hear the appropriate horn, with gaps rather than frame-by-frame noise. Go indoors/upstairs or mute: road horn must not trigger. No bike engine sound should play.
6. Compare pan, floor and road clarity on PC and a real phone. Rotate phone; verify controls and shop UI placement. Check frame rate and shadow stepping on target hardware.
7. Host + guest: repeat pickup/process ownership, station output, shop buying/refill, close/open, voice and player-count regression checks.
