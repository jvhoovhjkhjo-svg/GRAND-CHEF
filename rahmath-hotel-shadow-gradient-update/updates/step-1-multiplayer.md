# Step 1 — Multiplayer count and connection lifecycle

Only bug #1 is addressed in this step. No new dependencies. Malayalam UI, recipes and gameplay architecture remain unchanged.

## Exact changes

`step-1-multiplayer.patch` contains the complete, exact unified diff against the latest workspace version confirmed by the user. Apply from the original project root with `git apply updates/step-1-multiplayer.patch` (do not apply again to the already-updated workspace).

- `src/multiplayer.js`: use PeerJS's assigned ID as online player identity, key connections and pending connections by remote peer ID, reject duplicate channels, exclude pending channels from roster, guard concurrent room attempts, add 20-second attempt timeout, handle connection close/error and peer close/disconnection, send goodbye on pagehide, send heartbeat every 5 seconds and expire silent peers after 45 seconds (next heartbeat tick), publish authoritative host roster including optional local-keyboard chefs. Guest roster changes remove departed remote meshes. Same-browser mode also uses heartbeat and goodbye cleanup.
- `src/main.js`: render the roster with textContent rather than HTML, disable connection buttons during connection attempts, initialize the roster when button wiring is ready. Existing HUD badge reads roster-derived count.
- `index.html`: accessible Malayalam/English Players roster section inside Multiplayer panel.
- `src/style.css`: compact scrollable roster and disabled-button styling.
- `tests/multiplayer-step1.mjs`: dependency-free mocked transport regression test.

## Automated verification run

- `node tests/multiplayer-step1.mjs` — passed: canonical IDs, duplicate connection rejection, host and guest counts, optional keyboard chef count, close/error cleanup, stale-heartbeat removal, pending-channel exclusion, duplicate Join guard, failed-Join recovery.
- `npm run build` — passed; existing Vite large-chunk advisory remains.

These checks do not establish real WebRTC connectivity across physical devices. The following manual tests are still required.

## Manual checklist (PC + phone or separate browser profiles)

1. Use the same updated game on both devices. Disable local-keyboard 2P. Open Multiplayer on PC: solo badge and roster must show 1 player.
2. Host a room on PC. While creation is pending, Host/Join should be disabled. After room creation, the roster remains 1P.
3. Join using the phone. Tap Join rapidly: only one connection attempt should be made. After connecting, both devices should show exactly 2P and one entry per player. Move both chefs; there must not be a duplicate chef.
4. Close or navigate away from the guest tab. Host should return to 1P when goodbye/connection-close is delivered. Rejoin: count should become 2P, never 3P.
5. Disable guest network abruptly without closing the page. Host should remove the stale guest within approximately 45–50 seconds after the last received packet. Browser background throttling can delay timers; perform timing tests with host foregrounded.
6. Connect a third device: every device should show 3P. Disconnect one guest: the other devices should show 2P and remove that guest's mesh.
7. Enable local-keyboard 2P on host: all peers should gain one additional roster entry. Disable it: the entry and count should decrease. Repeat on a guest (heartbeat propagates the update within about 5 seconds).
8. Close the host. Guests must clear the roster and return to offline mode, without stale chef meshes. Automatic reconnect and host migration belong to later step G, not this step.
9. Join a nonexistent valid five-character code. On PeerJS error or the 20-second timeout, connection buttons must become available again. Join a valid room afterwards.
10. Test two same-browser tabs using Tab Host/Guest. Counts should settle at 2P. Closing a guest should remove it immediately on goodbye, or after the heartbeat timeout on an unclean exit.
11. Test names containing `<b>test</b>`: roster should display the literal text, not HTML.
12. Confirm chat, movement, station interactions and order serving still work. Exercise mobile and desktop. The touch-control visibility bug is intentionally deferred to step 2.

## Deliverables

Updated source ZIP: `grand-chef-hotel-3d-vercel.zip`.
Static build ZIP: `grand-chef-hotel-3d-static-dist.zip`.
No production deployment or two-device network test was performed in this step.
