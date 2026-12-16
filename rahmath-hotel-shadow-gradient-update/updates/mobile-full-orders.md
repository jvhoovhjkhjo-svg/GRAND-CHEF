# Full phone order details

- src/main.js: adds Orders / Full toggle with accessible expanded state.
- src/style.css: phone orders wrap full dish names and show table/floor and recipe guide; vertically scrollable list with bounded height; opt-in full overlay and Close. Desktop unchanged.
- Exact changes: mobile-full-orders.patch.

Validation: JavaScript syntax and production build passed. Physical phone and live-customer overflow not tested.

Manual: spawn multiple orders; verify full names/table/guide in portrait; scroll list; open Full, scroll all orders, Close; rotate landscape and confirm controls usable.

## Follow-up
Removed Full orders button/behavior at user request. Phone order list is smaller, top-aligned below HUD, and scrollable; names and guides still wrap. Build passed. Manual: verify with multiple orders in both phone orientations.
