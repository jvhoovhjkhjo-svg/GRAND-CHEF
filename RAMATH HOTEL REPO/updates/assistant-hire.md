# Level 3 Assistant Chef hiring

Uses the existing stock-consuming autonomous helper system, not a new NPC simulation.
- src/gameData.js: assistant label, minHotelLevel 3, first hire ₹150, existing 2.35 cost multiplier retained. One-time payment; no wages.
- src/main.js: hire card locks below Hotel Level 3 and for multiplayer guests; click handler also checks those requirements. Existing purchased assistants/saves retained.

Syntax, hire configuration assertions and production build passed. Full new-hire browser flow not tested.

Manual: Level 2 cannot hire; Level 3 with ₹149 cannot hire; with ₹150 hire one assistant and deduct exactly ₹150; reopen/reload retains assistant; wait for customer and confirm helper consumes stock/cooks/serves; empty stock prevents free dishes; guests cannot hire; next hire ₹353.

Exact diff: assistant-hire.patch.
