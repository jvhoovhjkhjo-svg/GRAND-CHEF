# Hotel-only labels and personal bikes

## Files
- src/main.js: clips projections behind camera/offscreen; station/customer labels only inside hotel and nearby/on matching floor. Existing mobile label hiding retained. Online pose includes personal bike parked location/heading/steer; remote bike stays visible when dismounted and is removed on departure. Initial parking spaces use roster identity order. Local keyboard Chef 2 gets own bike (N mount/dismount, arrow keys drive); hidden on disabling local Chef 2.
- src/cityExpansion.js: chrome curved handlebar, ribbed grips, brake levers, mirror stems and reflective mirror shapes, switchgear, cables, gauge ticks/needle; smoothed steering and speed needle. Marks first mount to avoid moving used bikes during roster changes.

Exact diff: labels-personal-bikes.patch. No dependencies added.

## Scope
Procedural cockpit detail, not photorealism or physically rendered working mirrors. Every online browser/player has one bike and broadcasts its parked/riding pose; these are personal bikes, not interchangeable server-authoritative shared rentals. Local keyboard Chef 2 bike works on the same device; its extra bike is not replicated as a separate online player. Bike parking is session-only, not persisted to save. Existing no-engine-sound-for-remote-bike policy remains; own bike sound retained.

## Tests
Syntax/build, existing city/bike and multiplayer unit regressions passed. Touch Chromium smoke passed with no page errors. New live two-device parked bike replication and physical phone cockpit appearance/performance not yet manually tested.

## Manual checklist
1. Desktop: inspect nearby station labels; exit hotel/ride far away, labels disappear. Return and check upstairs/behind-camera/offscreen cases. Mobile should retain uncluttered hidden labels.
2. Host + two guests: check one bike per online player after pose arrives; each mount, drive, dismount independently; parked bikes remain; leaving removes bike. Join before and after someone rides.
3. Enable local keyboard Chef 2; walk to its bike, N to mount, arrows to drive, stop then N to dismount. Disable Chef 2 and verify its bike disappears.
4. Inspect FPV handle, turn both directions and watch gauge. Compare frame rate on actual phone.
