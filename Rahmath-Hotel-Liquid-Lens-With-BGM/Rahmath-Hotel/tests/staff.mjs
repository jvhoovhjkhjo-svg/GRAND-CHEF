import assert from 'node:assert/strict';
import { HotelStaff,hireStaff,cleanStaffCounts } from '../src/staff.js';
let counts={cook:0,waiter:0},wallet={coins:90};assert.equal(hireStaff(counts,'cook',wallet,false).ok,false);assert.equal(wallet.coins,90);
assert.equal(hireStaff(counts,'cook',wallet,true).ok,true);assert.equal(wallet.coins,65);hireStaff(counts,'waiter',wallet);assert.equal(wallet.coins,45);hireStaff(counts,'cook',wallet);assert.equal(hireStaff(counts,'cook',wallet).ok,false);assert.equal(hireStaff(counts,'waiter',{coins:0}).ok,false);assert.deepEqual(cleanStaffCounts({cook:999,waiter:-4}),{cook:2,waiter:0});
let saved,consumed=0,served=0;const storage={getItem:()=>saved||null,setItem:(k,v)=>saved=v};
const table={x:2,y:0,z:3},c={phase:'waiting',recipe:{id:'tea',components:['tea_powder']},table};table.customer=c;
const supplies={open:true,takeRecipe:()=>{consumed++;return true;}};
const factory=()=>({position:{set(){}},rotation:{},removeFromParent(){}});
const staff=new HotelStaff({scene:{add(){}},world:{stations:[{x:0,z:-5,type:'drink'}]},state:{coins:90},supplies,customers:[c],createModel:factory,move:(a,x,y,z)=>{a.x=x;a.y=y;a.z=z;return true;},refresh:()=>{},serve:()=>{served++;c.phase='eating';},storage});
staff.hire('cook',true);staff.hire('waiter',true);
for(let i=0;i<80;i++)staff.update(.25);
assert.equal(consumed,1);assert.equal(served,1);assert.equal(staff.state.coins,45);
const savedCounts=JSON.parse(saved);assert.deepEqual(savedCounts,{cook:1,waiter:1});
c.phase='waiting';for(let i=0;i<10;i++)staff.update(.25,false);assert.equal(served,1);
// Stock depleted: no free food, no double-spending.
supplies.takeRecipe=()=>false;for(let i=0;i<100;i++)staff.update(.25);assert.equal(served,1);assert.equal(staff.actors.find(a=>a.role==='cook').held,null);
supplies.open=false;staff.update(.1);assert.ok(staff.actors.every(a=>!a.task&&!a.held));assert.equal(staff.ready.length,0);
// Independent waiter collects an existing completed player dish; no stock charged again.
c.phase='waiting';supplies.open=true;staff.counts={cook:0,waiter:1};staff.syncModels();staff.world.stations.push({x:1,z:-3,type:'plate',processTimer:0,heldItem:{kind:'plate',dishId:'tea'}});
for(let i=0;i<40;i++)staff.update(.25);assert.equal(served,2);assert.equal(staff.world.stations[1].heldItem,null);
console.log('PASS staff: affordable authority-safe hiring, limits/funds, persistent counts, cook→waiter→serve once, stock depletion, closure cleanup, guest no simulation, independent waiter.');
// Shift payroll: 06:00 / 18:00, midnight safe, debt persistent and work paused.
const {shiftBoundaries}=await import('../src/staff.js');
assert.equal(shiftBoundaries(359,360),1);assert.equal(shiftBoundaries(1079,1080),1);assert.equal(shiftBoundaries(1439,0),0);assert.equal(shiftBoundaries(360,361),0);
staff.counts={cook:1,waiter:1};staff.state.coins=500;
assert.deepEqual(staff.payroll(1079,1080),{bill:300,paid:300,debt:0});assert.equal(staff.state.coins,200);
assert.equal(staff.payroll(1080,1081),null);
assert.deepEqual(staff.payroll(359,360),{bill:300,paid:200,debt:100});assert.equal(staff.state.coins,0);
assert.equal(staff.payroll(1079,1080,false),null);assert.equal(staff.salaryDebt,100);
staff.state.coins=120;assert.deepEqual(staff.payroll(361,362),{bill:0,paid:100,debt:0});assert.equal(staff.state.coins,20);
console.log('PASS salary: ₹150 per person per day/night shift, midnight/no duplicates, partial payment/debt, repayment, guest authority.');
