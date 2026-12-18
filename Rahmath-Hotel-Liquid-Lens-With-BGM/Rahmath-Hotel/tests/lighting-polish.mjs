import assert from 'node:assert/strict';
import {shadowProfile,skyPalette} from '../src/lightingPolish.js';
assert.equal(shadowProfile(true).resolution,1024);assert.equal(shadowProfile(false).resolution,2048);assert.ok(shadowProfile(true).interval>shadowProfile(false).interval);
const noon=skyPalette(720),night=skyPalette(0),dusk=skyPalette(1080);
assert.ok(noon.light>night.light);assert.ok(dusk.dusk>noon.dusk);assert.ok(noon.top.getHex()!==noon.horizon.getHex());
for(const m of [-1440,0,360,720,1080,1440,2880]){const p=skyPalette(m);for(const c of[p.top,p.horizon,p.ground])for(const v of[c.r,c.g,c.b])assert.ok(Number.isFinite(v)&&v>=0&&v<=1);}
console.log('PASS lighting profiles: mobile atlas/update budget, daylight/night separation, dusk warmth, vertical gradient colors and wraparound.');
