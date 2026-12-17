import { INGREDIENTS, STATION_PROCESSES } from './gameData.js';
export const SUPPLY_KEY = 'rahmath_supplies_v1';
export const SHOP = {x:90,z:21};
export const PACK_SIZE = 6;
export const PRICES = {porotta:4,rice:5,pathiri:4,maida_dough:3,meat:12,chicken:10,fish:9,kallummakaya:9,egg:5,pazham:4,onion:3,tapioca:4,lemon_fruit:3,spice:5,tea_powder:4,milk_ice:6,ghee_sweet:7};
export class Supplies {
  constructor() {
    this.stock = Object.fromEntries(Object.keys(INGREDIENTS).map(id=>[id,8]));
    this.cargo = Object.fromEntries(Object.keys(INGREDIENTS).map(id=>[id,0]));
    this.open = true;
    try { const saved = JSON.parse(localStorage.getItem(SUPPLY_KEY)); if(saved?.version===1)this.apply(saved); }catch(_){}
  }
  apply(data) {
    for(const key of ['stock','cargo']) for(const id of Object.keys(INGREDIENTS)) {
      const value = data[key]?.[id]; if(Number.isInteger(value)&&value>=0&&value<=999)this[key][id]=value;
    }
    if(typeof data.open==='boolean')this.open=data.open;
  }
  snapshot(){return {version:1,stock:{...this.stock},cargo:{...this.cargo},open:this.open};}
  save(){try{localStorage.setItem(SUPPLY_KEY,JSON.stringify(this.snapshot()));}catch(_){}}
  take(id){if(!Object.hasOwn(INGREDIENTS,id)||this.stock[id]<1)return false;this.stock[id]--;this.save();return true;}
  rawFor(id, seen=new Set()) {
    if(Object.hasOwn(INGREDIENTS,id))return id;
    if(seen.has(id))return null; seen.add(id);
    for(const map of Object.values(STATION_PROCESSES))for(const [input,output]of Object.entries(map))if(output===id){const raw=this.rawFor(input,new Set(seen));if(raw)return raw;}
    return null;
  }
  takeRecipe(recipe){
    const needed={};for(const id of recipe.components){const raw=this.rawFor(id);if(!raw)return false;needed[raw]=(needed[raw]||0)+1;}
    if(Object.entries(needed).some(([id,n])=>this.stock[id]<n))return false;
    for(const[id,n]of Object.entries(needed))this.stock[id]-=n;this.save();return true;
  }
  buy(id,state){
    if(!Object.hasOwn(INGREDIENTS,id))return 'Invalid ingredient';
    if(Object.values(this.cargo).reduce((a,b)=>a+b,0)+PACK_SIZE>42)return '📦 ബാഗ് നിറഞ്ഞു! ഹോട്ടലിൽ കൊണ്ടുപോയി refill ചെയ്യൂ';
    if(state.coins<PRICES[id])return '💰 പണം തികയുന്നില്ല';
    state.coins-=PRICES[id];this.cargo[id]+=PACK_SIZE;this.save();return null;
  }
  refill(){let total=0;for(const id of Object.keys(INGREDIENTS)){const n=Math.min(this.cargo[id],999-this.stock[id]);this.stock[id]+=n;this.cargo[id]-=n;total+=n;}this.save();return total;}
}
