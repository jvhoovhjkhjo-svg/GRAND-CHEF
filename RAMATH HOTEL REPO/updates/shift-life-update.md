# Tutorial, shift life, bigger boulevard and bike POV

## Exact file changes

`shift-life-update.patch` is the complete unified diff from the preceding city-stage update, including new code. Do not apply it to the already-updated source ZIP.

- `src/shiftLife.js` (new): persisted five-step first-shift guide, directional ground arrow and destination ring, replay button; rolling 30-review restaurant rating with Malayalam feedback; three daily achievement badges; 12-minute day/night clock and environment lighting.
- `src/main.js`: lifecycle events for tutorial and review/achievement progression; host clock, reviews and daily stats sent in world snapshots; bike first-person view, Bike POV/Follow button and camera handling; larger walking range; pan surface update.
- `src/cityExpansion.js`: approximately 448-metre road corridor (ride limits x=-220..220); extra peripheral buildings and props; bike mounts into first-person by default.
- `src/models.js`: lighter brushed-metal cooking surface, low emissive fill so the pan does not depend entirely on scene illumination to be visible.
- `src/style.css`: compact shift panel, tutorial banner and bike camera toggle, responsive placement.
- `tests/shift-life.mjs`: tutorial, rating, daily goal/date rollover, persistence and guest clock tests.
- `tests/city-stage1.mjs`: updated expected bike camera and travel limits.

No dependencies added. No dish names changed. Existing game/save architecture retained; new shift data is isolated under `rahmath_shift_life_v1`, so earlier cooking progress is not overwritten.

## Implemented behavior

### First-shift guide
1. Walk at least two metres.
2. Pick up an ingredient from the pantry (arrow points to produce pantry).
3. Finish a station process (arrow selects a compatible station for the held ingredient; default is chop).
4. Hold a completed dish, using the menu or Q Smart Prep.
5. Serve the matching waiting customer (arrow follows a matching order).

Progress is saved; replay is available inside the shift panel. This is a lightweight guide through the existing game, not a paused/scripted training scene. Station completions are shift events, including other station activity. Q retains its existing behavior and is not an instant tutorial completion button. Stair arrows are directional; they are not navmesh pathfinding.

### Reviews and achievements
Reviews are generated at service time from remaining patience (not simulated taste, food temperature or burn quality). Ratings are 2–5 stars, with Malayalam feedback. The restaurant average covers the last 30 reviews. Bonking does not award coins; the existing patience mechanic is retained.

Daily badges: serve 5 dishes, earn ₹200 from service, obtain 3 five-star reviews. They show progress/completion, persist across reloads and reset by the device's local calendar date. They do not award extra money and are not server-verified. In online sessions the host's restaurant stats and clock are authoritative; clients display snapshot values. The tutorial is per device. Existing guest serving acknowledgment is unchanged.

### Day/night
24 in-game hours in 12 minutes; starts at 08:00 for a new shift save. Sky, fog, sun/hemi intensities and interior lamp intensities change continuously. Clock saves every 15 seconds; guests follow the host's snapshot clock. Restaurant lighting remains visible at night. This is a visual cycle, not staff scheduling or a new shift-economy system.

### Bike POV / city
Mount with B or Bike button; default view is first-person with chef hands and the physical bike in front. View is aligned with steering. V, camera controls or Bike POV/Follow button toggle first/third person. W/S accelerates/brakes/reverses; A/D steers; mobile joystick equivalent. Stop before dismounting. Expanded city is a long bounded boulevard, not a full multi-road open world; new buildings are scenery, not interiors.

## Automated checks completed

`node tests/shift-life.mjs`, `node tests/city-stage1.mjs`, `node tests/multiplayer-step1.mjs` passed. Production build passed (existing chunk-size advisory remains). No browser visual review, physical-phone FPS benchmark, or real two-device WebRTC verification was performed. Not deployed to production Vercel.

## Manual test checklist

1. Start game; move, collect Pazham, chop it, prepare a finished dish and serve it. Verify 1/5 through 5/5 progression, arrow/ring targets and saved completion. Replay using the shift panel.
2. Serve quickly and slowly; open the shift panel and check Malayalam review text and the star average. Reload and verify reviews remain.
3. Complete all three daily goals; verify badges stay complete on reload and do not repeatedly award money. Test date rollover using a separate test browser profile or test clock.
4. Observe a complete 12-minute cycle: day, dusk, night, dawn. Confirm sky/fog/interior lighting remain coherent and the clock resumes after reload. In multiplayer, compare host/guest clocks and reviews.
5. Inspect pan at night, indoors and outside; its metal surface and rim should remain distinguishable instead of a black disc. Check fingers/pan clipping while swinging and carrying food.
6. Mount bike: first-person should hide chef body/pan while retaining hands. Toggle POV/Follow on PC and mobile; stop, dismount and confirm the previous walking camera returns.
7. Ride to both city ends; verify no voids in road/sidewalk, scenery coverage, bounded travel, traffic interaction and return to hotel.
8. Test PC and landscape/portrait phone layouts; verify shift panel, Bike POV and action buttons do not block critical controls. Check actual FPS on target phones before deployment.
9. Regression-test existing cooking, saves, voices, customer patience-only bonking, player count and multiplayer join/leave.
