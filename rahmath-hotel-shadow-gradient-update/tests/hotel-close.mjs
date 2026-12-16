import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const code=fs.readFileSync('src/main.js','utf8');
const start=code.indexOf('function closeHotelCustomers(){');
const end=code.indexOf('function executeSupply(',start);
const make=(phase,y)=>{const c={phase,y,mesh:{rotation:{x:.1}},table:{servedMesh:{},dishAnchor:{remove(){}}}};c.table.customer=c;return c;};
const customers=[make('waiting',0),make('eating',3.6),make('entering_door',0),make('climbing_stairs',1.8)];
const bots=[{state:'cooking_dish',held:{},targetTable:{}}];let renders=0;
vm.runInNewContext(code.slice(start,end)+';closeHotelCustomers();',{customers,sousBots:bots,refreshChefHeldVisual(){},renderOrdersUI(){renders++;}});
for(const c of customers){assert.equal(c.table.customer,null);assert.equal(c.table.servedMesh,null);assert.equal(c.phase,c.y>.5?'walking_to_top_stairs':'leaving');}
assert.equal(bots[0].state,'idle');assert.equal(bots[0].held,null);assert.equal(renders,1);
assert.ok(code.includes('if (!supplies.open) return;'));
console.log('PASS: close detaches waiting/eating/arriving customers, routes upstairs guests, clears served dishes/bots and guards new spawns.');
