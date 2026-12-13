# Shop tutorial, sign correction and permanent waypoint

## Changes
- `src/shiftLife.js`: extend saved tutorial from 5 to 8 steps: cook/serve, then visit PALACHARAK KADA, buy a pack, and return to pantry/refill. Existing completed 5-step saves continue at shop step 6; completed new saves retain step 8. Replay remains available.
- `src/main.js`: successful local/guest-approved purchases and non-empty refill operations trigger tutorial events; permanent shop marker updated after camera positioning every frame.
- `src/cityExpansion.js`: shop sign now uses a single front face pointing toward the road (-Z). Removed DoubleSide/back-face reading which could mirror the text; added a separate backing behind it to avoid coincident surfaces.
- `src/shopWaypoint.js` (new): always-visible screen-clamped shop marker with distance, direction arrow for offscreen/behind-camera positions, and near-shop styling. Independent of tutorial completion. Visible during gameplay on foot or bike in all cameras.
- `src/style.css`: compact, non-interactive waypoint badge styling.
- `tests/shift-life.mjs`, `tests/shop-waypoint.mjs`: eight-step progression and projection/bounds regression tests.

Exact code is in `shop-guide-waypoint.patch`; updated source ZIP already contains the changes. No dependencies added.

## Manual checks
1. Complete cooking tutorial or load an existing completed five-step save; guide must now show 6/8 for shop travel.
2. Follow the shop indicator while walking and riding. Rotate camera away: a direction indicator must remain on screen. Turn back: marker should track the shop sign.
3. Approach PALACHARAK KADA from the hotel-side road. Confirm sign reads left-to-right, not mirrored, and has no flickering surfaces. Actual browser visual confirmation still required.
4. Reach within 4m: advance to step 7. Dismount and buy one pack: advance to step 8. Unsuccessful/out-of-range purchases must not advance.
5. Return to pantry and refill a non-empty bag: tutorial completes. Empty or remote refill must not advance it.
6. Reload completed tutorial: shop waypoint must still be visible. Use Replay: tutorial should restart, while permanent shop marker remains independent.
7. Repeat with guest purchases/refill on PC + phone. Check marker in portrait, landscape, first-person bike and follow view. It must not intercept touch controls.

Automated inventory, closing, city, multiplayer, tutorial and waypoint tests passed. Production build passed. Real-device visual/network checks and Vercel production deployment were not performed.
