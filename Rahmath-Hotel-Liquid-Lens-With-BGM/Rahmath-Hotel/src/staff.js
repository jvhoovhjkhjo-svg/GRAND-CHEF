export const STAFF_PRICES={cook:25,waiter:20};
export const STAFF_LIMIT=2;
export const STAFF_SALARY=150;
export function shiftBoundaries(before,after){const end=after<before?after+1440:after;return [360,1080,1800,2520].filter(t=>t>before&&t<=end).length;}
export function cleanStaffCounts(value={}){return Object.fromEntries(['cook','waiter'].map(k=>[k,Math.max(0,Math.min(STAFF_LIMIT,Math.floor(Number(value[k])||0)))]));}
export function hireStaff(counts,role,wallet,authority=true){
 if(!authority)return {ok:false,reason:'Host മാത്രം hire ചെയ്യാം'};
 if(!Object.hasOwn(STAFF_PRICES,role))return {ok:false,reason:'Invalid role'};
 if(counts[role]>=STAFF_LIMIT)return {ok:false,reason:'ഈ role-ൽ 2 പേർ ഉണ്ട്'};
 if(wallet.coins<STAFF_PRICES[role])return {ok:false,reason:'പണം തികയുന്നില്ല'};
 wallet.coins-=STAFF_PRICES[role];counts[role]++;return {ok:true};
}

