# Rahmath Hotel 3D — City / visuals Stage 1

This is the first stage selected by the user: mobile-oriented procedural visual detailing, a rideable bike, and a longer city boulevard. It is not photorealistic, a fully simulated motorcycle, or a large open-world city. Malayalam UI, dish names, cooking mechanics and the existing Vite/Three.js/PeerJS architecture are retained. No new dependencies.

## File-by-file exact code

See `city-stage-1.patch` for the full unified diff (including new files). The source ZIP already contains the changes; do not reapply the patch there.

- `src/cityExpansion.js` (new): procedural motorcycle with tyre/hub/spoke geometry, fuel tank, saddle, engine, fork, handlebars and lights; road extension and peripheral buildings/planters; hotel detailing; ride controller.
- `src/models.js`: additional anatomical details for chefs/customers, apron/pocket/sleeves, fingers and sleeves for first-person hands, metal rim on third-person pan. Existing animation anchors are retained.
- `src/main.js`: city integration, Bike button and B key, riding movement branch, follow camera, activity guards while riding, outdoor walk limits, optional riding pose flag and remote bike visual. Each online player has their own local bike. Bikes are not shared authoritative vehicles; parking positions are not saved, and a remote bike is shown only while its chef is riding.
- `src/style.css`: responsive Bike button.
- `tests/city-stage1.mjs`: dependency-free controller / mesh construction checks.

## How to play

1. Walk out through the hotel's central front doorway.
2. The red bike is parked to the right of the entrance, at approximately x=4, z=10.1.
3. Put any held item on a counter first. Walk within 2.7 metres of the bike.
4. Press B or tap the Bike button to mount. The camera switches to follow view.
5. PC: W accelerates, S brakes then reverses, A/D steers. Mobile: joystick up/down accelerates/brakes/reverses; left/right steers. Maximum forward speed is approximately 61 km/h (game-world scale).
6. Stop (speed below 1 m/s), then press B or tap the bike speed button to dismount onto the nearest sidewalk. Previous camera mode is restored.

Bike stays on the street corridor (x=-100..100, z=9.2..21.4). Traffic contact stops it and repositions it onto the sidewalk. This is an arcade-safe interaction, not rigid-body physics. Building interiors are not traversable additions. The hotel remains the playable restaurant.

## Verification completed

- `node tests/city-stage1.mjs`: passed (proximity, occupied hands, mount, acceleration, moving dismount guard, travel bounds, camera restore, city/model construction).
- `node tests/multiplayer-step1.mjs`: passed.
- `npm run build`: passed; existing Vite chunk-size advisory remains.

No physical mobile GPU/FPS benchmark, browser visual inspection or real two-device networking test was performed. Production Vercel was not deployed.

## Manual acceptance checklist

- Start in first-person. Inspect sleeves, fingers, held food and pan swing; verify no clipping blocks the crosshair.
- Check chef/customer silhouettes, face details, apron and hotel entrance trims in third-person.
- Cook and serve each starter dish; verify money/patience and customer voice behavior are unchanged.
- Find bike outside. Attempt to mount from far away and while holding a plate; both must be rejected.
- Mount, accelerate, turn at low/high speed, brake and reverse on PC. Try to dismount while moving: must be rejected.
- Repeat using landscape mobile joystick and Bike button. Verify the button is clear of orders and thumb action controls.
- Ride both ends of the boulevard; confirm bounded movement and road/sidewalk coverage.
- Contact an auto/bus: bike should stop and move to the sidewalk, without coins being awarded.
- Stop and dismount. Walk back inside through the front door, cook and use the stairs.
- Test a host and guest riding separately: remote bike should appear during riding and disappear after dismount; leave room and confirm remote bike is removed.
- Check portrait/landscape rotation and mid-range phone performance. This update targets lightweight geometry but does not claim a measured frame rate.

## Next stages (not implemented in this ZIP)

2. Five-step first-shift tutorial with waypoint arrow.
3. Restaurant star rating and Malayalam review feedback.
4. Daily achievements with saved completion/reward tracking.
5. Day/night cycle with matching sky and hotel/street lighting.

The previously requested fixes beyond multiplayer Step 1 remain separate; this stage does not claim to complete settings, save import/export, touch Auto/On/Off, SEO audits, or other simulation features.
