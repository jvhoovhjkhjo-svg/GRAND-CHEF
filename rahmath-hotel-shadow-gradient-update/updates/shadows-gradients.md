# Rahmath Hotel — shadow/gradient lighting update

JavaScript/Three.js edition. No new dependencies. Gameplay/save keys unchanged.

## Files / exact diff
- `src/lightingPolish.js` (new): world-space gradient skydome, day/night/dawn/dusk palette, warm/cool sun/hemisphere tints, shadow atlas/bias/camera configuration, player-centered shadow coverage, warm vertical architectural material gradient, single-draw-call instanced soft contact shading for nearby actors/tables/stations/bikes. Contact shading is an approximation, not real ambient occlusion.
- `src/main.js`: initializes module and updates it after camera movement; removes old 4 Hz shadow refresh path.
- `tests/lighting-polish.mjs`: palette wraparound, day/night/dusk and mobile/desktop shadow-budget assertions.
- Full unified changes: `shadows-gradients.patch`.
- Baseline main.js: `shadow-gradient-before/main.js` in workspace.

## Budgets
Mobile: 1024-pixel single directional shadow atlas refreshed at up to 8 Hz. Desktop: 2048 at up to 15 Hz. Day/night sky texture refreshes every 1.5 seconds. Contact instances capped at 192 and culled beyond 36 m. Architectural gradient scan every 2 seconds. No point-light shadow cubemaps, SSAO, extra dependencies or ray tracing.

## Verification completed
Production build passed with existing chunk-size advisory. Lighting palette/profile test passed. Existing supplies, hotel-close, city/bike, multiplayer, tutorial, shop-waypoint and polish tests passed. Chromium desktop software-WebGL loaded/started and captured screenshot with no page/WebGL shader errors. Screenshot inspected. Physical Android/iPhone FPS, all outdoor lighting positions and full-night visual balance not verified.

## Manual release checklist
1. Start/reload in desktop and phone landscape/portrait. Confirm no black screen and touch UI unchanged.
2. Walk from kitchen to dining: inspect cabinet/table/chef contact shading; check for floating or overly dark shadows.
3. Unlock upstairs, ascend/descend stairs: verify contact blobs stay on floors, not floating on stair steps.
4. Walk/ride to grocery: directional coverage follows player; gradient sky/fog do not pop harshly.
5. Compare morning/noon/sunset/night; confirm gradient sky, warmer low sunlight, readable interior.
6. Host/guest and local Chef 2: confirm shadows do not change movement/cooking, bike inventory or save behavior.
7. Measure actual phone FPS/battery temperature and inspect shadow refresh stepping before production replacement.

This improves the existing procedural lighting. It is not a replacement with realistic character assets or physically accurate indirect lighting.
