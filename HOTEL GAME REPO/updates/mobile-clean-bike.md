# Clean touch UI + bike engine audio

No new dependencies. Applies to the original JavaScript game.

## Exact file changes
See `mobile-clean-bike.patch` for the unified diff.
- src/main.js: adds touch More drawer, Shift shortcut, auto-close on action; updates engine sound from bike speed each frame; silences engine when page hidden or unloaded.
- src/audio.js: adds persistent two-oscillator filtered engine, speed-responsive pitch/volume; idle when mounted, fades/stops on dismount, mute, or hidden tab. Existing bus/auto horns remain.
- src/style.css: touch-only compact HUD, hides world-label clutter and desktop shortcuts, collapses secondary toolbar into More, condenses orders, separates shop actions, avoids displaying two tutorials at once, handles safe-area and portrait layouts. Desktop layout retained.

## Tests performed
- Syntax checks, existing polish unit suite and production build passed.
- Chromium touch emulation 740x340: game starts, toolbar initially hidden, labels hidden, More opens and action closes it, touch controls remain visible; no page errors.
- Physical phone/browser-navigation-bar combinations, subjective engine timbre and mobile FPS not verified.

## Manual checklist
1. On phone with browser bars visible: start, rotate landscape/portrait; confirm joystick, action buttons and More remain reachable.
2. Open More: access multiplayer, upgrades, menu, sound and Shift/replay. Confirm drawer collapses after choosing.
3. Follow controls then cooking tutorial: only one coaching overlay should appear at once. Test orders with several guests.
4. Mount bike: idle sound. Accelerate: pitch rises. Stop: idle. Dismount: silence.
5. Mute/unmute while mounted; switch tabs and return. Check no stuck engine or duplicated tones.
6. Near road bus/auto: existing horns still work. Visit shop, buy, return and refill.

Bike sound is synthesized, not a recorded motorcycle sample. Browser chrome cannot be forcibly removed; UI fits within the available viewport using dynamic sizing and safe areas.
