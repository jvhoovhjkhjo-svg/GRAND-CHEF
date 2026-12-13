# Stock, grocery supply run and hotel opening / closing

## Files / exact code

The full exact unified diff is `stock-refill-hotel-service.patch`. The updated ZIP already includes the patch.

- `src/supplies.js` (new): all 17 ingredients begin at 8 stock; validated counts; depletion; raw-ingredient resolution for bot recipes; atomic recipe deduction; six-unit packs; pack prices; shared 42-unit cargo bag; pantry refill; versioned localStorage persistence (`rahmath_supplies_v1`). Existing cooking saves remain unchanged.
- `src/main.js`: pantry count display and zero-stock blocking; stock-aware normal pickup and both Smart Prep ingredient paths; stock-aware sous-chef production; supplies HUD/store panel; shop and pantry proximity checks; host-owned open/close switch; cancellation and exit routing for waiting/eating/arriving guests; supply request/result handling; pending request guard; shared stock/cargo/open state in world snapshots.
- `src/multiplayer.js`: supply-result packet callback routing. Requests use the existing guest-action transport; results target a specific player ID. Host serializes deductions/purchases and deduplicates recent request IDs.
- `src/cityExpansion.js`: PALACHARAK KADA storefront, sacks/counter/canopy and readable sign at x=90, z≈22.5, reachable from the far-side pavement.
- `src/style.css`: service toolbar, stock/store panel and responsive layout adjustments.
- `tests/supplies.mjs` and `tests/hotel-close.mjs`: inventory and closing regression tests.

No dependencies added; Malayalam UI, recipes and architecture retained.

## Gameplay

1. Use pantry ingredients normally. Each raw ingredient pickup consumes one unit. Smart Prep and bot-produced dishes also consume their raw ingredient requirements; free ingredient creation is no longer an alternate route around stock limits.
2. Zero-stock pantry entries are blocked. Open the Stock / കട panel to inspect pantry counts and the shared supply bag.
3. Close hotel before a supply run if desired. Close immediately cancels current orders without a fine, removes table meals and routes all customers to an exit, including customers who were eating. No new customers spawn while closed. Reopening allows new customers to spawn; old cancelled orders are not restored.
4. Mount the bike outside. Ride right along the boulevard to x=90. The shop is on the opposite/far sidewalk. Stop, dismount, and stand within four metres of shop position (90,21).
5. Open Stock / കട and purchase packs. Each price is for six units, not for one. Purchases deduct existing hotel money immediately and go into a shared 42-unit cargo inventory. Pack prices range from ₹3 to ₹12.
6. Return to hotel and stand within 3.2 metres of any ground-floor pantry. Use the pantry popup's Refill button, or the Stock panel's Hotel pantry-ൽ Refill button. Purchased cargo transfers into usable stock; capacity per ingredient is 999. Purchases alone do not replenish the pantry.
7. Reopen hotel when ready.

Cargo is a shared co-op supply bag, not a physically held box: any chef can transport/refill it. There are no delivery animations, grocery interiors, refunds, loans or emergency free stock in this update. Purchases remain possible with hotel closed. Restaurant open state, stocks and cargo persist locally. Shared authoritative state belongs to the host in multiplayer; only the host can open/close the hotel, while guests may buy/refill at validated locations. Guests wait for host approval before receiving pantry items. This is cooperative gameplay authority, not a hardened anti-cheat system.

Closing does not erase already-earned payouts or issue refunds. Host/offline customers walk out; the existing table-snapshot guest renderer removes detached customers rather than showing a complete departure walk. This update does not rewrite that renderer.

## Completed automated checks

- `node tests/supplies.mjs`: depletion, invalid item IDs, pack cost, cargo versus stock separation, capacity, raw mapping for every recipe, atomic bot consumption, save/load.
- `node tests/hotel-close.mjs`: detach waiting/eating/arriving customers, upstairs exit routing, served-food cleanup, bot reset and spawn guard.
- Existing city, shift-life and multiplayer mocked regression tests passed.
- `npm run build`: passed; pre-existing large-chunk advisory remains.

No physical-device UI review, real two-device inventory concurrency test, or production deployment has been performed.

## Manual test checklist

1. Open pantry and note Porotta stock 8. Pick and discard/use it eight times. Ninth pickup must fail; stock must remain 0. Repeat with Maida.
2. Press Q/Auto with missing stock; no free ingredient should appear. Run an upgraded sous-chef with empty required stock; no free finished dish should appear.
3. Close hotel with waiting, eating, upstairs and arriving customers. Verify all orders disappear, served plates clear, customers leave, no fine appears and no new customers spawn for at least 30 seconds.
4. Ride to PALACHARAK KADA at x=90. Buying must be blocked remotely or while mounted. Dismount, open Stock / കട, buy a pack and verify money decreases once, cargo rises by 6, and pantry stock stays unchanged.
5. Fill cargo to 42; another pack must be blocked without deducting money. Insufficient funds must also block purchase.
6. Try Refill at the store; it must fail. Return to any pantry and refill: bag decreases, matching pantry counts increase, and no additional money is deducted.
7. Reopen hotel; fresh customers should arrive. Previous cancelled orders must not resume.
8. Reload after purchase before refill, and after refill/closing. Verify cargo, stock and service state persist without resetting existing money/progress.
9. Host PC + guest phone: simultaneously request the last unit of an ingredient; only one should receive it. Compare stock/cargo/coins after buying and refilling. Verify guests cannot close the hotel; host closing removes guest-side orders on snapshot receipt.
10. Disconnect during a guest request; verify request timeout feedback and compare inventory after reconnect. Reliable reconnection/replay of interrupted transactions is not implemented by this update.
11. Test portrait and landscape store-panel scrolling, close button, bike controls and cooking after dismissing the panel. Check tutorial, reviews, achievements, day/night, voices and the patience-only bonk rule.