// Human cooks prepare stock-backed orders; human waiters collect from the pass.
// Host simulates; guests display host poses only. No timers run on guest machines.
export class HotelStaff {
 constructor({scene,world,state,supplies,customers,createModel,move,refresh,serve,robotClaims=()=>[],refreshStation=()=>{},storage=globalThis.localStorage}){
  Object.assign(this,{scene,world,state,supplies,customers,createModel,move,refresh,serve,robotClaims,refreshStation,storage});
  this.actors=[];this.ready=[];this.counts={cook:0,waiter:0};this.sequence=0;this.salaryDebt=0;
  try{this.salaryDebt=Math.max(0,Number(storage.getItem('rahmath_staff_salary_debt_v1'))||0);}catch{}
  try{this.counts=cleanStaffCounts(JSON.parse(storage.getItem('rahmath_human_staff_v1'))||{});}catch{}this.syncModels();
 }
 save(){try{this.storage.setItem('rahmath_human_staff_v1',JSON.stringify(this.counts));}catch{}}
 hire(role,authority){const r=hireStaff(this.counts,role,this.state,authority);if(r.ok){this.syncModels();this.save();}return r;}
 payroll(before,after,authoritative=true){
  if(!authoritative)return null;
  const shifts=shiftBoundaries(before,after);
  const bill=shifts*STAFF_SALARY*(this.counts.cook+this.counts.waiter);
  if(bill)this.salaryDebt+=bill;
  const paid=Math.min(this.salaryDebt,Math.max(0,this.state.coins));
  if(paid){this.state.coins-=paid;this.salaryDebt-=paid;}
  if(bill||paid){try{this.storage.setItem('rahmath_staff_salary_debt_v1',String(this.salaryDebt));}catch{}return {bill,paid,debt:this.salaryDebt};}
  return null;
 }
 syncModels(){
  const keep=new Set();
  for(const role of ['cook','waiter'])for(let n=0;n<this.counts[role];n++){
   const id=`${role}-${n}`;keep.add(id);if(this.actors.some(a=>a.id===id))continue;
   const mesh=this.createModel(role);mesh.position.set(-1+n*1.0,0,role==='cook'?-1.9:1.2);this.scene.add(mesh);
   this.actors.push({id,role,mesh,x:mesh.position.x,y:0,z:mesh.position.z,rotY:0,held:null,task:null,route:[],mode:'idle',timer:0});
  }
  this.actors=this.actors.filter(a=>{if(keep.has(a.id))return true;a.mesh.removeFromParent();return false;});
 }
 reset(a){a.task=null;a.held=null;a.mode='idle';a.route=[];this.refresh(a);}
 valid(task){return task&&task.customer.phase==='waiting'&&task.table.customer===task.customer;}
 routeTo(a,target){
  a.route=[];
  // Explicit staircase route, then central passage through the kitchen divider.
  if(a.y>.5){a.route.push([9.35,3.6,1.2],[9.35,0,5.8],[0,0,1]);}
  if(target.y>.5){if(a.z<0)a.route.push([0,0,-1.4],[0,0,1]);a.route.push([9.35,0,5.8],[9.35,3.6,1.2]);}
  else if((a.z<-.4)!==(target.z<-.4))a.route.push([0,0,a.z<-.4?-1.4:1],[0,0,target.z<-.4?-1.4:1]);
  a.route.push([target.x,target.y||0,target.z]);
 }
 walk(a,dt){if(!a.route.length)return true;const[x,y,z]=a.route[0];if(this.move(a,x,y,z,a.role==='waiter'?3.4:2.9,dt))a.route.shift();return !a.route.length;}
 update(dt,authoritative=true){
  if(!authoritative)return;
  if(!this.supplies.open||this.salaryDebt>0){if(this.ready.length||this.actors.some(a=>a.task)){this.ready=[];for(const a of this.actors)this.reset(a);}return;}
  this.ready=this.ready.filter(t=>this.valid(t));
  for(const a of this.actors){
   if(a.task&&!this.valid(a.task)){this.reset(a);continue;}
   if(a.mode==='idle'){
    if(a.role==='cook'){
     if(this.ready.length>=4)continue;
     const claimed=new Set([...this.robotClaims(),...this.actors.filter(b=>b.task).map(b=>b.task.table),...this.ready.map(t=>t.table)]);
     const c=this.customers.find(c=>c.phase==='waiting'&&!claimed.has(c.table));if(!c)continue;
     const stations=this.world.stations.filter(s=>['grill','fryer','oven','drink'].includes(s.type));const st=stations[Number(a.id.at(-1))%stations.length];if(!st)continue;
     a.task={customer:c,table:c.table,dishId:c.recipe.id};a.mode='to_kitchen';this.routeTo(a,{x:st.x,y:0,z:st.z+1.35});
    }else{
     let task=this.ready.shift();
     if(!task){
      const reserved=new Set([...this.robotClaims(),...this.actors.map(b=>b.task?.table)]);
      const station=this.world.stations.find(st=>st.processTimer<=0&&st.heldItem?.dishId&&!this.actors.some(b=>b.task?.station===st)&&this.customers.some(c=>c.phase==='waiting'&&c.recipe.id===st.heldItem.dishId&&!reserved.has(c.table)));
      if(station){const c=this.customers.find(c=>c.phase==='waiting'&&c.recipe.id===station.heldItem.dishId&&!reserved.has(c.table));task={customer:c,table:c.table,dishId:c.recipe.id,station};}
     }
     if(!task)continue;a.task=task;a.mode='pickup';this.routeTo(a,task.station?{x:task.station.x,y:0,z:task.station.z+1.35}:{x:0,y:0,z:-1.6});
    }
   }else if(a.mode==='to_kitchen'){
    if(this.walk(a,dt)){a.mode='cooking';a.timer=6;}
   }else if(a.mode==='cooking'){
    a.timer-=dt;
    if(a.timer<=0){if(!this.supplies.takeRecipe(a.task.customer.recipe)){a.mode='stock_empty';a.timer=2;continue;}
     a.held={kind:'plate',components:[],dishId:a.task.dishId};this.refresh(a);a.mode='to_pass';this.routeTo(a,{x:0,y:0,z:-1.6});}
   }else if(a.mode==='stock_empty'){
    a.timer-=dt;if(a.timer<=0){a.mode='cooking';a.timer=1;}
   }else if(a.mode==='to_pass'){
    if(this.walk(a,dt)){this.ready.push(a.task);this.reset(a);}
   }else if(a.mode==='pickup'){
    if(this.walk(a,dt)){
     if(a.task.station){const st=a.task.station;if(st.processTimer>0||st.heldItem?.dishId!==a.task.dishId){this.reset(a);continue;}st.heldItem=null;this.refreshStation(st);}
     a.held={kind:'plate',components:[],dishId:a.task.dishId};this.refresh(a);a.mode='delivering';this.routeTo(a,{x:a.task.table.x,y:a.task.table.y||0,z:a.task.table.z-1.35});}
   }else if(a.mode==='delivering'){
    if(this.walk(a,dt)){if(this.valid(a.task))this.serve(a.task.table,a);this.reset(a);}
   }
  }
 }
 takeReady(actor){
  if(actor.held||(actor.y||0)>.5||Math.hypot(actor.x,actor.z+1.6)>1.8)return false;
  const task=this.ready.find(t=>this.valid(t));if(!task)return false;
  this.ready.splice(this.ready.indexOf(task),1);actor.held={kind:'plate',components:[],dishId:task.dishId};this.refresh(actor);return true;
 }
 snapshot(){return{counts:{...this.counts},actors:this.actors.map(a=>({id:a.id,x:a.x,y:a.y,z:a.z,rotY:a.rotY,held:a.held,mode:a.mode}))};}
 apply(data){
  if(!data||!Array.isArray(data.actors))return;
  this.counts=cleanStaffCounts(data.counts);this.syncModels();this.ready=[];
  for(const pose of data.actors){const a=this.actors.find(a=>a.id===pose.id);if(!a||![pose.x,pose.y,pose.z,pose.rotY].every(Number.isFinite))continue;
   a.x=pose.x;a.y=pose.y;a.z=pose.z;a.rotY=pose.rotY;a.mesh.position.set(a.x,a.y,a.z);a.mesh.rotation.y=a.rotY;a.mode=pose.mode;
   if(JSON.stringify(a.held)!==JSON.stringify(pose.held)){a.held=pose.held;this.refresh(a);}
  }
 }
}
