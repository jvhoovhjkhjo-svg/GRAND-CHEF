import { SHOP } from './supplies.js';
import * as THREE from 'three';

const KEY = 'rahmath_shift_life_v1';
const localDay = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; };
export function freshDaily() { return { date: localDay(), served: 0, earned: 0, perfect: 0 }; }
export function starsFor(ratio) { return ratio >= .65 ? 5 : ratio >= .4 ? 4 : ratio >= .2 ? 3 : 2; }
export class ShiftLife {
  constructor(scene, world, lights) {
    this.world = world; this.lights = lights;
    this.data = { version: 1, tutorial: 0, reviews: [], daily: freshDaily(), minute: 8*60 };
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved?.version === 1) {
        this.data.tutorial = Math.max(0, Math.min(8, Number(saved.tutorial) || 0));
        this.data.reviews = Array.isArray(saved.reviews) ? saved.reviews.filter(r => Number.isFinite(r.stars) && r.stars >= 1 && r.stars <= 5 && typeof r.text === 'string').slice(-30) : [];
        if (saved.daily?.date === localDay()) this.data.daily = { date: localDay(), ...Object.fromEntries(['served','earned','perfect'].map(k => [k, Math.max(0, Number(saved.daily[k]) || 0)])) };
        if (Number.isFinite(saved.minute)) this.data.minute = saved.minute % 1440;
      }
    } catch (_) {}
    this.arrow = new THREE.ArrowHelper(new THREE.Vector3(0,0,1), new THREE.Vector3(), 2, 0xfacc15, .5, .25);
    scene.add(this.arrow); this.arrow.visible = false;
    this.marker = new THREE.Mesh(new THREE.TorusGeometry(.6,.045,6,24), new THREE.MeshBasicMaterial({color:0xfacc15, depthTest:false}));
    this.marker.rotation.x = Math.PI/2; scene.add(this.marker); this.marker.visible = false;
    this.panel = document.createElement('section'); this.panel.id = 'shift-life';
    this.panel.innerHTML = `<button id="shift-toggle" aria-expanded="false">🌤️ ഷിഫ്റ്റ്</button><div id="shift-details" hidden><h3>⭐ ഹോട്ടൽ റേറ്റിംഗ്</h3><div id="shift-rating"></div><div id="shift-reviews"></div><h3>🏅 ഇന്നത്തെ നേട്ടങ്ങൾ</h3><div id="shift-daily"></div><button id="shift-tutorial-replay">🎓 പരിശീലനം വീണ്ടും</button></div><div id="shift-tutorial" role="status"></div>`;
    document.body.appendChild(this.panel);
    const button = this.panel.querySelector('#shift-toggle'), details = this.panel.querySelector('#shift-details');
    button.onclick = () => { details.hidden = !details.hidden; button.setAttribute('aria-expanded', String(!details.hidden)); };
    this.panel.querySelector('#shift-tutorial-replay').onclick = () => { this.data.tutorial = 0; this.startPosition=null; this.prepStation=null; this.save(); };
    this.accum = 0; this.saveAccum = 0; this.startPosition = null;
    this.dayColor = new THREE.Color(0x8eb6ca); this.nightColor = new THREE.Color(0x101b36);
    this.scene = scene;
    this.guide = ['ഹോട്ടലിലൂടെ അല്പം നടക്കൂ (WASD / joystick)', 'മഞ്ഞ അമ്പ് കാണിക്കുന്ന കലവറയിൽ നിന്ന് ഒരു ചേരുവ എടുക്കൂ', 'നിങ്ങൾ എടുത്ത ചേരുവ ശരിയായ സ്റ്റേഷനിൽ E / Use ഉപയോഗിച്ച് തയ്യാറാക്കൂ', 'മെനു നോക്കി ingredients counter-ൽ ചേർക്കൂ; finished dish വീണ്ടും എടുത്ത് കയ്യിൽ പിടിക്കൂ', 'അതേ വിഭവം ആവശ്യപ്പെട്ട കസ്റ്റമർക്ക് വിളമ്പൂ', '🏍️ Hotel close ചെയ്ത് bike എടുത്ത് PALACHARAK KADA-യിലേക്ക് പോകൂ (90m വലത്ത്)', '🏪 കടയിൽ bike നിർത്തി ഇറങ്ങൂ; Stock / കട തുറന്ന് ഒരു pack വാങ്ങൂ', '📦 Hotel pantry-യിലേക്ക് മടങ്ങി വാങ്ങിയ സാധനങ്ങൾ Refill ചെയ്യൂ'];
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (_) {} }
  event(type) {
    const steps = { pickup:1, processed:2, dish:3, served:4, shop_visit:5, shop_buy:6, shop_refill:7 };
    if (steps[type] === this.data.tutorial) { this.data.tutorial++; this.save(); }
  }
  served(customer, payout, personal) {
    if (this.data.daily.date !== localDay()) this.data.daily = freshDaily();
    const stars = starsFor(customer.patience / customer.maxPatience);
    const texts = {
      5: ['അടിപൊളി രുചി! പെട്ടെന്ന് കിട്ടി. വീണ്ടും വരാം!', 'കോഴിക്കോടിന്റെ കൈപ്പുണ്യം! കൂട്ടുകാരെയും കൊണ്ടുവരാം.'],
      4: ['നല്ല ഭക്ഷണം, നല്ല സേവനം. നന്ദിയുണ്ട്!', 'രുചി കൊള്ളാം. ഒരു സുലൈമാനി കൂടി വേണം!'],
      3: ['ഭക്ഷണം നന്നായി, പക്ഷേ കുറച്ചു കാത്തിരുന്നു.', 'രുചി ഇഷ്ടമായി. സേവനം കുറച്ചുകൂടി വേഗത്തിലാക്കാം.'],
      2: ['ഒരുപാട് കാത്തിരിക്കേണ്ടിവന്നു. അടുത്ത തവണ വേഗം തരണേ.', 'വിശന്നിട്ട് വയ്യായിരുന്നു. സേവനം മെച്ചപ്പെടുത്തണം.']
    };
    const options = texts[stars];
    this.data.reviews.push({ stars, text:options[Math.floor(Math.random()*options.length)], dish:customer.recipe.name });
    this.data.reviews = this.data.reviews.slice(-30);
    this.data.daily.served++; this.data.daily.earned += payout; if (stars === 5) this.data.daily.perfect++;
    if (personal) this.event('served'); this.save();
  }
  update(dt, player, state, customers, role, processes) {
    this.panel.hidden = !state.started;
    if (!state.started) return;
    if (!this.startPosition) this.startPosition = {x:player.x,z:player.z};
    if (this.data.tutorial === 0 && Math.hypot(player.x-this.startPosition.x,player.z-this.startPosition.z) > 2) { this.data.tutorial = 1; this.save(); }
    if (Math.hypot(player.x-SHOP.x,player.z-SHOP.z)<=4 && (player.y||0)<1 && !player.riding) this.event('shop_visit');

    if (player.held?.dishId) this.event('dish');
    if (this.data.daily.date !== localDay()) { this.data.daily = freshDaily(); this.save(); }
    // 24 game hours in twelve real minutes; guests follow the authoritative host clock.
    if (role !== 'guest') this.data.minute = (this.data.minute + dt*2) % 1440;
    const hour = this.data.minute/60;
    const daylight = THREE.MathUtils.smoothstep(Math.sin((hour-6)/24*Math.PI*2), -.12, .35);
    this.scene.background.copy(this.nightColor).lerp(this.dayColor,daylight);
    this.scene.fog.color.copy(this.scene.background);
    this.lights.sun.intensity = .15 + daylight*1.6;
    this.lights.sun.position.set(Math.cos(hour/24*Math.PI*2)*30, 8 + daylight*24, 12);
    this.lights.hemi.intensity = .5 + daylight*.6;
    this.lights.kitchen.intensity = 1.9 - daylight*.9; this.lights.dining.intensity = 1.7-daylight*.8;
    let target;
    const step = this.data.tutorial;
    const urgent = customers.find(c => c.phase === 'waiting' && (!player.held?.dishId || c.recipe.id === player.held.dishId));
    if (step === 0) target = {x:0,z:2,y:0};
    if (step === 1) target = this.world.stations.find(s=>s.id==='pantry_produce');
    if (step === 2) {
      const id = player.held?.id;
      const type = Object.keys(processes).find(t=>processes[t][id]);
      target = this.prepStation?.processTimer>0 ? this.prepStation : this.world.stations.find(s=>s.type===(type || 'chop'));
    }
    if (step === 3) target = this.world.stations.find(s=>s.type==='counter');
    if (step === 4 && urgent) target = urgent.table;
    if (step === 5 || step === 6) target = player.z<8.5 ? {x:0,z:9.6,y:0} : SHOP;
    if (step === 7) target = player.z>8.5 ? {x:0,z:7.3,y:0} : this.world.stations.find(s=>s.id==='pantry_bakery');
    this.arrow.visible = this.marker.visible = !!target;
    if (target) {
      const dest = new THREE.Vector3(target.x, (target.y||0)+.25, target.z);
      const origin = new THREE.Vector3(player.x,(player.y||0)+.25,player.z);
      const delta = dest.clone().sub(origin);
      if(delta.length()>.05) { this.arrow.position.copy(origin); this.arrow.setDirection(delta.normalize()); this.arrow.setLength(Math.min(2.4,origin.distanceTo(dest)),.45,.22); }
      this.marker.position.copy(dest);
    }
    this.accum += dt; this.saveAccum += dt;
    if(this.saveAccum>15) { this.saveAccum=0; this.save(); }
    if(this.accum<.4) return; this.accum=0;
    const h=String(Math.floor(hour)).padStart(2,'0'), m=String(Math.floor(this.data.minute%60)).padStart(2,'0');
    this.panel.querySelector('#shift-toggle').textContent = `${daylight>.5?'☀️':'🌙'} ${h}:${m} · ⭐ ഹോട്ടൽ / നേട്ടങ്ങൾ`;
    this.panel.querySelector('#shift-tutorial').textContent = step<8 ? `🎓 ${step+1}/8 · ${this.guide[step]}` : '';
    const reviews=this.data.reviews; const average=reviews.length ? reviews.reduce((sum,r)=>sum+r.stars,0)/reviews.length : 0;
    this.panel.querySelector('#shift-rating').textContent = reviews.length ? `⭐ ${average.toFixed(1)} / 5 · ${reviews.length} അഭിപ്രായങ്ങൾ` : 'ആദ്യ അഭിപ്രായത്തിനായി കാത്തിരിക്കുന്നു';
    const reviewBox=this.panel.querySelector('#shift-reviews'); reviewBox.replaceChildren(...reviews.slice(-3).reverse().map(r=>{const p=document.createElement('p');p.textContent=`${'★'.repeat(r.stars)} ${r.text}`;return p;}));
    const daily=this.data.daily;
    this.panel.querySelector('#shift-daily').replaceChildren(...[[daily.served,5,'5 വിഭവങ്ങൾ വിളമ്പുക'],[daily.earned,200,'₹200 സമ്പാദിക്കുക'],[daily.perfect,3,'3 മികച്ച അഭിപ്രായങ്ങൾ നേടുക']].map(([value,goal,label])=>{const p=document.createElement('p'); p.textContent=`${value>=goal?'🏅':'◻️'} ${label} · ${Math.min(value,goal)}/${goal}`; return p;}));
  }
}
