var Gf=i=>{throw TypeError(i)};var Ys=(i,e,t)=>e.has(i)?Gf("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);function Hf(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const fr={cook:25,waiter:20},ol=2;function Yl(i={}){return Object.fromEntries(["cook","waiter"].map(e=>[e,Math.max(0,Math.min(ol,Math.floor(Number(i[e])||0)))]))}function Vf(i,e,t,n=!0){return n?Object.hasOwn(fr,e)?i[e]>=ol?{ok:!1,reason:"ഈ role-ൽ 2 പേർ ഉണ്ട്"}:t.coins<fr[e]?{ok:!1,reason:"പണം തികയുന്നില്ല"}:(t.coins-=fr[e],i[e]++,{ok:!0}):{ok:!1,reason:"Invalid role"}:{ok:!1,reason:"Host മാത്രം hire ചെയ്യാം"}}class Wf{constructor({scene:e,world:t,state:n,supplies:s,customers:r,createModel:o,move:a,refresh:c,serve:l,robotClaims:h=()=>[],refreshStation:d=()=>{},storage:u=globalThis.localStorage}){Object.assign(this,{scene:e,world:t,state:n,supplies:s,customers:r,createModel:o,move:a,refresh:c,serve:l,robotClaims:h,refreshStation:d,storage:u}),this.actors=[],this.ready=[],this.counts={cook:0,waiter:0},this.sequence=0;try{this.counts=Yl(JSON.parse(u.getItem("rahmath_human_staff_v1"))||{})}catch{}this.syncModels()}save(){try{this.storage.setItem("rahmath_human_staff_v1",JSON.stringify(this.counts))}catch{}}hire(e,t){const n=Vf(this.counts,e,this.state,t);return n.ok&&(this.syncModels(),this.save()),n}syncModels(){const e=new Set;for(const t of["cook","waiter"])for(let n=0;n<this.counts[t];n++){const s=`${t}-${n}`;if(e.add(s),this.actors.some(o=>o.id===s))continue;const r=this.createModel(t);r.position.set(-1+n*1,0,t==="cook"?-1.9:1.2),this.scene.add(r),this.actors.push({id:s,role:t,mesh:r,x:r.position.x,y:0,z:r.position.z,rotY:0,held:null,task:null,route:[],mode:"idle",timer:0})}this.actors=this.actors.filter(t=>e.has(t.id)?!0:(t.mesh.removeFromParent(),!1))}reset(e){e.task=null,e.held=null,e.mode="idle",e.route=[],this.refresh(e)}valid(e){return e&&e.customer.phase==="waiting"&&e.table.customer===e.customer}routeTo(e,t){e.route=[],e.y>.5&&e.route.push([9.35,3.6,1.2],[9.35,0,5.8],[0,0,1]),t.y>.5?(e.z<0&&e.route.push([0,0,-1.4],[0,0,1]),e.route.push([9.35,0,5.8],[9.35,3.6,1.2])):e.z<-.4!=t.z<-.4&&e.route.push([0,0,e.z<-.4?-1.4:1],[0,0,t.z<-.4?-1.4:1]),e.route.push([t.x,t.y||0,t.z])}walk(e,t){if(!e.route.length)return!0;const[n,s,r]=e.route[0];return this.move(e,n,s,r,e.role==="waiter"?3.4:2.9,t)&&e.route.shift(),!e.route.length}update(e,t=!0){var n;if(t){if(!this.supplies.open){if(this.ready.length||this.actors.some(s=>s.task)){this.ready=[];for(const s of this.actors)this.reset(s)}return}this.ready=this.ready.filter(s=>this.valid(s));for(const s of this.actors){if(s.task&&!this.valid(s.task)){this.reset(s);continue}if(s.mode==="idle")if(s.role==="cook"){if(this.ready.length>=4)continue;const r=new Set([...this.robotClaims(),...this.actors.filter(l=>l.task).map(l=>l.task.table),...this.ready.map(l=>l.table)]),o=this.customers.find(l=>l.phase==="waiting"&&!r.has(l.table));if(!o)continue;const a=this.world.stations.filter(l=>["grill","fryer","oven","drink"].includes(l.type)),c=a[Number(s.id.at(-1))%a.length];if(!c)continue;s.task={customer:o,table:o.table,dishId:o.recipe.id},s.mode="to_kitchen",this.routeTo(s,{x:c.x,y:0,z:c.z+1.35})}else{let r=this.ready.shift();if(!r){const o=new Set([...this.robotClaims(),...this.actors.map(c=>{var l;return(l=c.task)==null?void 0:l.table})]),a=this.world.stations.find(c=>{var l;return c.processTimer<=0&&((l=c.heldItem)==null?void 0:l.dishId)&&!this.actors.some(h=>{var d;return((d=h.task)==null?void 0:d.station)===c})&&this.customers.some(h=>h.phase==="waiting"&&h.recipe.id===c.heldItem.dishId&&!o.has(h.table))});if(a){const c=this.customers.find(l=>l.phase==="waiting"&&l.recipe.id===a.heldItem.dishId&&!o.has(l.table));r={customer:c,table:c.table,dishId:c.recipe.id,station:a}}}if(!r)continue;s.task=r,s.mode="pickup",this.routeTo(s,r.station?{x:r.station.x,y:0,z:r.station.z+1.35}:{x:0,y:0,z:-1.6})}else if(s.mode==="to_kitchen")this.walk(s,e)&&(s.mode="cooking",s.timer=6);else if(s.mode==="cooking"){if(s.timer-=e,s.timer<=0){if(!this.supplies.takeRecipe(s.task.customer.recipe)){s.mode="stock_empty",s.timer=2;continue}s.held={kind:"plate",components:[],dishId:s.task.dishId},this.refresh(s),s.mode="to_pass",this.routeTo(s,{x:0,y:0,z:-1.6})}}else if(s.mode==="stock_empty")s.timer-=e,s.timer<=0&&(s.mode="cooking",s.timer=1);else if(s.mode==="to_pass")this.walk(s,e)&&(this.ready.push(s.task),this.reset(s));else if(s.mode==="pickup"){if(this.walk(s,e)){if(s.task.station){const r=s.task.station;if(r.processTimer>0||((n=r.heldItem)==null?void 0:n.dishId)!==s.task.dishId){this.reset(s);continue}r.heldItem=null,this.refreshStation(r)}s.held={kind:"plate",components:[],dishId:s.task.dishId},this.refresh(s),s.mode="delivering",this.routeTo(s,{x:s.task.table.x,y:s.task.table.y||0,z:s.task.table.z-1.35})}}else s.mode==="delivering"&&this.walk(s,e)&&(this.valid(s.task)&&this.serve(s.task.table,s),this.reset(s))}}}takeReady(e){if(e.held||(e.y||0)>.5||Math.hypot(e.x,e.z+1.6)>1.8)return!1;const t=this.ready.find(n=>this.valid(n));return t?(this.ready.splice(this.ready.indexOf(t),1),e.held={kind:"plate",components:[],dishId:t.dishId},this.refresh(e),!0):!1}snapshot(){return{counts:{...this.counts},actors:this.actors.map(e=>({id:e.id,x:e.x,y:e.y,z:e.z,rotY:e.rotY,held:e.held,mode:e.mode}))}}apply(e){if(!(!e||!Array.isArray(e.actors))){this.counts=Yl(e.counts),this.syncModels(),this.ready=[];for(const t of e.actors){const n=this.actors.find(s=>s.id===t.id);!n||![t.x,t.y,t.z,t.rotY].every(Number.isFinite)||(n.x=t.x,n.y=t.y,n.z=t.z,n.rotY=t.rotY,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.y=n.rotY,n.mode=t.mode,JSON.stringify(n.held)!==JSON.stringify(t.held)&&(n.held=t.held,this.refresh(n)))}}}}class Xf{constructor(e,{volume:t=.12,documentRef:n=globalThis.document,audioFactory:s=r=>new Audio(r)}={}){this.doc=n,this.audio=s(e),this.audio.loop=!0,this.audio.preload="none",this.audio.volume=t,this.started=!1,this.unlocked=!1,this.muted=!1,this.pending=!1,this.onGesture=()=>{this.unlocked=!0,this.sync()},this.onVisibility=()=>this.sync(),this.doc.addEventListener("pointerdown",this.onGesture,{passive:!0}),this.doc.addEventListener("keydown",this.onGesture),this.doc.addEventListener("visibilitychange",this.onVisibility)}setStarted(e){this.started=!!e,this.sync()}setMuted(e){this.muted=!!e,this.audio.muted=this.muted,this.sync()}sync(){if(!this.started||!this.unlocked||this.muted||this.doc.hidden){this.audio.pause();return}!this.audio.paused||this.pending||(this.pending=!0,Promise.resolve(this.audio.play()).catch(()=>{}).finally(()=>{this.pending=!1}))}dispose(){this.audio.pause(),this.doc.removeEventListener("pointerdown",this.onGesture),this.doc.removeEventListener("keydown",this.onGesture),this.doc.removeEventListener("visibilitychange",this.onVisibility)}}async function $f(){let i,e;try{const t=await fetch("/wasm/hotel_simulation.wasm");if(!t.ok)throw new Error(`WASM ${t.status}`);({instance:{exports:i}}=await WebAssembly.instantiate(await t.arrayBuffer(),{})),e=new Float64Array(i.memory.buffer,i.buffer_ptr(),16384)}catch(t){console.warn("Rust simulation unavailable; using JavaScript.",t.message)}return{status:i?"Rust/WASM active":"JavaScript fallback",bounds(t,n,s,r){return i?(i.resolve_bounds(t.x,t.y||0,t.z,n,s,+r),t.x=e[0],t.y=e[1],t.z=e[2],!0):!1},steer(t,n,s,r,o,a){if(!i)return null;const c=i.steer(t.x,t.y||0,t.z,n,s,r,o,a);return t.x=e[0],t.y=e[1],t.z=e[2],!c&&e[4]&&(t.rotY=e[3]),!!c},traffic(t,n){if(!i||t.length>5461)return!1;for(let s=0;s<t.length;s++){const r=t[s],o=s*3;e[o]=r.x,e[o+1]=r.dir,e[o+2]=r.speed}i.traffic(t.length,n);for(let s=0;s<t.length;s++)t[s].x=e[s*3],t[s].mesh.position.x=e[s*3];return!0},particles(t,n){if(!i||t.length>2340)return!1;for(let s=0;s<t.length;s++){const r=t[s],o=s*7;e[o]=r.life,e[o+1]=r.mesh.position.x,e[o+2]=r.mesh.position.y,e[o+3]=r.mesh.position.z,e[o+4]=r.vx,e[o+5]=r.vy,e[o+6]=r.vz}i.particles(t.length,n);for(let s=0;s<t.length;s++){const r=t[s],o=s*7;r.life=e[o],r.mesh.position.set(e[o+1],e[o+2],e[o+3])}return!0}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const al="170",jf=0,ql=1,Yf=2,zd=1,Fd=2,Qn=3,ii=0,Jt=1,pn=2,yi=0,xs=1,Kl=2,Jl=3,Zl=4,qf=5,Oi=100,Kf=101,Jf=102,Zf=103,Qf=104,ep=200,tp=201,np=202,ip=203,Qa=204,ec=205,sp=206,rp=207,op=208,ap=209,cp=210,lp=211,hp=212,dp=213,up=214,tc=0,nc=1,ic=2,bs=3,sc=4,rc=5,oc=6,ac=7,Bd=0,fp=1,pp=2,Mi=0,mp=1,gp=2,_p=3,Gd=4,xp=5,vp=6,yp=7,Hd=300,Es=301,Ts=302,cc=303,lc=304,Bo=306,Ao=1e3,Bi=1001,hc=1002,mn=1003,Mp=1004,Fr=1005,Fn=1006,ta=1007,Gi=1008,si=1009,Vd=1010,Wd=1011,Mr=1012,cl=1013,Wi=1014,Bn=1015,wr=1016,ll=1017,hl=1018,Cs=1020,Xd=35902,$d=1021,jd=1022,kn=1023,Yd=1024,qd=1025,vs=1026,ws=1027,dl=1028,ul=1029,Kd=1030,fl=1031,pl=1033,go=33776,_o=33777,xo=33778,vo=33779,dc=35840,uc=35841,fc=35842,pc=35843,mc=36196,gc=37492,_c=37496,xc=37808,vc=37809,yc=37810,Mc=37811,Sc=37812,bc=37813,Ec=37814,Tc=37815,Cc=37816,wc=37817,Ac=37818,Rc=37819,Pc=37820,Ic=37821,yo=36492,Lc=36494,Dc=36495,Jd=36283,kc=36284,Uc=36285,Nc=36286,Sp=3200,bp=3201,Zd=0,Ep=1,_i="",Vt="srgb",Ns="srgb-linear",Go="linear",ft="srgb",es=7680,Ql=519,Tp=512,Cp=513,wp=514,Qd=515,Ap=516,Rp=517,Pp=518,Ip=519,eh=35044,Lp=35048,th="300 es",ti=2e3,Ro=2001;class Os{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nh=1234567;const pr=Math.PI/180,Sr=180/Math.PI;function zs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function ml(i,e){return(i%e+e)%e}function Dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function kp(i,e,t){return i!==e?(t-i)/(e-i):0}function mr(i,e,t){return(1-t)*i+t*e}function Up(i,e,t,n){return mr(i,e,1-Math.exp(-t*n))}function Np(i,e=1){return e-Math.abs(ml(i,e*2)-e)}function Op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bp(i,e){return i+Math.random()*(e-i)}function Gp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(nh=i);let e=nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(i){return i*pr}function Wp(i){return i*Sr}function Xp(i){return(i&i-1)===0&&i!==0}function $p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const xt={DEG2RAD:pr,RAD2DEG:Sr,generateUUID:zs,clamp:Gt,euclideanModulo:ml,mapLinear:Dp,inverseLerp:kp,lerp:mr,damp:Up,pingpong:Np,smoothstep:Op,smootherstep:zp,randInt:Fp,randFloat:Bp,randFloatSpread:Gp,seededRandom:Hp,degToRad:Vp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:$p,floorPowerOfTwo:jp,setQuaternionFromProperEuler:Yp,normalize:tn,denormalize:gs};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,s,r,o,a,c,l){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],b=s[1],S=s[4],x=s[7],P=s[2],y=s[5],w=s[8];return r[0]=o*_+a*b+c*P,r[3]=o*g+a*S+c*y,r[6]=o*p+a*x+c*w,r[1]=l*_+h*b+d*P,r[4]=l*g+h*S+d*y,r[7]=l*p+h*x+d*w,r[2]=u*_+f*b+m*P,r[5]=u*g+f*S+m*y,r[8]=u*p+f*x+m*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(na.makeScale(e,t)),this}rotate(e){return this.premultiply(na.makeRotation(-e)),this}translate(e,t){return this.premultiply(na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const na=new Ve;function eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){const i=Po("canvas");return i.style.display="block",i}const ih={};function cr(i){i in ih||(ih[i]=!0,console.warn(i))}function Kp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const it={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Go:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const sh=[.64,.33,.3,.6,.15,.06],rh=[.2126,.7152,.0722],oh=[.3127,.329],ah=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Ns]:{primaries:sh,whitePoint:oh,transfer:Go,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:rh,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:sh,whitePoint:oh,transfer:ft,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:rh,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});let ts;class Qp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=Po("canvas")),ts.width=e.width,ts.height=e.height;const n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Po("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let em=0;class tu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ia(s[o].image)):r.push(ia(s[o]))}else r=ia(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tm=0;class Zt extends Os{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=Bi,s=Bi,r=Fn,o=Gi,a=kn,c=si,l=Zt.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=zs(),this.name="",this.source=new tu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ao:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ao:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Hd;Zt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,s=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,x=(f+1)/2,P=(p+1)/2,y=(h+u)/4,w=(d+_)/4,C=(m+g)/4;return S>x&&S>P?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=w/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=w/r,s=C/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nm extends Os{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new tu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends nm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nu extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class im extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ar{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(d!==_||c!==u||l!==f||h!==m){let g=1-a;const p=c*u+l*f+h*m+d*_,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const P=Math.sqrt(S),y=Math.atan2(P,p*b);g=Math.sin(g*y)/P,a=Math.sin(a*y)/P}const x=a*b;if(c=c*g+u*x,l=l*g+f*x,h=h*g+m*x,d=d*g+_*x,g===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-a*f,e[t+2]=l*m+h*f+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new L,lh=new Ar;class Yi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Gr.subVectors(this.max,qs),ns.subVectors(e.a,qs),is.subVectors(e.b,qs),ss.subVectors(e.c,qs),hi.subVectors(is,ns),di.subVectors(ss,is),Ri.subVectors(ns,ss);let t=[0,-hi.z,hi.y,0,-di.z,di.y,0,-Ri.z,Ri.y,hi.z,0,-hi.x,di.z,0,-di.x,Ri.z,0,-Ri.x,-hi.y,hi.x,0,-di.y,di.x,0,-Ri.y,Ri.x,0];return!ra(t,ns,is,ss,Gr)||(t=[1,0,0,0,1,0,0,0,1],!ra(t,ns,is,ss,Gr))?!1:(Hr.crossVectors(hi,di),t=[Hr.x,Hr.y,Hr.z],ra(t,ns,is,ss,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const jn=[new L,new L,new L,new L,new L,new L,new L,new L],Pn=new L,Br=new Yi,ns=new L,is=new L,ss=new L,hi=new L,di=new L,Ri=new L,qs=new L,Gr=new L,Hr=new L,Pi=new L;function ra(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);const a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const sm=new Yi,Ks=new L,oa=new L;class Fs{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);const t=Ks.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(oa)),this.expandByPoint(Ks.copy(e.center).sub(oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new L,aa=new L,Vr=new L,ui=new L,ca=new L,Wr=new L,la=new L;class gl{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){aa.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(aa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Vr),a=ui.dot(this.direction),c=-ui.dot(Vr),l=ui.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(aa).addScaledVector(Vr,u),f}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,r){ca.subVectors(t,e),Wr.subVectors(n,e),la.crossVectors(ca,Wr);let o=this.direction.dot(la),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);const c=a*this.direction.dot(Wr.crossVectors(ui,Wr));if(c<0)return null;const l=a*this.direction.dot(ca.cross(ui));if(l<0||c+l>o)return null;const h=-a*ui.dot(la);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,s,r,o,a,c,l,h,d,u,f,m,_,g){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,u,f,m,_,g)}set(e,t,n,s,r,o,a,c,l,h,d,u,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*h,f=o*d,m=a*h,_=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,m=l*h,_=l*d;t[0]=u+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,m=l*h,_=l*d;t[0]=u-_*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*h,f=o*d,m=a*h,_=a*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rm,e,om)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),fi.crossVectors(n,dn),fi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),fi.crossVectors(n,dn)),fi.normalize(),Xr.crossVectors(dn,fi),s[0]=fi.x,s[4]=Xr.x,s[8]=dn.x,s[1]=fi.y,s[5]=Xr.y,s[9]=dn.y,s[2]=fi.z,s[6]=Xr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],S=n[7],x=n[11],P=n[15],y=s[0],w=s[4],C=s[8],E=s[12],v=s[1],I=s[5],z=s[9],B=s[13],Y=s[2],J=s[6],$=s[10],ee=s[14],X=s[3],le=s[7],_e=s[11],Ee=s[15];return r[0]=o*y+a*v+c*Y+l*X,r[4]=o*w+a*I+c*J+l*le,r[8]=o*C+a*z+c*$+l*_e,r[12]=o*E+a*B+c*ee+l*Ee,r[1]=h*y+d*v+u*Y+f*X,r[5]=h*w+d*I+u*J+f*le,r[9]=h*C+d*z+u*$+f*_e,r[13]=h*E+d*B+u*ee+f*Ee,r[2]=m*y+_*v+g*Y+p*X,r[6]=m*w+_*I+g*J+p*le,r[10]=m*C+_*z+g*$+p*_e,r[14]=m*E+_*B+g*ee+p*Ee,r[3]=b*y+S*v+x*Y+P*X,r[7]=b*w+S*I+x*J+P*le,r[11]=b*C+S*z+x*$+P*_e,r[15]=b*E+S*B+x*ee+P*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+_*(+t*c*f-t*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+g*(+t*l*d-t*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*d+t*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],b=d*g*l-_*u*l+_*c*f-a*g*f-d*c*p+a*u*p,S=m*u*l-h*g*l-m*c*f+o*g*f+h*c*p-o*u*p,x=h*_*l-m*d*l+m*a*f-o*_*f-h*a*p+o*d*p,P=m*d*c-h*_*c-m*a*u+o*_*u+h*a*g-o*d*g,y=t*b+n*S+s*x+r*P;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return e[0]=b*w,e[1]=(_*u*r-d*g*r-_*s*f+n*g*f+d*s*p-n*u*p)*w,e[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*w,e[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*w,e[4]=S*w,e[5]=(h*g*r-m*u*r+m*s*f-t*g*f-h*s*p+t*u*p)*w,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*w,e[7]=(o*u*r-h*c*r+h*s*l-t*u*l-o*s*f+t*c*f)*w,e[8]=x*w,e[9]=(m*d*r-h*_*r-m*n*f+t*_*f+h*n*p-t*d*p)*w,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*d*r-h*n*l+t*d*l+o*n*f-t*a*f)*w,e[12]=P*w,e[13]=(h*_*s-m*d*s+m*n*u-t*_*u-h*n*g+t*d*g)*w,e[14]=(m*a*s-o*_*s-m*n*c+t*_*c+o*n*g-t*a*g)*w,e[15]=(o*d*s-h*a*s+h*n*c-t*d*c-o*n*u+t*a*u)*w,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,_=o*h,g=o*d,p=a*d,b=c*l,S=c*h,x=c*d,P=n.x,y=n.y,w=n.z;return s[0]=(1-(_+p))*P,s[1]=(f+x)*P,s[2]=(m-S)*P,s[3]=0,s[4]=(f-x)*y,s[5]=(1-(u+p))*y,s[6]=(g+b)*y,s[7]=0,s[8]=(m+S)*w,s[9]=(g-b)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=rs.set(s[0],s[1],s[2]).length();const o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);const l=1/r,h=1/o,d=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ti){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let f,m;if(a===ti)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ro)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ti){const c=this.elements,l=1/(t-e),h=1/(n-s),d=1/(o-r),u=(t+e)*l,f=(n+s)*h;let m,_;if(a===ti)m=(o+r)*d,_=-2*d;else if(a===Ro)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rs=new L,In=new dt,rm=new L(0,0,0),om=new L(1,1,1),fi=new L,Xr=new L,dn=new L,hh=new dt,dh=new Ar;class Hn{constructor(e=0,t=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class _l{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let am=0;const uh=new L,os=new Ar,qn=new dt,$r=new L,Js=new L,cm=new L,lm=new Ar,fh=new L(1,0,0),ph=new L(0,1,0),mh=new L(0,0,1),gh={type:"added"},hm={type:"removed"},as={type:"childadded",child:null},ha={type:"childremoved",child:null};class kt extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new L,t=new Hn,n=new Ar,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ve}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Js,$r,this.up):qn.lookAt($r,Js,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(qn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),as.child=e,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hm),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}kt.DEFAULT_UP=new L(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new L,Kn=new L,da=new L,Jn=new L,cs=new L,ls=new L,_h=new L,ua=new L,fa=new L,pa=new L,ma=new pt,ga=new pt,_a=new pt;class Dn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),Kn.subVectors(n,t),da.subVectors(e,t);const o=Ln.dot(Ln),a=Ln.dot(Kn),c=Ln.dot(da),l=Kn.dot(Kn),h=Kn.dot(da),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ma.setScalar(0),ga.setScalar(0),_a.setScalar(0),ma.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,n),_a.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ma,r.x),o.addScaledVector(ga,r.y),o.addScaledVector(_a,r.z),o}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),Kn.subVectors(e,t),Ln.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Ln.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;cs.subVectors(s,n),ls.subVectors(r,n),ua.subVectors(e,n);const c=cs.dot(ua),l=ls.dot(ua);if(c<=0&&l<=0)return t.copy(n);fa.subVectors(e,s);const h=cs.dot(fa),d=ls.dot(fa);if(h>=0&&d<=h)return t.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(cs,o);pa.subVectors(e,r);const f=cs.dot(pa),m=ls.dot(pa);if(m>=0&&f<=m)return t.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ls,a);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return _h.subVectors(r,s),a=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(_h,a);const p=1/(g+_+u);return o=_*p,a=u*p,t.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function xa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=ml(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xa(o,r,e+1/3),this.g=xa(o,r,e),this.b=xa(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return it.fromWorkingColorSpace($t.copy(this),e),Math.round(Gt($t.r*255,0,255))*65536+Math.round(Gt($t.g*255,0,255))*256+Math.round(Gt($t.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace($t.copy(this),t);const n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Vt){it.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,s=$t.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(jr);const n=mr(pi.h,jr.h,t),s=mr(pi.s,jr.s,t),r=mr(pi.l,jr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Ne;Ne.NAMES=iu;let dm=0;class Bs extends Os{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=zs(),this.name="",this.blending=xs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=ec,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends Bs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new L,Yr=new de;class bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}}class su extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ru extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let um=0;const vn=new dt,va=new kt,hs=new L,un=new Yi,Zs=new Yi,Ft=new L;class Ht extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?ru:su)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(un.min,Zs.min),un.expandByPoint(Ft),Ft.addVectors(un.max,Zs.max),un.expandByPoint(Ft)):(un.expandByPoint(Zs.min),un.expandByPoint(Zs.max))}un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ft.fromBufferAttribute(a,l),c&&(hs.fromBufferAttribute(e,l),Ft.add(hs)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;const l=new L,h=new L,d=new L,u=new de,f=new de,m=new de,_=new L,g=new L;function p(C,E,v){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(I),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[C].add(_),a[E].add(_),a[v].add(_),c[C].add(g),c[E].add(g),c[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,E=b.length;C<E;++C){const v=b[C],I=v.start,z=v.count;for(let B=I,Y=I+z;B<Y;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const S=new L,x=new L,P=new L,y=new L;function w(C){P.fromBufferAttribute(s,C),y.copy(P);const E=a[C];S.copy(E),S.sub(P.multiplyScalar(P.dot(E))).normalize(),x.crossVectors(y,E);const I=x.dot(c[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,I)}for(let C=0,E=b.length;C<E;++C){const v=b[C],I=v.start,z=v.count;for(let B=I,Y=I+z;B<Y;B+=3)w(e.getX(B+0)),w(e.getX(B+1)),w(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new bn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xh=new dt,Ii=new gl,qr=new Fs,vh=new L,Kr=new L,Jr=new L,Zr=new L,ya=new L,Qr=new L,yh=new L,eo=new L;class D extends kt{constructor(e=new Ht,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(ya.fromBufferAttribute(d,e),o?Qr.addScaledVector(ya,h):Qr.addScaledVector(ya.sub(t),h))}t.add(Qr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(qr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(qr,vh)===null||Ii.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(xh.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,P=S;x<P;x+=3){const y=a.getX(x),w=a.getX(x+1),C=a.getX(x+2);s=to(this,p,e,n,l,h,d,y,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const b=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=to(this,o,e,n,l,h,d,b,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,P=S;x<P;x+=3){const y=x,w=x+1,C=x+2;s=to(this,p,e,n,l,h,d,y,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const b=g,S=g+1,x=g+2;s=to(this,o,e,n,l,h,d,b,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function fm(i,e,t,n,s,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ii,a),c===null)return null;eo.copy(a),eo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(eo);return l<t.near||l>t.far?null:{distance:l,point:eo.clone(),object:i}}function to(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Kr),i.getVertexPosition(c,Jr),i.getVertexPosition(l,Zr);const h=fm(i,e,t,n,Kr,Jr,Zr,yh);if(h){const d=new L;Dn.getBarycoord(yh,Kr,Jr,Zr,d),s&&(h.uv=Dn.getInterpolatedAttribute(s,a,c,l,d,new de)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,a,c,l,d,new de)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};Dn.getNormal(Kr,Jr,Zr,u.normal),h.face=u,h.barycoord=d}return h}class ge extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function m(_,g,p,b,S,x,P,y,w,C,E){const v=x/w,I=P/C,z=x/2,B=P/2,Y=y/2,J=w+1,$=C+1;let ee=0,X=0;const le=new L;for(let _e=0;_e<$;_e++){const Ee=_e*I-B;for(let Xe=0;Xe<J;Xe++){const ot=Xe*v-z;le[_]=ot*b,le[g]=Ee*S,le[p]=Y,l.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[p]=y>0?1:-1,h.push(le.x,le.y,le.z),d.push(Xe/w),d.push(1-_e/C),ee+=1}}for(let _e=0;_e<C;_e++)for(let Ee=0;Ee<w;Ee++){const Xe=u+Ee+J*_e,ot=u+Ee+J*(_e+1),q=u+(Ee+1)+J*(_e+1),ie=u+(Ee+1)+J*_e;c.push(Xe,ot,ie),c.push(ot,q,ie),X+=6}a.addGroup(f,X,E),f+=X,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ge(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function As(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function nn(i){const e={};for(let t=0;t<i.length;t++){const n=As(i[t]);for(const s in n)e[s]=n[s]}return e}function pm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const mm={clone:As,merge:nn};var gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends Bs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class au extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new L,Mh=new de,Sh=new de;class fn extends au{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,Sh),t.subVectors(Sh,Mh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ds=-90,us=1;class xm extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(ds,us,e,t);s.layers=this.layers,this.add(s);const r=new fn(ds,us,e,t);r.layers=this.layers,this.add(r);const o=new fn(ds,us,e,t);o.layers=this.layers,this.add(o);const a=new fn(ds,us,e,t);a.layers=this.layers,this.add(a);const c=new fn(ds,us,e,t);c.layers=this.layers,this.add(c);const l=new fn(ds,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class cu extends Zt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vm extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ge(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:yi});r.uniforms.tEquirect.value=t;const o=new D(s,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Fn),new xm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ma=new L,ym=new L,Mm=new Ve;class gi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ma.subVectors(n,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mm.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Fs,no=new L;class xl{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],b=s[13],S=s[14],x=s[15];if(n[0].setComponents(c-r,u-l,g-f,x-p).normalize(),n[1].setComponents(c+r,u+l,g+f,x+p).normalize(),n[2].setComponents(c+o,u+h,g+m,x+b).normalize(),n[3].setComponents(c-o,u-h,g-m,x-b).normalize(),n[4].setComponents(c-a,u-d,g-_,x-S).normalize(),t===ti)n[5].setComponents(c+a,u+d,g+_,x+S).normalize();else if(t===Ro)n[5].setComponents(a,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(no.x=s.normal.x>0?e.max.x:e.min.x,no.y=s.normal.y>0?e.max.y:e.min.y,no.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sm(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class rn extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,u=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const b=p*u-o;for(let S=0;S<l;S++){const x=S*d-r;m.push(x,-b,0),_.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const S=b+l*p,x=b+l*(p+1),P=b+1+l*(p+1),y=b+1+l*p;f.push(S,x,y),f.push(x,P,y)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$m=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ym=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,m0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,M0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,S0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_g=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ng=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,e_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:bm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:Cm,alphatest_fragment:wm,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:km,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Om,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:Gm,color_fragment:Hm,color_pars_fragment:Vm,color_pars_vertex:Wm,color_vertex:Xm,common:$m,cube_uv_reflection_fragment:jm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:qm,displacementmap_vertex:Km,emissivemap_fragment:Jm,emissivemap_pars_fragment:Zm,colorspace_fragment:Qm,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:c0,fog_pars_fragment:l0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:d0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:_0,lights_phong_fragment:x0,lights_phong_pars_fragment:v0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:S0,lights_fragment_maps:b0,lights_fragment_end:E0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:P0,map_particle_fragment:I0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:k0,morphinstance_vertex:U0,morphcolor_vertex:N0,morphnormal_vertex:O0,morphtarget_pars_vertex:z0,morphtarget_vertex:F0,normal_fragment_begin:B0,normal_fragment_maps:G0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:q0,opaque_fragment:K0,packing:J0,premultiplied_alpha_fragment:Z0,project_vertex:Q0,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:hg,skinnormal_vertex:dg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:_g,uv_pars_fragment:xg,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:Sg,background_frag:bg,backgroundCube_vert:Eg,backgroundCube_frag:Tg,cube_vert:Cg,cube_frag:wg,depth_vert:Ag,depth_frag:Rg,distanceRGBA_vert:Pg,distanceRGBA_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:kg,linedashed_frag:Ug,meshbasic_vert:Ng,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Fg,meshmatcap_vert:Bg,meshmatcap_frag:Gg,meshnormal_vert:Hg,meshnormal_frag:Vg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:$g,meshphysical_frag:jg,meshtoon_vert:Yg,meshtoon_frag:qg,points_vert:Kg,points_frag:Jg,shadow_vert:Zg,shadow_frag:Qg,sprite_vert:e_,sprite_frag:t_},ae={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},On={basic:{uniforms:nn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:nn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:nn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:nn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:nn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:nn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:nn([ae.points,ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:nn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:nn([ae.common,ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:nn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:nn([ae.sprite,ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:nn([ae.common,ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:nn([ae.lights,ae.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};On.physical={uniforms:nn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const io={r:0,b:0,g:0},Di=new Hn,n_=new dt;function i_(i,e,t,n,s,r,o){const a=new Ne(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function _(b){let S=!1;const x=m(b);x===null?p(a,c):x&&x.isColor&&(p(x,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,S){const x=m(S);x&&(x.isCubeTexture||x.mapping===Bo)?(h===void 0&&(h=new D(new ge(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:As(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(S.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Di)),h.material.toneMapped=it.getTransfer(x.colorSpace)!==ft,(d!==x||u!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new D(new rn(2,2),new Ti({name:"BackgroundMaterial",uniforms:As(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,S){b.getRGB(io,ou(i)),n.buffers.color.setClear(io.r,io.g,io.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:g}}function s_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(v,I,z,B,Y){let J=!1;const $=d(B,z,I);r!==$&&(r=$,l(r.object)),J=f(v,B,z,Y),J&&m(v,B,z,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,x(v,I,z,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,I,z){const B=z.wireframe===!0;let Y=n[v.id];Y===void 0&&(Y={},n[v.id]=Y);let J=Y[I.id];J===void 0&&(J={},Y[I.id]=J);let $=J[B];return $===void 0&&($=u(c()),J[B]=$),$}function u(v){const I=[],z=[],B=[];for(let Y=0;Y<t;Y++)I[Y]=0,z[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,I,z,B){const Y=r.attributes,J=I.attributes;let $=0;const ee=z.getAttributes();for(const X in ee)if(ee[X].location>=0){const _e=Y[X];let Ee=J[X];if(Ee===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Ee=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Ee=v.instanceColor)),_e===void 0||_e.attribute!==Ee||Ee&&_e.data!==Ee.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function m(v,I,z,B){const Y={},J=I.attributes;let $=0;const ee=z.getAttributes();for(const X in ee)if(ee[X].location>=0){let _e=J[X];_e===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor));const Ee={};Ee.attribute=_e,_e&&_e.data&&(Ee.data=_e.data),Y[X]=Ee,$++}r.attributes=Y,r.attributesNum=$,r.index=B}function _(){const v=r.newAttributes;for(let I=0,z=v.length;I<z;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){const z=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;z[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),Y[v]!==I&&(i.vertexAttribDivisor(v,I),Y[v]=I)}function b(){const v=r.newAttributes,I=r.enabledAttributes;for(let z=0,B=I.length;z<B;z++)I[z]!==v[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function S(v,I,z,B,Y,J,$){$===!0?i.vertexAttribIPointer(v,I,z,Y,J):i.vertexAttribPointer(v,I,z,B,Y,J)}function x(v,I,z,B){_();const Y=B.attributes,J=z.getAttributes(),$=I.defaultAttributeValues;for(const ee in J){const X=J[ee];if(X.location>=0){let le=Y[ee];if(le===void 0&&(ee==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),ee==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),le!==void 0){const _e=le.normalized,Ee=le.itemSize,Xe=e.get(le);if(Xe===void 0)continue;const ot=Xe.buffer,q=Xe.type,ie=Xe.bytesPerElement,ne=q===i.INT||q===i.UNSIGNED_INT||le.gpuType===cl;if(le.isInterleavedBufferAttribute){const oe=le.data,Ie=oe.stride,ze=le.offset;if(oe.isInstancedInterleavedBuffer){for(let Ye=0;Ye<X.locationSize;Ye++)p(X.location+Ye,oe.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ye=0;Ye<X.locationSize;Ye++)g(X.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ye=0;Ye<X.locationSize;Ye++)S(X.location+Ye,Ee/X.locationSize,q,_e,Ie*ie,(ze+Ee/X.locationSize*Ye)*ie,ne)}else{if(le.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)p(X.location+oe,le.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let oe=0;oe<X.locationSize;oe++)g(X.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let oe=0;oe<X.locationSize;oe++)S(X.location+oe,Ee/X.locationSize,q,_e,Ee*ie,Ee/X.locationSize*oe*ie,ne)}}else if($!==void 0){const _e=$[ee];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(X.location,_e);break;case 3:i.vertexAttrib3fv(X.location,_e);break;case 4:i.vertexAttrib4fv(X.location,_e);break;default:i.vertexAttrib1fv(X.location,_e)}}}}b()}function P(){C();for(const v in n){const I=n[v];for(const z in I){const B=I[z];for(const Y in B)h(B[Y].object),delete B[Y];delete I[z]}delete n[v]}}function y(v){if(n[v.id]===void 0)return;const I=n[v.id];for(const z in I){const B=I[z];for(const Y in B)h(B[Y].object),delete B[Y];delete I[z]}delete n[v.id]}function w(v){for(const I in n){const z=n[I];if(z[v.id]===void 0)continue;const B=z[v.id];for(const Y in B)h(B[Y].object),delete B[Y];delete z[v.id]}}function C(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function r_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==kn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==si&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Bn&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:P,maxSamples:y}}function a_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new gi,a=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const b=r?0:n,S=b*4;let x=p.clippingState||null;c.value=x,x=h(m,u,S,f);for(let P=0;P!==S;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,x=f;S!==_;++S,x+=4)o.copy(d[S]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function c_(i){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=Es:a===lc&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===cc||a===lc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new vm(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class hu extends au{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const _s=4,bh=[.125,.215,.35,.446,.526,.582],zi=20,Sa=new hu,Eh=new Ne;let ba=null,Ea=0,Ta=0,Ca=!1;const Ni=(1+Math.sqrt(5))/2,fs=1/Ni,Th=[new L(-Ni,fs,0),new L(Ni,fs,0),new L(-fs,0,Ni),new L(fs,0,Ni),new L(0,Ni,-fs),new L(0,Ni,fs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Oc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,Ea,Ta),this._renderer.xr.enabled=Ca,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:wr,format:kn,colorSpace:Ns,depthBuffer:!1},s=Ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=h_(r,e,t)}return s}_compileMaterial(e){const t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,n,s){const a=new fn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Eh),h.toneMapping=Mi,h.autoClear=!1;const f=new Ut({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new D(new ge,f);let _=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(Eh),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const S=this._cubeSize;so(s,b*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Es||e.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new D(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;so(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Sa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Th[(s-r-1)%Th.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new D(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);const p=[];let b=0;for(let w=0;w<zi;++w){const C=w/_,E=Math.exp(-C*C/2);p.push(E),w===0?b+=E:w<g&&(b+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-n;const x=this._sizeLods[s],P=3*x*(s>S-_s?s-S+_s:0),y=4*(this._cubeSize-x);so(t,P,y,3*x,2*x),c.setRenderTarget(t),c.render(d,Sa)}}function l_(i){const e=[],t=[],n=[];let s=i;const r=i-_s+1+bh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-_s?c=bh[o-i+_s-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),S=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let y=0;y<f;y++){const w=y%3*2/3-1,C=y>2?0:-1,E=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(E,_*m*y),S.set(u,g*m*y);const v=[y,y,y,y,y,y];x.set(v,p*m*y)}const P=new Ht;P.setAttribute("position",new bn(b,_)),P.setAttribute("uv",new bn(S,g)),P.setAttribute("faceIndex",new bn(x,p)),e.push(P),s>_s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ch(i,e,t){const n=new Xi(i,e,t);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function h_(i,e,t){const n=new Float32Array(zi),s=new L(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function wh(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Ah(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function vl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function d_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===cc||c===lc,h=c===Es||c===Ts;if(l||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Oc(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Oc(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function u_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)e.update(u[m],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],i.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let S=0,x=b.length;S<x;S+=3){const P=b[S+0],y=b[S+1],w=b[S+2];u.push(P,y,y,w,w,P)}}else if(m!==void 0){const b=m.array;_=m.version;for(let S=0,x=b.length/3-1;S<x;S+=3){const P=S+0,y=S+1,w=S+2;u.push(P,y,y,w,w,P)}}else return;const g=new(eu(u)?ru:su)(u,1);g.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function p_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function m_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,e,t){const n=new WeakMap,s=new pt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let P=a.attributes.position.count*x,y=1;P>e.maxTextureSize&&(y=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const w=new Float32Array(P*y*4*d),C=new nu(w,P,y,d);C.type=Bn,C.needsUpdate=!0;const E=x*4;for(let I=0;I<d;I++){const z=p[I],B=b[I],Y=S[I],J=P*y*4*I;for(let $=0;$<z.count;$++){const ee=$*E;m===!0&&(s.fromBufferAttribute(z,$),w[J+ee+0]=s.x,w[J+ee+1]=s.y,w[J+ee+2]=s.z,w[J+ee+3]=0),_===!0&&(s.fromBufferAttribute(B,$),w[J+ee+4]=s.x,w[J+ee+5]=s.y,w[J+ee+6]=s.z,w[J+ee+7]=0),g===!0&&(s.fromBufferAttribute(Y,$),w[J+ee+8]=s.x,w[J+ee+9]=s.y,w[J+ee+10]=s.z,w[J+ee+11]=Y.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new de(P,y)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function __(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class du extends Zt{constructor(e,t,n,s,r,o,a,c,l,h=vs){if(h!==vs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Wi),n===void 0&&h===ws&&(n=Cs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const uu=new Zt,Rh=new du(1,1),fu=new nu,pu=new im,mu=new cu,Ph=[],Ih=[],Lh=new Float32Array(16),Dh=new Float32Array(9),kh=new Float32Array(4);function Gs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ho(i,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function M_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function S_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),zt(t,n)}}function b_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),zt(t,n)}}function E_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),zt(t,n)}}function T_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function w_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function R_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function L_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function D_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=Qd,r=Rh):r=uu,t.setTexture2D(e||r,s)}function k_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pu,s)}function U_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mu,s)}function N_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fu,s)}function O_(i){switch(i){case 5126:return x_;case 35664:return v_;case 35665:return y_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return C_;case 35668:case 35672:return w_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}function z_(i,e){i.uniform1fv(this.addr,e)}function F_(i,e){const t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function B_(i,e){const t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function G_(i,e){const t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function H_(i,e){const t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V_(i,e){const t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W_(i,e){const t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function $_(i,e){i.uniform2iv(this.addr,e)}function j_(i,e){i.uniform3iv(this.addr,e)}function Y_(i,e){i.uniform4iv(this.addr,e)}function q_(i,e){i.uniform1uiv(this.addr,e)}function K_(i,e){i.uniform2uiv(this.addr,e)}function J_(i,e){i.uniform3uiv(this.addr,e)}function Z_(i,e){i.uniform4uiv(this.addr,e)}function Q_(i,e,t){const n=this.cache,s=e.length,r=Ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||uu,r[o])}function ex(i,e,t){const n=this.cache,s=e.length,r=Ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pu,r[o])}function tx(i,e,t){const n=this.cache,s=e.length,r=Ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mu,r[o])}function nx(i,e,t){const n=this.cache,s=e.length,r=Ho(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fu,r[o])}function ix(i){switch(i){case 5126:return z_;case 35664:return F_;case 35665:return B_;case 35666:return G_;case 35674:return H_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return $_;case 35668:case 35672:return j_;case 35669:case 35673:return Y_;case 5125:return q_;case 36294:return K_;case 36295:return J_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}class sx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O_(t.type)}}class rx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}}class ox{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function Uh(i,e){i.seq.push(e),i.map[e.id]=e}function ax(i,e,t){const n=i.name,s=n.length;for(wa.lastIndex=0;;){const r=wa.exec(n),o=wa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Uh(t,l===void 0?new sx(a,i,e):new rx(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new ox(a),Uh(t,d)),t=d}}}class Mo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ax(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Nh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cx=37297;let lx=0;function hx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Oh=new Ve;function dx(i){it._getMatrix(Oh,it.workingColorSpace,i);const e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Go:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+hx(i.getShaderSource(e),o)}else return s}function ux(i,e){const t=dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,e){let t;switch(e){case mp:t="Linear";break;case gp:t="Reinhard";break;case _p:t="Cineon";break;case Gd:t="ACESFilmic";break;case vp:t="AgX";break;case yp:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ro=new L;function px(){it.getLuminanceCoefficients(ro);const i=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function gx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _x(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lr(i){return i!==""}function Fh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(xx,yx)}const vx=new Map;function yx(i,e){let t=je[e];if(t===void 0){const n=vx.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(Mx,Sx)}function Sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Ts:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ts:e="ENVMAP_MODE_REFRACTION";break}return e}function Cx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bd:e="ENVMAP_BLENDING_MULTIPLY";break;case fp:e="ENVMAP_BLENDING_MIX";break;case pp:e="ENVMAP_BLENDING_ADD";break}return e}function wx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ax(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=bx(t),l=Ex(t),h=Tx(t),d=Cx(t),u=wx(t),f=mx(t),m=gx(r),_=s.createProgram();let g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(lr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(g=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?je.tonemapping_pars_fragment:"",t.toneMapping!==Mi?fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),o=zc(o),o=Fh(o,t),o=Bh(o,t),a=zc(a),a=Fh(a,t),a=Bh(a,t),o=Gh(o),a=Gh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=b+g+o,x=b+p+a,P=Nh(s,s.VERTEX_SHADER,S),y=Nh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,P),s.attachShader(_,y),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(P).trim(),Y=s.getShaderInfoLog(y).trim();let J=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,y);else{const ee=zh(s,P,"vertex"),X=zh(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+ee+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||Y==="")&&($=!1);$&&(I.diagnostics={runnable:J,programLog:z,vertexShader:{log:B,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(P),s.deleteShader(y),C=new Mo(s,_),E=_x(s,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,cx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=y,this}let Rx=0;class Px{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ix(e),t.set(e,n)),n}}class Ix{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}}function Lx(i,e,t,n,s,r,o){const a=new _l,c=new Px,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,v,I,z,B){const Y=z.fog,J=B.geometry,$=E.isMeshStandardMaterial?z.environment:null,ee=(E.isMeshStandardMaterial?t:e).get(E.envMap||$),X=ee&&ee.mapping===Bo?ee.image.height:null,le=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const _e=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ee=_e!==void 0?_e.length:0;let Xe=0;J.morphAttributes.position!==void 0&&(Xe=1),J.morphAttributes.normal!==void 0&&(Xe=2),J.morphAttributes.color!==void 0&&(Xe=3);let ot,q,ie,ne;if(le){const ut=On[le];ot=ut.vertexShader,q=ut.fragmentShader}else ot=E.vertexShader,q=E.fragmentShader,c.update(E),ie=c.getVertexShaderID(E),ne=c.getFragmentShaderID(E);const oe=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),ze=B.isInstancedMesh===!0,Ye=B.isBatchedMesh===!0,Et=!!E.map,tt=!!E.matcap,At=!!ee,O=!!E.aoMap,_n=!!E.lightMap,qe=!!E.bumpMap,Ke=!!E.normalMap,De=!!E.displacementMap,vt=!!E.emissiveMap,Le=!!E.metalnessMap,R=!!E.roughnessMap,M=E.anisotropy>0,H=E.clearcoat>0,Z=E.dispersion>0,te=E.iridescence>0,K=E.sheen>0,Ae=E.transmission>0,ue=M&&!!E.anisotropyMap,ve=H&&!!E.clearcoatMap,nt=H&&!!E.clearcoatNormalMap,se=H&&!!E.clearcoatRoughnessMap,ye=te&&!!E.iridescenceMap,ke=te&&!!E.iridescenceThicknessMap,Oe=K&&!!E.sheenColorMap,Me=K&&!!E.sheenRoughnessMap,Je=!!E.specularMap,$e=!!E.specularColorMap,gt=!!E.specularIntensityMap,k=Ae&&!!E.transmissionMap,he=Ae&&!!E.thicknessMap,j=!!E.gradientMap,Q=!!E.alphaMap,me=E.alphaTest>0,fe=!!E.alphaHash,Ge=!!E.extensions;let wt=Mi;E.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(wt=i.toneMapping);const Wt={shaderID:le,shaderType:E.type,shaderName:E.name,vertexShader:ot,fragmentShader:q,defines:E.defines,customVertexShaderID:ie,customFragmentShaderID:ne,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ye,batchingColor:Ye&&B._colorsTexture!==null,instancing:ze,instancingColor:ze&&B.instanceColor!==null,instancingMorph:ze&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ns,alphaToCoverage:!!E.alphaToCoverage,map:Et,matcap:tt,envMap:At,envMapMode:At&&ee.mapping,envMapCubeUVHeight:X,aoMap:O,lightMap:_n,bumpMap:qe,normalMap:Ke,displacementMap:u&&De,emissiveMap:vt,normalMapObjectSpace:Ke&&E.normalMapType===Ep,normalMapTangentSpace:Ke&&E.normalMapType===Zd,metalnessMap:Le,roughnessMap:R,anisotropy:M,anisotropyMap:ue,clearcoat:H,clearcoatMap:ve,clearcoatNormalMap:nt,clearcoatRoughnessMap:se,dispersion:Z,iridescence:te,iridescenceMap:ye,iridescenceThicknessMap:ke,sheen:K,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:Je,specularColorMap:$e,specularIntensityMap:gt,transmission:Ae,transmissionMap:k,thicknessMap:he,gradientMap:j,opaque:E.transparent===!1&&E.blending===xs&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:me,alphaHash:fe,combine:E.combine,mapUv:Et&&_(E.map.channel),aoMapUv:O&&_(E.aoMap.channel),lightMapUv:_n&&_(E.lightMap.channel),bumpMapUv:qe&&_(E.bumpMap.channel),normalMapUv:Ke&&_(E.normalMap.channel),displacementMapUv:De&&_(E.displacementMap.channel),emissiveMapUv:vt&&_(E.emissiveMap.channel),metalnessMapUv:Le&&_(E.metalnessMap.channel),roughnessMapUv:R&&_(E.roughnessMap.channel),anisotropyMapUv:ue&&_(E.anisotropyMap.channel),clearcoatMapUv:ve&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(E.sheenRoughnessMap.channel),specularMapUv:Je&&_(E.specularMap.channel),specularColorMapUv:$e&&_(E.specularColorMap.channel),specularIntensityMapUv:gt&&_(E.specularIntensityMap.channel),transmissionMapUv:k&&_(E.transmissionMap.channel),thicknessMapUv:he&&_(E.thicknessMap.channel),alphaMapUv:Q&&_(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ke||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(Et||Q),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ie,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Xe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Et&&E.map.isVideoTexture===!0&&it.getTransfer(E.map.colorSpace)===ft,decodeVideoTextureEmissive:vt&&E.emissiveMap.isVideoTexture===!0&&it.getTransfer(E.emissiveMap.colorSpace)===ft,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===pn,flipSided:E.side===Jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ge&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&E.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function p(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)v.push(I),v.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(b(v,E),S(v,E),v.push(i.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function b(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function S(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const v=m[E.type];let I;if(v){const z=On[v];I=mm.clone(z.uniforms)}else I=E.uniforms;return I}function P(E,v){let I;for(let z=0,B=h.length;z<B;z++){const Y=h[z];if(Y.cacheKey===v){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new Ax(i,v,E,r),h.push(I)),I}function y(E){if(--E.usedTimes===0){const v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function w(E){c.remove(E)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:C}}function Dx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,u,f,m,_,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),e++,p}function a(d,u,f,m,_,g){const p=o(d,u,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(d,u,f,m,_,g){const p=o(d,u,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,u){t.length>1&&t.sort(d||kx),n.length>1&&n.sort(u||Vh),s.length>1&&s.sort(u||Vh)}function h(){for(let d=e,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ux(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ne};break;case"SpotLight":t={position:new L,direction:new L,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Ox(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zx=0;function Fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bx(i){const e=new Nx,t=Ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new dt,o=new dt;function a(l){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,S=0,x=0,P=0,y=0,w=0;l.sort(Fx);for(let E=0,v=l.length;E<v;E++){const I=l[E],z=I.color,B=I.intensity,Y=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*B,d+=z.g*B,u+=z.b*B;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],B);w++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ee=I.shadow,X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=$,f++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(B),$.distance=Y,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[_]=$;const ee=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,ee.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[_]=ee.matrix,I.castShadow){const X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=J,x++}_++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(z).multiplyScalar(B),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=$,g++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const ee=I.shadow,X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=$,m++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(B),$.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=$,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+P-y,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,C.directionalLength=f,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=w,n.version=zx++)}function c(l,h){let d=0,u=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const S=l[p];if(S.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(S.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Xh(i){const e=new Bx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Xh(i),e.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Hx extends Bs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vx extends Bs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $x(i,e,t){let n=new xl;const s=new de,r=new de,o=new pt,a=new Hx({depthPacking:bp}),c=new Vx,l={},h=t.maxTextureSize,d={[ii]:Jt,[Jt]:ii,[pn]:pn},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ht;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new D(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zd;let p=this.type;this.render=function(y,w,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const E=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(yi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=p!==Qn&&this.type===Qn,Y=p===Qn&&this.type!==Qn;for(let J=0,$=y.length;J<$;J++){const ee=y[J],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const le=X.getFrameExtents();if(s.multiply(le),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,X.mapSize.y=r.y)),X.map===null||B===!0||Y===!0){const Ee=this.type!==Qn?{minFilter:mn,magFilter:mn}:{};X.map!==null&&X.map.dispose(),X.map=new Xi(s.x,s.y,Ee),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const _e=X.getViewportCount();for(let Ee=0;Ee<_e;Ee++){const Xe=X.getViewport(Ee);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),z.viewport(o),X.updateMatrices(ee,Ee),n=X.getFrustum(),x(w,C,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Qn&&b(X,C),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,v,I)};function b(y,w){const C=e.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Xi(s.x,s.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(w,null,C,u,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(w,null,C,f,_,null)}function S(y,w,C,E){let v=null;const I=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)v=I;else if(v=C.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=v.uuid,B=w.uuid;let Y=l[z];Y===void 0&&(Y={},l[z]=Y);let J=Y[B];J===void 0&&(J=v.clone(),Y[B]=J,w.addEventListener("dispose",P)),v=J}if(v.visible=w.visible,v.wireframe=w.wireframe,E===Qn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:d[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=i.properties.get(v);z.light=C}return v}function x(y,w,C,E,v){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===Qn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const B=e.update(y),Y=y.material;if(Array.isArray(Y)){const J=B.groups;for(let $=0,ee=J.length;$<ee;$++){const X=J[$],le=Y[X.materialIndex];if(le&&le.visible){const _e=S(y,le,E,v);y.onBeforeShadow(i,y,w,C,B,_e,X),i.renderBufferDirect(C,null,B,_e,y,X),y.onAfterShadow(i,y,w,C,B,_e,X)}}}else if(Y.visible){const J=S(y,Y,E,v);y.onBeforeShadow(i,y,w,C,B,J,null),i.renderBufferDirect(C,null,B,J,y,null),y.onAfterShadow(i,y,w,C,B,J,null)}}const z=y.children;for(let B=0,Y=z.length;B<Y;B++)x(z[B],w,C,E,v)}function P(y){y.target.removeEventListener("dispose",P);for(const C in l){const E=l[C],v=y.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const jx={[tc]:nc,[ic]:oc,[sc]:ac,[bs]:rc,[nc]:tc,[oc]:ic,[ac]:sc,[rc]:bs};function Yx(i,e){function t(){let k=!1;const he=new pt;let j=null;const Q=new pt(0,0,0,0);return{setMask:function(me){j!==me&&!k&&(i.colorMask(me,me,me,me),j=me)},setLocked:function(me){k=me},setClear:function(me,fe,Ge,wt,Wt){Wt===!0&&(me*=wt,fe*=wt,Ge*=wt),he.set(me,fe,Ge,wt),Q.equals(he)===!1&&(i.clearColor(me,fe,Ge,wt),Q.copy(he))},reset:function(){k=!1,j=null,Q.set(-1,0,0,0)}}}function n(){let k=!1,he=!1,j=null,Q=null,me=null;return{setReversed:function(fe){if(he!==fe){const Ge=e.get("EXT_clip_control");he?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const wt=me;me=null,this.setClear(wt)}he=fe},getReversed:function(){return he},setTest:function(fe){fe?oe(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(fe){j!==fe&&!k&&(i.depthMask(fe),j=fe)},setFunc:function(fe){if(he&&(fe=jx[fe]),Q!==fe){switch(fe){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=fe}},setLocked:function(fe){k=fe},setClear:function(fe){me!==fe&&(he&&(fe=1-fe),i.clearDepth(fe),me=fe)},reset:function(){k=!1,j=null,Q=null,me=null,he=!1}}}function s(){let k=!1,he=null,j=null,Q=null,me=null,fe=null,Ge=null,wt=null,Wt=null;return{setTest:function(ut){k||(ut?oe(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(ut){he!==ut&&!k&&(i.stencilMask(ut),he=ut)},setFunc:function(ut,An,Xn){(j!==ut||Q!==An||me!==Xn)&&(i.stencilFunc(ut,An,Xn),j=ut,Q=An,me=Xn)},setOp:function(ut,An,Xn){(fe!==ut||Ge!==An||wt!==Xn)&&(i.stencilOp(ut,An,Xn),fe=ut,Ge=An,wt=Xn)},setLocked:function(ut){k=ut},setClear:function(ut){Wt!==ut&&(i.clearStencil(ut),Wt=ut)},reset:function(){k=!1,he=null,j=null,Q=null,me=null,fe=null,Ge=null,wt=null,Wt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,S=null,x=null,P=null,y=null,w=new Ne(0,0,0),C=0,E=!1,v=null,I=null,z=null,B=null,Y=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ee=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=ee>=2);let le=null,_e={};const Ee=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),ot=new pt().fromArray(Ee),q=new pt().fromArray(Xe);function ie(k,he,j,Q){const me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(k,fe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<j;Ge++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(he+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return fe}const ne={};ne[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(bs),qe(!1),Ke(ql),oe(i.CULL_FACE),O(yi);function oe(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ie(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ze(k,he){return d[k]!==he?(i.bindFramebuffer(k,he),d[k]=he,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Ye(k,he){let j=f,Q=!1;if(k){j=u.get(he),j===void 0&&(j=[],u.set(he,j));const me=k.textures;if(j.length!==me.length||j[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ge=me.length;fe<Ge;fe++)j[fe]=i.COLOR_ATTACHMENT0+fe;j.length=me.length,Q=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Q=!0);Q&&i.drawBuffers(j)}function Et(k){return m!==k?(i.useProgram(k),m=k,!0):!1}const tt={[Oi]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};tt[Zf]=i.MIN,tt[Qf]=i.MAX;const At={[ep]:i.ZERO,[tp]:i.ONE,[np]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function O(k,he,j,Q,me,fe,Ge,wt,Wt,ut){if(k===yi){_===!0&&(Ie(i.BLEND),_=!1);return}if(_===!1&&(oe(i.BLEND),_=!0),k!==qf){if(k!==g||ut!==E){if((p!==Oi||x!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,x=Oi),ut)switch(k){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,S=null,P=null,y=null,w.set(0,0,0),C=0,g=k,E=ut}return}me=me||he,fe=fe||j,Ge=Ge||Q,(he!==p||me!==x)&&(i.blendEquationSeparate(tt[he],tt[me]),p=he,x=me),(j!==b||Q!==S||fe!==P||Ge!==y)&&(i.blendFuncSeparate(At[j],At[Q],At[fe],At[Ge]),b=j,S=Q,P=fe,y=Ge),(wt.equals(w)===!1||Wt!==C)&&(i.blendColor(wt.r,wt.g,wt.b,Wt),w.copy(wt),C=Wt),g=k,E=!1}function _n(k,he){k.side===pn?Ie(i.CULL_FACE):oe(i.CULL_FACE);let j=k.side===Jt;he&&(j=!j),qe(j),k.blending===xs&&k.transparent===!1?O(yi):O(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Q=k.stencilWrite;a.setTest(Q),Q&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),vt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function Ke(k){k!==jf?(oe(i.CULL_FACE),k!==I&&(k===ql?i.cullFace(i.BACK):k===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),I=k}function De(k){k!==z&&($&&i.lineWidth(k),z=k)}function vt(k,he,j){k?(oe(i.POLYGON_OFFSET_FILL),(B!==he||Y!==j)&&(i.polygonOffset(he,j),B=he,Y=j)):Ie(i.POLYGON_OFFSET_FILL)}function Le(k){k?oe(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+J-1),le!==k&&(i.activeTexture(k),le=k)}function M(k,he,j){j===void 0&&(le===null?j=i.TEXTURE0+J-1:j=le);let Q=_e[j];Q===void 0&&(Q={type:void 0,texture:void 0},_e[j]=Q),(Q.type!==k||Q.texture!==he)&&(le!==j&&(i.activeTexture(j),le=j),i.bindTexture(k,he||ne[k]),Q.type=k,Q.texture=he)}function H(){const k=_e[le];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(k){ot.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ot.copy(k))}function Me(k){q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function Je(k,he){let j=l.get(he);j===void 0&&(j=new WeakMap,l.set(he,j));let Q=j.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(he,k.name),j.set(k,Q))}function $e(k,he){const Q=l.get(he).get(k);c.get(he)!==Q&&(i.uniformBlockBinding(he,Q,k.__bindingPointIndex),c.set(he,Q))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,_e={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,S=null,x=null,P=null,y=null,w=new Ne(0,0,0),C=0,E=!1,v=null,I=null,z=null,B=null,Y=null,ot.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Ie,bindFramebuffer:ze,drawBuffers:Ye,useProgram:Et,setBlending:O,setMaterial:_n,setFlipSided:qe,setCullFace:Ke,setLineWidth:De,setPolygonOffset:vt,setScissorTest:Le,activeTexture:R,bindTexture:M,unbindTexture:H,compressedTexImage2D:Z,compressedTexImage3D:te,texImage2D:ye,texImage3D:ke,updateUBOMapping:Je,uniformBlockBinding:$e,texStorage2D:nt,texStorage3D:se,texSubImage2D:K,texSubImage3D:Ae,compressedTexSubImage2D:ue,compressedTexSubImage3D:ve,scissor:Oe,viewport:Me,reset:gt}}function $h(i,e,t,n){const s=qx(n);switch(t){case $d:return i*e;case Yd:return i*e;case qd:return i*e*2;case dl:return i*e/s.components*s.byteLength;case ul:return i*e/s.components*s.byteLength;case Kd:return i*e*2/s.components*s.byteLength;case fl:return i*e*2/s.components*s.byteLength;case jd:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case pl:return i*e*4/s.components*s.byteLength;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:case pc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case fc:return Math.max(i,8)*Math.max(e,8)/2;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yo:case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jd:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qx(i){switch(i){case si:case Vd:return{byteLength:1,components:1};case Mr:case Wd:case wr:return{byteLength:2,components:1};case ll:case hl:return{byteLength:2,components:4};case Wi:case cl:case Bn:return{byteLength:4,components:1};case Xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Kx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return f?new OffscreenCanvas(R,M):Po("canvas")}function _(R,M,H){let Z=1;const te=Le(R);if((te.width>H||te.height>H)&&(Z=H/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(Z*te.width),Ae=Math.floor(Z*te.height);d===void 0&&(d=m(K,Ae));const ue=M?m(K,Ae):d;return ue.width=K,ue.height=Ae,ue.getContext("2d").drawImage(R,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Ae+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,H,Z,te=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=M;if(M===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),M===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),M===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),M===i.RGBA){const Ae=te?Go:it.getTransfer(Z);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Ae===ft?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,M){let H;return R?M===null||M===Wi||M===Cs?H=i.DEPTH24_STENCIL8:M===Bn?H=i.DEPTH32F_STENCIL8:M===Mr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Wi||M===Cs?H=i.DEPTH_COMPONENT24:M===Bn?H=i.DEPTH_COMPONENT32F:M===Mr&&(H=i.DEPTH_COMPONENT16),H}function P(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==mn&&R.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function y(R){const M=R.target;M.removeEventListener("dispose",y),C(M),M.isVideoTexture&&h.delete(M)}function w(R){const M=R.target;M.removeEventListener("dispose",w),v(M)}function C(R){const M=n.get(R);if(M.__webglInit===void 0)return;const H=R.source,Z=u.get(H);if(Z){const te=Z[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&E(R),Object.keys(Z).length===0&&u.delete(H)}n.remove(R)}function E(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const H=R.source,Z=u.get(H);delete Z[M.__cacheKey],o.memory.textures--}function v(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let te=0;te<M.__webglFramebuffer[Z].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[Z][te]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=R.textures;for(let Z=0,te=H.length;Z<te;Z++){const K=n.get(H[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[Z])}n.remove(R)}let I=0;function z(){I=0}function B(){const R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function Y(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function J(R,M){const H=n.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,R,M);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function $(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){q(H,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function ee(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){q(H,R,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function X(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){ie(H,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const le={[Ao]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},_e={[mn]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Ee={[Tp]:i.NEVER,[Ip]:i.ALWAYS,[Cp]:i.LESS,[Qd]:i.LEQUAL,[wp]:i.EQUAL,[Pp]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function Xe(R,M){if(M.type===Bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===ta||M.magFilter===Fr||M.magFilter===Gi||M.minFilter===Fn||M.minFilter===ta||M.minFilter===Fr||M.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,le[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,le[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,le[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_e[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_e[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==Fr&&M.minFilter!==Gi||M.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ot(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",y));const Z=M.source;let te=u.get(Z);te===void 0&&(te={},u.set(Z,te));const K=Y(M);if(K!==R.__cacheKey){te[K]===void 0&&(te[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[K].usedTimes++;const Ae=te[R.__cacheKey];Ae!==void 0&&(te[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&E(M)),R.__cacheKey=K,R.__webglTexture=te[K].texture}return H}function q(R,M,H){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);const te=ot(R,M),K=M.source;t.bindTexture(Z,R.__webglTexture,i.TEXTURE0+H);const Ae=n.get(K);if(K.version!==Ae.__version||te===!0){t.activeTexture(i.TEXTURE0+H);const ue=it.getPrimaries(it.workingColorSpace),ve=M.colorSpace===_i?null:it.getPrimaries(M.colorSpace),nt=M.colorSpace===_i||ue===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let se=_(M.image,!1,s.maxTextureSize);se=vt(M,se);const ye=r.convert(M.format,M.colorSpace),ke=r.convert(M.type);let Oe=S(M.internalFormat,ye,ke,M.colorSpace,M.isVideoTexture);Xe(Z,M);let Me;const Je=M.mipmaps,$e=M.isVideoTexture!==!0,gt=Ae.__version===void 0||te===!0,k=K.dataReady,he=P(M,se);if(M.isDepthTexture)Oe=x(M.format===ws,M.type),gt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Oe,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Oe,se.width,se.height,0,ye,ke,null));else if(M.isDataTexture)if(Je.length>0){$e&&gt&&t.texStorage2D(i.TEXTURE_2D,he,Oe,Je[0].width,Je[0].height);for(let j=0,Q=Je.length;j<Q;j++)Me=Je[j],$e?k&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Me.width,Me.height,ye,ke,Me.data):t.texImage2D(i.TEXTURE_2D,j,Oe,Me.width,Me.height,0,ye,ke,Me.data);M.generateMipmaps=!1}else $e?(gt&&t.texStorage2D(i.TEXTURE_2D,he,Oe,se.width,se.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,ye,ke,se.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,se.width,se.height,0,ye,ke,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$e&&gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Oe,Je[0].width,Je[0].height,se.depth);for(let j=0,Q=Je.length;j<Q;j++)if(Me=Je[j],M.format!==kn)if(ye!==null)if($e){if(k)if(M.layerUpdates.size>0){const me=$h(Me.width,Me.height,M.format,M.type);for(const fe of M.layerUpdates){const Ge=Me.data.subarray(fe*me/Me.data.BYTES_PER_ELEMENT,(fe+1)*me/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,fe,Me.width,Me.height,1,ye,Ge)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Me.width,Me.height,se.depth,ye,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Oe,Me.width,Me.height,se.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Me.width,Me.height,se.depth,ye,ke,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Oe,Me.width,Me.height,se.depth,0,ye,ke,Me.data)}else{$e&&gt&&t.texStorage2D(i.TEXTURE_2D,he,Oe,Je[0].width,Je[0].height);for(let j=0,Q=Je.length;j<Q;j++)Me=Je[j],M.format!==kn?ye!==null?$e?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?k&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Me.width,Me.height,ye,ke,Me.data):t.texImage2D(i.TEXTURE_2D,j,Oe,Me.width,Me.height,0,ye,ke,Me.data)}else if(M.isDataArrayTexture)if($e){if(gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Oe,se.width,se.height,se.depth),k)if(M.layerUpdates.size>0){const j=$h(se.width,se.height,M.format,M.type);for(const Q of M.layerUpdates){const me=se.data.subarray(Q*j/se.data.BYTES_PER_ELEMENT,(Q+1)*j/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,ye,ke,me)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,se.width,se.height,se.depth,0,ye,ke,se.data);else if(M.isData3DTexture)$e?(gt&&t.texStorage3D(i.TEXTURE_3D,he,Oe,se.width,se.height,se.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,se.width,se.height,se.depth,0,ye,ke,se.data);else if(M.isFramebufferTexture){if(gt)if($e)t.texStorage2D(i.TEXTURE_2D,he,Oe,se.width,se.height);else{let j=se.width,Q=se.height;for(let me=0;me<he;me++)t.texImage2D(i.TEXTURE_2D,me,Oe,j,Q,0,ye,ke,null),j>>=1,Q>>=1}}else if(Je.length>0){if($e&&gt){const j=Le(Je[0]);t.texStorage2D(i.TEXTURE_2D,he,Oe,j.width,j.height)}for(let j=0,Q=Je.length;j<Q;j++)Me=Je[j],$e?k&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ye,ke,Me):t.texImage2D(i.TEXTURE_2D,j,Oe,ye,ke,Me);M.generateMipmaps=!1}else if($e){if(gt){const j=Le(se);t.texStorage2D(i.TEXTURE_2D,he,Oe,j.width,j.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,ke,se)}else t.texImage2D(i.TEXTURE_2D,0,Oe,ye,ke,se);g(M)&&p(Z),Ae.__version=K.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ie(R,M,H){if(M.image.length!==6)return;const Z=ot(R,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const K=n.get(te);if(te.version!==K.__version||Z===!0){t.activeTexture(i.TEXTURE0+H);const Ae=it.getPrimaries(it.workingColorSpace),ue=M.colorSpace===_i?null:it.getPrimaries(M.colorSpace),ve=M.colorSpace===_i||Ae===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const nt=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let Q=0;Q<6;Q++)!nt&&!se?ye[Q]=_(M.image[Q],!0,s.maxCubemapSize):ye[Q]=se?M.image[Q].image:M.image[Q],ye[Q]=vt(M,ye[Q]);const ke=ye[0],Oe=r.convert(M.format,M.colorSpace),Me=r.convert(M.type),Je=S(M.internalFormat,Oe,Me,M.colorSpace),$e=M.isVideoTexture!==!0,gt=K.__version===void 0||Z===!0,k=te.dataReady;let he=P(M,ke);Xe(i.TEXTURE_CUBE_MAP,M);let j;if(nt){$e&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Je,ke.width,ke.height);for(let Q=0;Q<6;Q++){j=ye[Q].mipmaps;for(let me=0;me<j.length;me++){const fe=j[me];M.format!==kn?Oe!==null?$e?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,Oe,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Je,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,Oe,Me,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,Je,fe.width,fe.height,0,Oe,Me,fe.data)}}}else{if(j=M.mipmaps,$e&&gt){j.length>0&&he++;const Q=Le(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Je,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ye[Q].width,ye[Q].height,Oe,Me,ye[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Je,ye[Q].width,ye[Q].height,0,Oe,Me,ye[Q].data);for(let me=0;me<j.length;me++){const Ge=j[me].image[Q].image;$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Ge.width,Ge.height,Oe,Me,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Je,Ge.width,Ge.height,0,Oe,Me,Ge.data)}}else{$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Oe,Me,ye[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Je,Oe,Me,ye[Q]);for(let me=0;me<j.length;me++){const fe=j[me];$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Oe,Me,fe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,Je,Oe,Me,fe.image[Q])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ne(R,M,H,Z,te,K){const Ae=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),ve=S(H.internalFormat,Ae,ue,H.colorSpace),nt=n.get(M),se=n.get(H);if(se.__renderTarget=M,!nt.__hasExternalTextures){const ye=Math.max(1,M.width>>K),ke=Math.max(1,M.height>>K);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,K,ve,ye,ke,M.depth,0,Ae,ue,null):t.texImage2D(te,K,ve,ye,ke,0,Ae,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,te,se.__webglTexture,0,qe(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,te,se.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(R,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const Z=M.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,K=x(M.stencilBuffer,te),Ae=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=qe(M);Ke(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,K,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,R)}else{const Z=M.textures;for(let te=0;te<Z.length;te++){const K=Z[te],Ae=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),ve=S(K.internalFormat,Ae,ue,K.colorSpace),nt=qe(M);H&&Ke(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ve,M.width,M.height):Ke(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,ve,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ve,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);const te=Z.__webglTexture,K=qe(M);if(M.depthTexture.format===vs)Ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===ws)Ke(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ze(R){const M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Z}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ie(M.__webglFramebuffer,R)}else if(H){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),oe(M.__webglDepthbuffer[Z],R,!1);else{const te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),oe(M.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(R,M,H){const Z=n.get(R);M!==void 0&&ne(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ze(R)}function Et(R){const M=R.texture,H=n.get(R),Z=n.get(M);R.addEventListener("dispose",w);const te=R.textures,K=R.isWebGLCubeRenderTarget===!0,Ae=te.length>1;if(Ae||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let ve=0;ve<M.mipmaps.length;ve++)H.__webglFramebuffer[ue][ve]=i.createFramebuffer()}else H.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)H.__webglFramebuffer[ue]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ue=0,ve=te.length;ue<ve;ue++){const nt=n.get(te[ue]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ke(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<te.length;ue++){const ve=te[ue];H.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const nt=r.convert(ve.format,ve.colorSpace),se=r.convert(ve.type),ye=S(ve.internalFormat,nt,se,ve.colorSpace,R.isXRRenderTarget===!0),ke=qe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)ne(H.__webglFramebuffer[ue][ve],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ve);else ne(H.__webglFramebuffer[ue],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ue=0,ve=te.length;ue<ve;ue++){const nt=te[ue],se=n.get(nt);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Xe(i.TEXTURE_2D,nt),ne(H.__webglFramebuffer,R,nt,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),g(nt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),Xe(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)ne(H.__webglFramebuffer[ve],R,M,i.COLOR_ATTACHMENT0,ue,ve);else ne(H.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,ue,0);g(M)&&p(ue),t.unbindTexture()}R.depthBuffer&&ze(R)}function tt(R){const M=R.textures;for(let H=0,Z=M.length;H<Z;H++){const te=M[H];if(g(te)){const K=b(R),Ae=n.get(te).__webglTexture;t.bindTexture(K,Ae),p(K),t.unbindTexture()}}}const At=[],O=[];function _n(R){if(R.samples>0){if(Ke(R)===!1){const M=R.textures,H=R.width,Z=R.height;let te=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(R),ue=M.length>1;if(ue)for(let ve=0;ve<M.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ve=0;ve<M.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);const nt=n.get(M[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,te,i.NEAREST),c===!0&&(At.length=0,O.length=0,At.push(i.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.resolveDepthBuffer===!1&&(At.push(K),O.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ve=0;ve<M.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ve]);const nt=n.get(M[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,nt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function qe(R){return Math.min(s.maxSamples,R.samples)}function Ke(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(R){const M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function vt(R,M){const H=R.colorSpace,Z=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ns&&H!==_i&&(it.getTransfer(H)===ft?(Z!==kn||te!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=Ye,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=_n,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ke}function Jx(i,e){function t(n,s=_i){let r;const o=it.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return i.BYTE;if(n===Wd)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===wr)return i.HALF_FLOAT;if(n===$d)return i.ALPHA;if(n===jd)return i.RGB;if(n===kn)return i.RGBA;if(n===Yd)return i.LUMINANCE;if(n===qd)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===Kd)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===go||n===_o||n===xo||n===vo)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===uc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===_c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===Ec||n===Tc||n===Cc||n===wc||n===Ac||n===Rc||n===Pc||n===Ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===Lc||n===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jd||n===kc||n===Uc||n===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Zx extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class We extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qx={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ti({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iv extends Os{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const _=new nv,g=t.getContextAttributes();let p=null,b=null;const S=[],x=[],P=new de;let y=null;const w=new fn;w.viewport=new pt;const C=new fn;C.viewport=new pt;const E=[w,C],v=new Zx;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=S[q];return ie===void 0&&(ie=new Aa,S[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=S[q];return ie===void 0&&(ie=new Aa,S[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=S[q];return ie===void 0&&(ie=new Aa,S[q]=ie),ie.getHandSpace()};function B(q){const ie=x.indexOf(q.inputSource);if(ie===-1)return;const ne=S[ie];ne!==void 0&&(ne.update(q.inputSource,q.frame,l||o),ne.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",J);for(let q=0;q<S.length;q++){const ie=x[q];ie!==null&&(x[q]=null,S[q].disconnect(ie))}I=null,z=null,_.reset(),e.setRenderTarget(p),f=null,u=null,d=null,s=null,b=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Xi(f.framebufferWidth,f.framebufferHeight,{format:kn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ie=null,ne=null,oe=null;g.depth&&(oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?ws:vs,ne=g.stencil?Cs:Wi);const Ie={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Xi(u.textureWidth,u.textureHeight,{format:kn,type:si,depthTexture:new du(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(q){for(let ie=0;ie<q.removed.length;ie++){const ne=q.removed[ie],oe=x.indexOf(ne);oe>=0&&(x[oe]=null,S[oe].disconnect(ne))}for(let ie=0;ie<q.added.length;ie++){const ne=q.added[ie];let oe=x.indexOf(ne);if(oe===-1){for(let ze=0;ze<S.length;ze++)if(ze>=x.length){x.push(ne),oe=ze;break}else if(x[ze]===null){x[ze]=ne,oe=ze;break}if(oe===-1)break}const Ie=S[oe];Ie&&Ie.connect(ne)}}const $=new L,ee=new L;function X(q,ie,ne){$.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(ne.matrixWorld);const oe=$.distanceTo(ee),Ie=ie.projectionMatrix.elements,ze=ne.projectionMatrix.elements,Ye=Ie[14]/(Ie[10]-1),Et=Ie[14]/(Ie[10]+1),tt=(Ie[9]+1)/Ie[5],At=(Ie[9]-1)/Ie[5],O=(Ie[8]-1)/Ie[0],_n=(ze[8]+1)/ze[0],qe=Ye*O,Ke=Ye*_n,De=oe/(-O+_n),vt=De*-O;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(vt),q.translateZ(De),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ie[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Le=Ye+De,R=Et+De,M=qe-vt,H=Ke+(oe-vt),Z=tt*Et/R*Le,te=At*Et/R*Le;q.projectionMatrix.makePerspective(M,H,Z,te,Le,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function le(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,ne=q.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(ne=_.depthFar)),v.near=C.near=w.near=ie,v.far=C.far=w.far=ne,(I!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,z=v.far),w.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,v.layers.mask=w.layers.mask|C.layers.mask;const oe=q.parent,Ie=v.cameras;le(v,oe);for(let ze=0;ze<Ie.length;ze++)le(Ie[ze],oe);Ie.length===2?X(v,w,C):v.projectionMatrix.copy(w.projectionMatrix),_e(q,v,oe)};function _e(q,ie,ne){ne===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Sr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Ee=null;function Xe(q,ie){if(h=ie.getViewerPose(l||o),m=ie,h!==null){const ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let oe=!1;ne.length!==v.cameras.length&&(v.cameras.length=0,oe=!0);for(let ze=0;ze<ne.length;ze++){const Ye=ne[ze];let Et=null;if(f!==null)Et=f.getViewport(Ye);else{const At=d.getViewSubImage(u,Ye);Et=At.viewport,ze===0&&(e.setRenderTargetTextures(b,At.colorTexture,u.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(b))}let tt=E[ze];tt===void 0&&(tt=new fn,tt.layers.enable(ze),tt.viewport=new pt,E[ze]=tt),tt.matrix.fromArray(Ye.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ye.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Et.x,Et.y,Et.width,Et.height),ze===0&&(v.matrix.copy(tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),oe===!0&&v.cameras.push(tt)}const Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){const ze=d.getDepthInformation(ne[0]);ze&&ze.isValid&&ze.texture&&_.init(e,ze,s.renderState)}}for(let ne=0;ne<S.length;ne++){const oe=x[ne],Ie=S[ne];oe!==null&&Ie!==void 0&&Ie.update(oe,ie,l||o)}Ee&&Ee(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}const ot=new lu;ot.setAnimationLoop(Xe),this.setAnimationLoop=function(q){Ee=q},this.dispose=function(){}}}const ki=new Hn,sv=new dt;function rv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ou(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Jt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Jt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=e.get(p),S=b.envMap,x=b.envMapRotation;S&&(g.envMap.value=S,ki.copy(x),ki.x*=-1,ki.y*=-1,ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),g.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(ki)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){const x=S.program;n.uniformBlockBinding(b,x)}function l(b,S){let x=s[b.id];x===void 0&&(m(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));const P=S.program;n.updateUBOMapping(b,P);const y=e.render.frame;r[b.id]!==y&&(u(b),r[b.id]=y)}function h(b){const S=d();b.__bindingPointIndex=S;const x=i.createBuffer(),P=b.__size,y=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const S=s[b.id],x=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,w=x.length;y<w;y++){const C=Array.isArray(x[y])?x[y]:[x[y]];for(let E=0,v=C.length;E<v;E++){const I=C[E];if(f(I,y,E,P)===!0){const z=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let Y=0;for(let J=0;J<B.length;J++){const $=B[J],ee=_($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,z+Y,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,Y),Y+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,S,x,P){const y=b.value,w=S+"_"+x;if(P[w]===void 0)return typeof y=="number"||typeof y=="boolean"?P[w]=y:P[w]=y.clone(),!0;{const C=P[w];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return P[w]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function m(b){const S=b.uniforms;let x=0;const P=16;for(let w=0,C=S.length;w<C;w++){const E=Array.isArray(S[w])?S[w]:[S[w]];for(let v=0,I=E.length;v<I;v++){const z=E[v],B=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,J=B.length;Y<J;Y++){const $=B[Y],ee=_($),X=x%P,le=X%ee.boundary,_e=X+le;x+=le,_e!==0&&P-_e<ee.storage&&(x+=P-_e),z.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=ee.storage}}}const y=x%P;return y>0&&(x+=P-y),b.__size=x,b.__cache={},this}function _(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){const S=b.target;S.removeEventListener("dispose",g);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class av{constructor(e={}){const{canvas:t=qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=Mi,this.toneMappingExposure=1;const x=this;let P=!1,y=0,w=0,C=null,E=-1,v=null;const I=new pt,z=new pt;let B=null;const Y=new Ne(0);let J=0,$=t.width,ee=t.height,X=1,le=null,_e=null;const Ee=new pt(0,0,$,ee),Xe=new pt(0,0,$,ee);let ot=!1;const q=new xl;let ie=!1,ne=!1;const oe=new dt,Ie=new dt,ze=new L,Ye=new pt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function At(){return C===null?X:1}let O=n;function _n(T,U){return t.getContext(T,U)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${al}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){const U="webgl2";if(O=_n(U,T),O===null)throw _n(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let qe,Ke,De,vt,Le,R,M,H,Z,te,K,Ae,ue,ve,nt,se,ye,ke,Oe,Me,Je,$e,gt,k;function he(){qe=new u_(O),qe.init(),$e=new Jx(O,qe),Ke=new o_(O,qe,e,$e),De=new Yx(O,qe),Ke.reverseDepthBuffer&&u&&De.buffers.depth.setReversed(!0),vt=new m_(O),Le=new Dx,R=new Kx(O,qe,De,Le,Ke,$e,vt),M=new c_(x),H=new d_(x),Z=new Sm(O),gt=new s_(O,Z),te=new f_(O,Z,vt,gt),K=new __(O,te,Z,vt),Oe=new g_(O,Ke,R),se=new a_(Le),Ae=new Lx(x,M,H,qe,Ke,gt,se),ue=new rv(x,Le),ve=new Ux,nt=new Gx(qe),ke=new i_(x,M,H,De,K,f,c),ye=new $x(x,K,Ke),k=new ov(O,vt,Ke,De),Me=new r_(O,qe,vt),Je=new p_(O,qe,vt),vt.programs=Ae.programs,x.capabilities=Ke,x.extensions=qe,x.properties=Le,x.renderLists=ve,x.shadowMap=ye,x.state=De,x.info=vt}he();const j=new iv(x,O);this.xr=j,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize($,ee,!1))},this.getSize=function(T){return T.set($,ee)},this.setSize=function(T,U,V=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,ee=U,t.width=Math.floor(T*X),t.height=Math.floor(U*X),V===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set($*X,ee*X).floor()},this.setDrawingBufferSize=function(T,U,V){$=T,ee=U,X=V,t.width=Math.floor(T*V),t.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(Ee)},this.setViewport=function(T,U,V,W){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,U,V,W),De.viewport(I.copy(Ee).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,U,V,W){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,U,V,W),De.scissor(z.copy(Xe).multiplyScalar(X).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){De.setScissorTest(ot=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(T=!0,U=!0,V=!0){let W=0;if(T){let N=!1;if(C!==null){const re=C.texture.format;N=re===pl||re===fl||re===ul}if(N){const re=C.texture.type,pe=re===si||re===Wi||re===Mr||re===Cs||re===ll||re===hl,Te=ke.getClearColor(),Ce=ke.getClearAlpha(),Fe=Te.r,He=Te.g,we=Te.b;pe?(m[0]=Fe,m[1]=He,m[2]=we,m[3]=Ce,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=Fe,_[1]=He,_[2]=we,_[3]=Ce,O.clearBufferiv(O.COLOR,0,_))}else W|=O.COLOR_BUFFER_BIT}U&&(W|=O.DEPTH_BUFFER_BIT),V&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ve.dispose(),nt.dispose(),Le.dispose(),M.dispose(),H.dispose(),K.dispose(),gt.dispose(),k.dispose(),Ae.dispose(),j.dispose(),j.removeEventListener("sessionstart",Bl),j.removeEventListener("sessionend",Gl),Ai.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=vt.autoReset,U=ye.enabled,V=ye.autoUpdate,W=ye.needsUpdate,N=ye.type;he(),vt.autoReset=T,ye.enabled=U,ye.autoUpdate=V,ye.needsUpdate=W,ye.type=N}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){const U=T.target;U.removeEventListener("dispose",Ge),wt(U)}function wt(T){Wt(T),Le.remove(T)}function Wt(T){const U=Le.get(T).programs;U!==void 0&&(U.forEach(function(V){Ae.releaseProgram(V)}),T.isShaderMaterial&&Ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,W,N,re){U===null&&(U=Et);const pe=N.isMesh&&N.matrixWorld.determinant()<0,Te=zf(T,U,V,W,N);De.setMaterial(W,pe);let Ce=V.index,Fe=1;if(W.wireframe===!0){if(Ce=te.getWireframeAttribute(V),Ce===void 0)return;Fe=2}const He=V.drawRange,we=V.attributes.position;let rt=He.start*Fe,_t=(He.start+He.count)*Fe;re!==null&&(rt=Math.max(rt,re.start*Fe),_t=Math.min(_t,(re.start+re.count)*Fe)),Ce!==null?(rt=Math.max(rt,0),_t=Math.min(_t,Ce.count)):we!=null&&(rt=Math.max(rt,0),_t=Math.min(_t,we.count));const yt=_t-rt;if(yt<0||yt===1/0)return;gt.setup(N,W,Te,V,Ce);let cn,at=Me;if(Ce!==null&&(cn=Z.get(Ce),at=Je,at.setIndex(cn)),N.isMesh)W.wireframe===!0?(De.setLineWidth(W.wireframeLinewidth*At()),at.setMode(O.LINES)):at.setMode(O.TRIANGLES);else if(N.isLine){let Re=W.linewidth;Re===void 0&&(Re=1),De.setLineWidth(Re*At()),N.isLineSegments?at.setMode(O.LINES):N.isLineLoop?at.setMode(O.LINE_LOOP):at.setMode(O.LINE_STRIP)}else N.isPoints?at.setMode(O.POINTS):N.isSprite&&at.setMode(O.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)at.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))at.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Re=N._multiDrawStarts,$n=N._multiDrawCounts,ct=N._multiDrawCount,Rn=Ce?Z.get(Ce).bytesPerElement:1,Qi=Le.get(W).currentProgram.getUniforms();for(let hn=0;hn<ct;hn++)Qi.setValue(O,"_gl_DrawID",hn),at.render(Re[hn]/Rn,$n[hn])}else if(N.isInstancedMesh)at.renderInstances(rt,yt,N.count);else if(V.isInstancedBufferGeometry){const Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,$n=Math.min(V.instanceCount,Re);at.renderInstances(rt,yt,$n)}else at.render(rt,yt)};function ut(T,U,V){T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,zr(T,U,V),T.side=ii,T.needsUpdate=!0,zr(T,U,V),T.side=pn):zr(T,U,V)}this.compile=function(T,U,V=null){V===null&&(V=T),p=nt.get(V),p.init(U),S.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==V&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const re=N.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){const Te=re[pe];ut(Te,V,N),W.add(Te)}else ut(re,V,N),W.add(re)}),S.pop(),p=null,W},this.compileAsync=function(T,U,V=null){const W=this.compile(T,U,V);return new Promise(N=>{function re(){if(W.forEach(function(pe){Le.get(pe).currentProgram.isReady()&&W.delete(pe)}),W.size===0){N(T);return}setTimeout(re,10)}qe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let An=null;function Xn(T){An&&An(T)}function Bl(){Ai.stop()}function Gl(){Ai.start()}const Ai=new lu;Ai.setAnimationLoop(Xn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(T){An=T,j.setAnimationLoop(T),T===null?Ai.stop():Ai.start()},j.addEventListener("sessionstart",Bl),j.addEventListener("sessionend",Gl),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(U),U=j.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,C),p=nt.get(T,S.length),p.init(U),S.push(p),Ie.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ie),ne=this.localClippingEnabled,ie=se.init(this.clippingPlanes,ne),g=ve.get(T,b.length),g.init(),b.push(g),j.enabled===!0&&j.isPresenting===!0){const re=x.xr.getDepthSensingMesh();re!==null&&ea(re,U,-1/0,x.sortObjects)}ea(T,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(le,_e),tt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,tt&&ke.addToRenderList(g,T),this.info.render.frame++,ie===!0&&se.beginShadows();const V=p.state.shadowsArray;ye.render(V,T,U),ie===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){const re=U.cameras;if(N.length>0)for(let pe=0,Te=re.length;pe<Te;pe++){const Ce=re[pe];Vl(W,N,T,Ce)}tt&&ke.render(T);for(let pe=0,Te=re.length;pe<Te;pe++){const Ce=re[pe];Hl(g,T,Ce,Ce.viewport)}}else N.length>0&&Vl(W,N,T,U),tt&&ke.render(T),Hl(g,T,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,U),gt.resetDefaultState(),E=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],ie===!0&&se.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ea(T,U,V,W){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){W&&Ye.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ie);const pe=K.update(T),Te=T.material;Te.visible&&g.push(T,pe,Te,V,Ye.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const pe=K.update(T),Te=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ye.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ye.copy(pe.boundingSphere.center)),Ye.applyMatrix4(T.matrixWorld).applyMatrix4(Ie)),Array.isArray(Te)){const Ce=pe.groups;for(let Fe=0,He=Ce.length;Fe<He;Fe++){const we=Ce[Fe],rt=Te[we.materialIndex];rt&&rt.visible&&g.push(T,pe,rt,V,Ye.z,we)}}else Te.visible&&g.push(T,pe,Te,V,Ye.z,null)}}const re=T.children;for(let pe=0,Te=re.length;pe<Te;pe++)ea(re[pe],U,V,W)}function Hl(T,U,V,W){const N=T.opaque,re=T.transmissive,pe=T.transparent;p.setupLightsView(V),ie===!0&&se.setGlobalState(x.clippingPlanes,V),W&&De.viewport(I.copy(W)),N.length>0&&Or(N,U,V),re.length>0&&Or(re,U,V),pe.length>0&&Or(pe,U,V),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Vl(T,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Xi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?wr:si,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const re=p.state.transmissionRenderTarget[W.id],pe=W.viewport||I;re.setSize(pe.z,pe.w);const Te=x.getRenderTarget();x.setRenderTarget(re),x.getClearColor(Y),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),tt&&ke.render(V);const Ce=x.toneMapping;x.toneMapping=Mi;const Fe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ie===!0&&se.setGlobalState(x.clippingPlanes,W),Or(T,V,W),R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re),qe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let we=0,rt=U.length;we<rt;we++){const _t=U[we],yt=_t.object,cn=_t.geometry,at=_t.material,Re=_t.group;if(at.side===pn&&yt.layers.test(W.layers)){const $n=at.side;at.side=Jt,at.needsUpdate=!0,Wl(yt,V,W,cn,at,Re),at.side=$n,at.needsUpdate=!0,He=!0}}He===!0&&(R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re))}x.setRenderTarget(Te),x.setClearColor(Y,J),Fe!==void 0&&(W.viewport=Fe),x.toneMapping=Ce}function Or(T,U,V){const W=U.isScene===!0?U.overrideMaterial:null;for(let N=0,re=T.length;N<re;N++){const pe=T[N],Te=pe.object,Ce=pe.geometry,Fe=W===null?pe.material:W,He=pe.group;Te.layers.test(V.layers)&&Wl(Te,U,V,Ce,Fe,He)}}function Wl(T,U,V,W,N,re){T.onBeforeRender(x,U,V,W,N,re),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(x,U,V,W,T,re),N.transparent===!0&&N.side===pn&&N.forceSinglePass===!1?(N.side=Jt,N.needsUpdate=!0,x.renderBufferDirect(V,U,W,N,T,re),N.side=ii,N.needsUpdate=!0,x.renderBufferDirect(V,U,W,N,T,re),N.side=pn):x.renderBufferDirect(V,U,W,N,T,re),T.onAfterRender(x,U,V,W,N,re)}function zr(T,U,V){U.isScene!==!0&&(U=Et);const W=Le.get(T),N=p.state.lights,re=p.state.shadowsArray,pe=N.state.version,Te=Ae.getParameters(T,N.state,re,U,V),Ce=Ae.getProgramCacheKey(Te);let Fe=W.programs;W.environment=T.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(T.isMeshStandardMaterial?H:M).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Ge),Fe=new Map,W.programs=Fe);let He=Fe.get(Ce);if(He!==void 0){if(W.currentProgram===He&&W.lightsStateVersion===pe)return $l(T,Te),He}else Te.uniforms=Ae.getUniforms(T),T.onBeforeCompile(Te,x),He=Ae.acquireProgram(Te,Ce),Fe.set(Ce,He),W.uniforms=Te.uniforms;const we=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(we.clippingPlanes=se.uniform),$l(T,Te),W.needsLights=Bf(T),W.lightsStateVersion=pe,W.needsLights&&(we.ambientLightColor.value=N.state.ambient,we.lightProbe.value=N.state.probe,we.directionalLights.value=N.state.directional,we.directionalLightShadows.value=N.state.directionalShadow,we.spotLights.value=N.state.spot,we.spotLightShadows.value=N.state.spotShadow,we.rectAreaLights.value=N.state.rectArea,we.ltc_1.value=N.state.rectAreaLTC1,we.ltc_2.value=N.state.rectAreaLTC2,we.pointLights.value=N.state.point,we.pointLightShadows.value=N.state.pointShadow,we.hemisphereLights.value=N.state.hemi,we.directionalShadowMap.value=N.state.directionalShadowMap,we.directionalShadowMatrix.value=N.state.directionalShadowMatrix,we.spotShadowMap.value=N.state.spotShadowMap,we.spotLightMatrix.value=N.state.spotLightMatrix,we.spotLightMap.value=N.state.spotLightMap,we.pointShadowMap.value=N.state.pointShadowMap,we.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=He,W.uniformsList=null,He}function Xl(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Mo.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function $l(T,U){const V=Le.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function zf(T,U,V,W,N){U.isScene!==!0&&(U=Et),R.resetTextureUnits();const re=U.fog,pe=W.isMeshStandardMaterial?U.environment:null,Te=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ns,Ce=(W.isMeshStandardMaterial?H:M).get(W.envMap||pe),Fe=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,He=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),we=!!V.morphAttributes.position,rt=!!V.morphAttributes.normal,_t=!!V.morphAttributes.color;let yt=Mi;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(yt=x.toneMapping);const cn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,at=cn!==void 0?cn.length:0,Re=Le.get(W),$n=p.state.lights;if(ie===!0&&(ne===!0||T!==v)){const xn=T===v&&W.id===E;se.setState(W,T,xn)}let ct=!1;W.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==$n.state.version||Re.outputColorSpace!==Te||N.isBatchedMesh&&Re.batching===!1||!N.isBatchedMesh&&Re.batching===!0||N.isBatchedMesh&&Re.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Re.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Re.instancing===!1||!N.isInstancedMesh&&Re.instancing===!0||N.isSkinnedMesh&&Re.skinning===!1||!N.isSkinnedMesh&&Re.skinning===!0||N.isInstancedMesh&&Re.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Re.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Re.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Re.instancingMorph===!1&&N.morphTexture!==null||Re.envMap!==Ce||W.fog===!0&&Re.fog!==re||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==se.numPlanes||Re.numIntersection!==se.numIntersection)||Re.vertexAlphas!==Fe||Re.vertexTangents!==He||Re.morphTargets!==we||Re.morphNormals!==rt||Re.morphColors!==_t||Re.toneMapping!==yt||Re.morphTargetsCount!==at)&&(ct=!0):(ct=!0,Re.__version=W.version);let Rn=Re.currentProgram;ct===!0&&(Rn=zr(W,U,N));let Qi=!1,hn=!1,$s=!1;const Mt=Rn.getUniforms(),Nn=Re.uniforms;if(De.useProgram(Rn.program)&&(Qi=!0,hn=!0,$s=!0),W.id!==E&&(E=W.id,hn=!0),Qi||v!==T){De.buffers.depth.getReversed()?(oe.copy(T.projectionMatrix),Jp(oe),Zp(oe),Mt.setValue(O,"projectionMatrix",oe)):Mt.setValue(O,"projectionMatrix",T.projectionMatrix),Mt.setValue(O,"viewMatrix",T.matrixWorldInverse);const ci=Mt.map.cameraPosition;ci!==void 0&&ci.setValue(O,ze.setFromMatrixPosition(T.matrixWorld)),Ke.logarithmicDepthBuffer&&Mt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Mt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,hn=!0,$s=!0)}if(N.isSkinnedMesh){Mt.setOptional(O,N,"bindMatrix"),Mt.setOptional(O,N,"bindMatrixInverse");const xn=N.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Mt.setValue(O,"boneTexture",xn.boneTexture,R))}N.isBatchedMesh&&(Mt.setOptional(O,N,"batchingTexture"),Mt.setValue(O,"batchingTexture",N._matricesTexture,R),Mt.setOptional(O,N,"batchingIdTexture"),Mt.setValue(O,"batchingIdTexture",N._indirectTexture,R),Mt.setOptional(O,N,"batchingColorTexture"),N._colorsTexture!==null&&Mt.setValue(O,"batchingColorTexture",N._colorsTexture,R));const js=V.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&Oe.update(N,V,Rn),(hn||Re.receiveShadow!==N.receiveShadow)&&(Re.receiveShadow=N.receiveShadow,Mt.setValue(O,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Nn.envMap.value=Ce,Nn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(Nn.envMapIntensity.value=U.environmentIntensity),hn&&(Mt.setValue(O,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&Ff(Nn,$s),re&&W.fog===!0&&ue.refreshFogUniforms(Nn,re),ue.refreshMaterialUniforms(Nn,W,X,ee,p.state.transmissionRenderTarget[T.id]),Mo.upload(O,Xl(Re),Nn,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Mo.upload(O,Xl(Re),Nn,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Mt.setValue(O,"center",N.center),Mt.setValue(O,"modelViewMatrix",N.modelViewMatrix),Mt.setValue(O,"normalMatrix",N.normalMatrix),Mt.setValue(O,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const xn=W.uniformsGroups;for(let ci=0,li=xn.length;ci<li;ci++){const jl=xn[ci];k.update(jl,Rn),k.bind(jl,Rn)}}return Rn}function Ff(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Bf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,U,V){Le.get(T.texture).__webglTexture=U,Le.get(T.depthTexture).__webglTexture=V;const W=Le.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const V=Le.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,V=0){C=T,y=U,w=V;let W=!0,N=null,re=!1,pe=!1;if(T){const Ce=Le.get(T);if(Ce.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(Ce.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ce.__hasExternalTextures)R.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const we=T.depthTexture;if(Ce.__boundDepthTexture!==we){if(we!==null&&Le.has(we)&&(T.width!==we.image.width||T.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(pe=!0);const He=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[U])?N=He[U][V]:N=He[U],re=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?N=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?N=He[V]:N=He,I.copy(T.viewport),z.copy(T.scissor),B=T.scissorTest}else I.copy(Ee).multiplyScalar(X).floor(),z.copy(Xe).multiplyScalar(X).floor(),B=ot;if(De.bindFramebuffer(O.FRAMEBUFFER,N)&&W&&De.drawBuffers(T,N),De.viewport(I),De.scissor(z),De.setScissorTest(B),re){const Ce=Le.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ce.__webglTexture,V)}else if(pe){const Ce=Le.get(T.texture),Fe=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,V||0,Fe)}E=-1},this.readRenderTargetPixels=function(T,U,V,W,N,re,pe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(Te=Te[pe]),Te){De.bindFramebuffer(O.FRAMEBUFFER,Te);try{const Ce=T.texture,Fe=Ce.format,He=Ce.type;if(!Ke.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-W&&V>=0&&V<=T.height-N&&O.readPixels(U,V,W,N,$e.convert(Fe),$e.convert(He),re)}finally{const Ce=C!==null?Le.get(C).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,W,N,re,pe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(Te=Te[pe]),Te){const Ce=T.texture,Fe=Ce.format,He=Ce.type;if(!Ke.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-W&&V>=0&&V<=T.height-N){De.bindFramebuffer(O.FRAMEBUFFER,Te);const we=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.bufferData(O.PIXEL_PACK_BUFFER,re.byteLength,O.STREAM_READ),O.readPixels(U,V,W,N,$e.convert(Fe),$e.convert(He),0);const rt=C!==null?Le.get(C).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,rt);const _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kp(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,re),O.deleteBuffer(we),O.deleteSync(_t),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,V=0){T.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const W=Math.pow(2,-V),N=Math.floor(T.image.width*W),re=Math.floor(T.image.height*W),pe=U!==null?U.x:0,Te=U!==null?U.y:0;R.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,pe,Te,N,re),De.unbindTexture()},this.copyTextureToTexture=function(T,U,V=null,W=null,N=0){T.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let re,pe,Te,Ce,Fe,He,we,rt,_t;const yt=T.isCompressedTexture?T.mipmaps[N]:T.image;V!==null?(re=V.max.x-V.min.x,pe=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,Fe=V.min.y,He=V.isBox3?V.min.z:0):(re=yt.width,pe=yt.height,Te=yt.depth||1,Ce=0,Fe=0,He=0),W!==null?(we=W.x,rt=W.y,_t=W.z):(we=0,rt=0,_t=0);const cn=$e.convert(U.format),at=$e.convert(U.type);let Re;U.isData3DTexture?(R.setTexture3D(U,0),Re=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Re=O.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const $n=O.getParameter(O.UNPACK_ROW_LENGTH),ct=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Rn=O.getParameter(O.UNPACK_SKIP_PIXELS),Qi=O.getParameter(O.UNPACK_SKIP_ROWS),hn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,yt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),O.pixelStorei(O.UNPACK_SKIP_ROWS,Fe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,He);const $s=T.isDataArrayTexture||T.isData3DTexture,Mt=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Nn=Le.get(T),js=Le.get(U),xn=Le.get(Nn.__renderTarget),ci=Le.get(js.__renderTarget);De.bindFramebuffer(O.READ_FRAMEBUFFER,xn.__webglFramebuffer),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let li=0;li<Te;li++)$s&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(T).__webglTexture,N,He+li),T.isDepthTexture?(Mt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(U).__webglTexture,N,_t+li),O.blitFramebuffer(Ce,Fe,re,pe,we,rt,re,pe,O.DEPTH_BUFFER_BIT,O.NEAREST)):Mt?O.copyTexSubImage3D(Re,N,we,rt,_t+li,Ce,Fe,re,pe):O.copyTexSubImage2D(Re,N,we,rt,_t+li,Ce,Fe,re,pe);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Mt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Re,N,we,rt,_t,re,pe,Te,cn,at,yt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,N,we,rt,_t,re,pe,Te,cn,yt.data):O.texSubImage3D(Re,N,we,rt,_t,re,pe,Te,cn,at,yt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,N,we,rt,re,pe,cn,at,yt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,N,we,rt,yt.width,yt.height,cn,yt.data):O.texSubImage2D(O.TEXTURE_2D,N,we,rt,re,pe,cn,at,yt);O.pixelStorei(O.UNPACK_ROW_LENGTH,$n),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Rn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Qi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,hn),N===0&&U.generateMipmaps&&O.generateMipmap(Re),De.unbindTexture()},this.copyTextureToTexture3D=function(T,U,V=null,W=null,N=0){return T.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,V,W,N)},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){y=0,w=0,C=null,De.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class yl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gu extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class cv extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=mn,h=mn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jh extends bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new dt,Yh=new dt,oo=[],qh=new Yi,lv=new dt,Qs=new D,er=new Fs;class hv extends D{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),qh.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(qh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),er.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Yh.multiplyMatrices(n,ps),Qs.matrixWorld=Yh,Qs.raycast(e,oo);for(let o=0,a=oo.length;o<a;o++){const c=oo[o];c.instanceId=r,c.object=this,t.push(c)}oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cv(new Float32Array(s*this.count),s,this.count,dl,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _u extends Bs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Io=new L,Lo=new L,Kh=new dt,tr=new gl,ao=new Fs,Ra=new L,Jh=new L;class dv extends kt{constructor(e=new Ht,t=new _u){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Io.fromBufferAttribute(t,s-1),Lo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Io.distanceTo(Lo);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Kh.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Kh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),b=h.getX(_+1),S=co(this,e,tr,c,p,b);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=co(this,e,tr,c,_,g);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=co(this,e,tr,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=co(this,e,tr,c,m-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function co(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(Io.fromBufferAttribute(o,s),Lo.fromBufferAttribute(o,r),t.distanceSqToSegment(Io,Lo,Ra,Jh)>n)return;Ra.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ra);if(!(c<e.near||c>e.far))return{distance:c,point:Jh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Ms extends Zt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],r=[],o=[],a=new L,c=new dt;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ml extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uv extends Ml{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const lo=new L,Pa=new Sl,Ia=new Sl,La=new Sl;class xu extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(lo.subVectors(s[0],s[1]).add(s[0]),l=lo);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Pa.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,_,g),Ia.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,_,g),La.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ia.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),La.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Pa.calc(c),Ia.calc(c),La.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function fv(i,e){const t=1-i;return t*t*e}function pv(i,e){return 2*(1-i)*i*e}function mv(i,e){return i*i*e}function gr(i,e,t,n){return fv(i,e)+pv(i,t)+mv(i,n)}function gv(i,e){const t=1-i;return t*t*t*e}function _v(i,e){const t=1-i;return 3*t*t*i*e}function xv(i,e){return 3*(1-i)*i*i*e}function vv(i,e){return i*i*i*e}function _r(i,e,t,n,s){return gv(i,e)+_v(i,t)+xv(i,n)+vv(i,s)}class vu extends Wn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(e,s.x,r.x,o.x,a.x),_r(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yv extends Wn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(e,s.x,r.x,o.x,a.x),_r(e,s.y,r.y,o.y,a.y),_r(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yu extends Wn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mv extends Wn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends Wn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Su extends Wn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y),gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bu extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Zh(a,c.x,l.x,h.x,d.x),Zh(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var Fc=Object.freeze({__proto__:null,ArcCurve:uv,CatmullRomCurve3:xu,CubicBezierCurve:vu,CubicBezierCurve3:yv,EllipseCurve:Ml,LineCurve:yu,LineCurve3:Mv,QuadraticBezierCurve:Mu,QuadraticBezierCurve3:Su,SplineCurve:bu});class Sv extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Fc[s.type]().fromJSON(s))}return this}}class bv extends Sv{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yu(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Mu(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new vu(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Ml(e,t,n,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vo extends Ht{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,d=new L,u=new de,f=new L,m=new L,_=new L;let g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let b=0;b<=t;b++){const S=n+b*h*s,x=Math.sin(S),P=Math.cos(S);for(let y=0;y<=e.length-1;y++){d.x=e[y].x*x,d.y=e[y].y,d.z=e[y].x*P,o.push(d.x,d.y,d.z),u.x=b/t,u.y=y/(e.length-1),a.push(u.x,u.y);const w=c[3*y+0]*x,C=c[3*y+1],E=c[3*y+0]*P;l.push(w,C,E)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){const x=S+b*e.length,P=x,y=x+e.length,w=x+e.length+1,C=x+1;r.push(P,y,C),r.push(w,C,y)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.points,e.segments,e.phiStart,e.phiLength)}}class Un extends Vo{constructor(e=1,t=1,n=4,s=8){const r=new bv;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Un(e.radius,e.length,e.capSegments,e.radialSegments)}}class Rr extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new L,h=new de;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pe extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const _=[],g=n/2;let p=0;b(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function b(){const x=new L,P=new L;let y=0;const w=(t-e)/n;for(let C=0;C<=r;C++){const E=[],v=C/r,I=v*(t-e)+e;for(let z=0;z<=s;z++){const B=z/s,Y=B*c+a,J=Math.sin(Y),$=Math.cos(Y);P.x=I*J,P.y=-v*n+g,P.z=I*$,d.push(P.x,P.y,P.z),x.set(J,w,$).normalize(),u.push(x.x,x.y,x.z),f.push(B,1-v),E.push(m++)}_.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){const v=_[E][C],I=_[E+1][C],z=_[E+1][C+1],B=_[E][C+1];(e>0||E!==0)&&(h.push(v,I,B),y+=3),(t>0||E!==r-1)&&(h.push(I,z,B),y+=3)}l.addGroup(p,y,0),p+=y}function S(x){const P=m,y=new de,w=new L;let C=0;const E=x===!0?e:t,v=x===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*v,0),u.push(0,v,0),f.push(.5,.5),m++;const I=m;for(let z=0;z<=s;z++){const Y=z/s*c+a,J=Math.cos(Y),$=Math.sin(Y);w.x=E*$,w.y=g*v,w.z=E*J,d.push(w.x,w.y,w.z),u.push(0,v,0),y.x=J*.5+.5,y.y=$*.5*v+.5,f.push(y.x,y.y),m++}for(let z=0;z<s;z++){const B=P+z,Y=I+z;x===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Do extends Pe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Do(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pr extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const S=new L,x=new L,P=new L;for(let y=0;y<t.length;y+=3)f(t[y+0],S),f(t[y+1],x),f(t[y+2],P),c(S,x,P,b)}function c(b,S,x,P){const y=P+1,w=[];for(let C=0;C<=y;C++){w[C]=[];const E=b.clone().lerp(x,C/y),v=S.clone().lerp(x,C/y),I=y-C;for(let z=0;z<=I;z++)z===0&&C===y?w[C][z]=E:w[C][z]=E.clone().lerp(v,z/I)}for(let C=0;C<y;C++)for(let E=0;E<2*(y-C)-1;E++){const v=Math.floor(E/2);E%2===0?(u(w[C][v+1]),u(w[C+1][v]),u(w[C][v])):(u(w[C][v+1]),u(w[C+1][v+1]),u(w[C+1][v]))}}function l(b){const S=new L;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(b),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){const b=new L;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];const x=g(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(x,1-P)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){const S=o[b+0],x=o[b+2],P=o[b+4],y=Math.max(S,x,P),w=Math.min(S,x,P);y>.9&&w<.1&&(S<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,S){const x=b*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function m(){const b=new L,S=new L,x=new L,P=new L,y=new de,w=new de,C=new de;for(let E=0,v=0;E<r.length;E+=9,v+=6){b.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),y.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),P.copy(b).add(S).add(x).divideScalar(3);const I=g(P);_(y,v+0,b,I),_(w,v+2,S,I),_(C,v+4,x,I)}}function _(b,S,x,P){P<0&&b.x===1&&(o[S]=b.x-1),x.x===0&&x.z===0&&(o[S]=P/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.vertices,e.indices,e.radius,e.details)}}class Wo extends Pr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wo(e.radius,e.detail)}}class bl extends Pr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bl(e.radius,e.detail)}}class Ir extends Pr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ir(e.radius,e.detail)}}class Hs extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=e;const u=(t-e)/s,f=new L,m=new de;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const b=p+g,S=b,x=b+n+1,P=b+n+2,y=b+1;a.push(S,x,y),a.push(x,P,y)}}this.setIndex(a),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ue extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new L,u=new L,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const b=[],S=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){const y=P/t;d.x=-e*Math.cos(s+y*r)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(s+y*r)*Math.sin(o+S*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(y+x,1-S),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const S=h[p][b+1],x=h[p][b],P=h[p+1][b],y=h[p+1][b+1];(p!==0||o>0)&&f.push(S,x,y),(p!==n-1||c<Math.PI)&&f.push(x,P,y)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ue(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ri extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,d=new L,u=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(_,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class El extends Ht{constructor(e=new Su(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new de;let h=new L;const d=[],u=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function _(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),b(),p()}function g(S){h=e.getPointAt(S/t,h);const x=o.normals[S],P=o.binormals[S];for(let y=0;y<=s;y++){const w=y/s*Math.PI*2,C=Math.sin(w),E=-Math.cos(w);c.x=E*x.x+C*P.x,c.y=E*x.y+C*P.y,c.z=E*x.z+C*P.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let x=1;x<=s;x++){const P=(s+1)*(S-1)+(x-1),y=(s+1)*S+(x-1),w=(s+1)*S+x,C=(s+1)*(S-1)+x;m.push(P,y,C),m.push(y,w,C)}}function b(){for(let S=0;S<=t;S++)for(let x=0;x<=s;x++)l.x=S/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new El(new Fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Cn extends Bs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tl extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ev extends Tl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Da=new dt,Qh=new L,ed=new L;class Eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qh),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const td=new dt,nr=new L,ka=new L;class Tv extends Eu{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(e.matrixWorld),n.position.copy(nr),ka.copy(n.position),ka.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ka),n.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}}class Cl extends Tl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Cv extends Eu{constructor(){super(new hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wv extends Tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Cv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const nd=new dt;class Av{constructor(e,t,n=0,s=1/0){this.ray=new gl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _l,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(e,t=!0,n=[]){return Bc(e,this,n,t),n.sort(id),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bc(e[s],this,n,t);return n.sort(id),n}}function id(i,e){return i.distance-e.distance}function Bc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Bc(r[o],e,t,!0)}}const sd=new L;let ho,Ua;class Rv extends kt{constructor(e=new L(0,0,1),t=new L(0,0,0),n=1,s=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",ho===void 0&&(ho=new Ht,ho.setAttribute("position",new st([0,0,0,0,1,0],3)),Ua=new Pe(0,.5,1,5,1),Ua.translate(0,-.5,0)),this.position.copy(t),this.line=new dv(ho,new _u({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new D(Ua,new Ut({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{sd.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(sd,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);function Pv(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ht;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=rd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const m=rd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function rd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new bn(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){const _=h.getComponent(u,m);a.setComponent(u+d,m,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Vs(i,{exclude:e=new Set,cellSize:t=24}={}){i.updateWorldMatrix(!0,!0);const n=new Map,s=i.matrixWorld.clone().invert(),r=new L,o=l=>{var h,d;if(!(e.has(l)||!l.visible||l.isInstancedMesh||l.isSkinnedMesh)){if(l.isMesh&&!Array.isArray(l.material)&&!l.material.transparent&&l.children.length===0&&((h=l.geometry)!=null&&h.attributes.normal)&&((d=l.geometry)!=null&&d.attributes.uv)){l.getWorldPosition(r);const u=Object.entries(l.geometry.attributes).map(([m,_])=>`${m}:${_.itemSize}:${_.normalized}`).sort().join("|"),f=`${l.material.uuid}:${l.castShadow}:${l.receiveShadow}:${Math.floor(r.x/t)}:${Math.floor(r.z/t)}:${u}`;n.has(f)||n.set(f,[]),n.get(f).push(l)}for(const u of l.children)o(u)}};o(i);let a=0,c=0;for(const l of n.values()){if(l.length<2)continue;const h=l.map(f=>{const m=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();return m.clearGroups(),m.applyMatrix4(new dt().multiplyMatrices(s,f.matrixWorld)),m}),d=Pv(h,!1);if(h.forEach(f=>f.dispose()),!d)continue;d.computeBoundingBox(),d.computeBoundingSphere();const u=new D(d,l[0].material);u.name="static-batch",u.userData.surfaceDetailed=l.every(f=>f.userData.surfaceDetailed),u.castShadow=l[0].castShadow,u.receiveShadow=l[0].receiveShadow,u.matrixAutoUpdate=!1;for(const f of l)f.removeFromParent();i.add(u),a+=l.length,c++}return{before:a,after:c,saved:a-c}}const ir=new L;function yn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ir.copy(e),ir[n]=0,ir.normalize();const l=.5*o/(o+a),h=1-ir.angleTo(i)/c;return Math.sign(ir[t])===1?h*l:a/(o+a)+l+l*(1-h)}class Gc extends ge{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,m=new L,_=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/f)){case 0:m.set(1,0,0),u[p+0]=yn(m,c,"z","y",r,n),u[p+1]=1-yn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),u[p+0]=1-yn(m,c,"z","y",r,n),u[p+1]=1-yn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),u[p+0]=1-yn(m,c,"x","z",r,e),u[p+1]=yn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-yn(m,c,"x","z",r,e),u[p+1]=1-yn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-yn(m,c,"x","y",r,e),u[p+1]=1-yn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),u[p+0]=yn(m,c,"x","y",r,e),u[p+1]=1-yn(m,c,"y","x",r,t);break}}}const Na=new Map;function Mn(i,e=.8,t=0){const n=`${i}/${e}/${t}`;return Na.has(n)||Na.set(n,new Cn({color:i,roughness:e,metalness:t})),Na.get(n)}function Iv(i=15087942){const e=new We,t=new We;e.add(t),e.name="Human chef — white uniform / black trousers";const n=Mn(12155992,.86),s=Mn(16184297,.93),r=Mn(1382429,.94),o=Mn(1052948,.48),a=Mn(2300438);function c(x,P,y,w,C,E,v=1,I=1,z=1){const B=new D(P,y);return B.position.set(w,C,E),B.scale.set(v,I,z),B.castShadow=!0,B.receiveShadow=!0,x.add(B),B}const l=(x,P,y,w,C,E,v,I,z)=>c(x,new Gc(P,y,w,1,C),E,v,I,z),h=[];for(const x of[-1,1]){const P=new We;P.position.set(x*.135,.69,0),e.add(P),h.push(P),c(P,new Un(.105,.36,4,10),r,0,-.27,0,1,1,.95),l(P,.205,.105,.33,.035,o,0,-.625,.055)}const d=c(t,new Vo([new de(.21,0),new de(.23,.12),new de(.25,.35),new de(.29,.51),new de(.19,.61)],18),s,0,.68,0,1,1,.68);l(t,.43,.055,.27,.015,r,0,.7,0),c(t,new Pe(.075,.095,.16,12),n,0,1.33,0);const u=c(t,new Ue(1,18,14),n,0,1.49,.008,.145,.205,.145);c(t,new Ue(1,12,8),a,0,1.6,-.015,.15,.11,.14);for(const x of[-1,1])c(t,new Ue(.035,8,6),n,x*.145,1.49,.005,.55,1,.8),c(t,new Ue(.022,8,6),Mn(15131353),x*.055,1.515,.139,1,.52,.4),c(t,new Ue(.01,8,6),a,x*.055,1.515,.147,1,1,.5),l(t,.047,.012,.012,.003,a,x*.055,1.55,.139);c(t,new Ue(.027,8,8),n,0,1.48,.151,.65,1.2,1.05),l(t,.064,.012,.009,.003,Mn(7489082),0,1.405,.135),l(t,.07,.018,.018,.005,a,0,1.44,.148);for(const x of[-1,1]){const P=l(t,.095,.09,.035,.012,s,x*.055,1.27,.11);P.rotation.z=x*.4}l(t,.018,.44,.014,.003,Mn(14276042),0,.98,.18),l(t,.1,.1,.015,.009,s,.115,1.11,.17);for(let x=0;x<4;x++)c(t,new Ue(.012,6,6),r,.031,1.16-x*.105,.184,1,1,.5);l(t,.065,.035,.018,.004,Mn(i),-.13,1.14,.17);const f=[];for(const x of[-1,1]){const P=new We;P.position.set(x*.25,1.22,0),e.add(P),f.push(P);const y=c(P,new Un(.075,.16,4,10),s,x*.048,-.11,.015);y.rotation.z=x*.14,c(P,new Un(.06,.13,4,10),s,x*.075,-.31,.06)}const m=c(e,new Ue(.062,10,8),n,-.33,.81,.13,1,1.12,.75),_=c(e,new Ue(.062,10,8),n,.33,.81,.13,1,1.12,.75);c(t,new Pe(.151,.15,.13,20),s,0,1.705,0),c(t,new Pe(.18,.148,.22,24),s,0,1.875,0,1,1,.86),c(t,new Ue(.183,20,12),s,0,1.985,0,1,.43,.86);for(let x=0;x<16;x++){let P=x*Math.PI/8;c(t,new Pe(.003,.003,.2,4),Mn(14999765),Math.sin(P)*.174,1.88,Math.cos(P)*.15)}const g=new We;g.position.set(0,.98,.5),e.add(g);const p=new We;p.position.set(.36,.88,.25),e.add(p);const b=c(p,new Pe(.025,.025,.38,8),o,0,0,.19);b.rotation.x=Math.PI/2,c(p,new Pe(.2,.18,.055,20),Mn(3752007,.32,.75),0,0,.45),p.visible=!1;const S=new We;S.position.y=2.18,e.add(S);for(let x=0;x<4;x++){let P=x*Math.PI/2;c(S,new Ir(.06),Mn(16764740),Math.cos(P)*.25,0,Math.sin(P)*.25)}return S.visible=!1,Vs(t,{cellSize:100}),e.userData={handL:m,handR:_,carryAnchor:g,body:d,head:u,panGroup:p,dizzyGroup:S,humanRig:{legs:h,sleeves:f,lastX:0,lastZ:0,phase:0,ready:!1}},e}function uo(i,e){const t=i==null?void 0:i.userData.humanRig;if(!t)return;const n=t.ready?Math.hypot(i.position.x-t.lastX,i.position.z-t.lastZ):0;t.lastX=i.position.x,t.lastZ=i.position.z,t.ready=!0;const s=n>5e-4&&n<1&&!i.userData.riding;s&&(t.phase+=n*7);const r=s?Math.sin(t.phase)*.4:0,o=Math.min(1,e*16);t.legs[0].rotation.x+=(r-t.legs[0].rotation.x)*o,t.legs[1].rotation.x+=(-r-t.legs[1].rotation.x)*o,t.sleeves[0].rotation.x+=((t.carrying?-.8:-r*.5)-t.sleeves[0].rotation.x)*o,t.sleeves[1].rotation.x+=((t.carrying?-.8:r*.5)-t.sleeves[1].rotation.x)*o;for(let a=0;a<2;a++)(a===0?i.userData.handL:i.userData.handR).position.set((a===0?-1:1)*(t.carrying?.26:.33),t.carrying?.96:.81,t.carrying?.4:.13-Math.sin(t.sleeves[a].rotation.x)*.35)}const Nt={porotta:{id:"porotta",name:"കേരള പൊറോട്ട (Porotta)",emoji:"🫓",color:15120509,station:"pantry_bakery"},rice:{id:"rice",name:"കൈമ അരി (Biryani Rice)",emoji:"🍚",color:16448250,station:"pantry_bakery"},pathiri:{id:"pathiri",name:"നൈസ് പത്തിരി / അപ്പം (Pathiri)",emoji:"🥞",color:16777215,station:"pantry_bakery"},maida_dough:{id:"maida_dough",name:"മൈദ മാവ് (Batter/Dough)",emoji:"🥣",color:15984043,station:"pantry_bakery"},meat:{id:"meat",name:"നാടൻ ബീഫ് (Fresh Beef)",emoji:"🥩",color:12071722,station:"pantry_protein"},chicken:{id:"chicken",name:"നാടൻ ചിക്കൻ (Chicken)",emoji:"🍗",color:15906978,station:"pantry_protein"},fish:{id:"fish",name:"കരിമീൻ / അയല (Fresh Fish)",emoji:"🐟",color:6583435,station:"pantry_protein"},kallummakaya:{id:"kallummakaya",name:"കല്ലുമ്മക്കായ (Mussels)",emoji:"🦪",color:3359061,station:"pantry_protein"},egg:{id:"egg",name:"നാടൻ മുട്ട (Egg)",emoji:"🥚",color:16774102,station:"pantry_protein"},pazham:{id:"pazham",name:"നേന്ത്രപ്പഴം (Nendran Banana)",emoji:"🍌",color:16436245,station:"pantry_produce"},onion:{id:"onion",name:"സവാള & തക്കാളി (Onion/Tomato)",emoji:"🧅",color:12616956,station:"pantry_produce"},tapioca:{id:"tapioca",name:"നാടൻ കപ്പ (Kappa/Tapioca)",emoji:"🥔",color:14071176,station:"pantry_produce"},lemon_fruit:{id:"lemon_fruit",name:"നാരങ്ങ & ഫ്രൂട്ട്സ് (Lemon/Fruit)",emoji:"🍋",color:8702998,station:"pantry_produce"},spice:{id:"spice",name:"കോഴിക്കോടൻ മസാല (Malabar Masala)",emoji:"🌶️",color:14178090,station:"pantry_dairy"},tea_powder:{id:"tea_powder",name:"ചായപ്പൊടി & ഏലയ്ക്ക (Tea/Cardamom)",emoji:"☕",color:4860952,station:"pantry_dairy"},milk_ice:{id:"milk_ice",name:"പാൽ & സർബത്ത് ഐസ് (Milk & Ice)",emoji:"🥛",color:15792639,station:"pantry_dairy"},ghee_sweet:{id:"ghee_sweet",name:"നെയ്യ് & ശർക്കര (Ghee & Jaggery)",emoji:"🍯",color:16096779,station:"pantry_dairy"}},Hc={sliced_pazham:{id:"sliced_pazham",name:"അരിഞ്ഞ നേന്ത്രപ്പഴം (Sliced Pazham)",emoji:"🍌🔪",color:16638023},fried_pazham:{id:"fried_pazham",name:"മൊരിഞ്ഞ പഴം (Fried Pazham)",emoji:"🍌✨",color:15381256},chopped_meat:{id:"chopped_meat",name:"നുറുക്കിയ ബീഫ് (Cut Beef)",emoji:"🥩🔪",color:10033947},cooked_meat:{id:"cooked_meat",name:"ബീഫ് റോസ്റ്റ് / വരട്ടിയത് (Beef Roast)",emoji:"🍖🔥",color:6038552},chopped_chicken:{id:"chopped_chicken",name:"കട്ട് ചെയ്ത ചിക്കൻ (Cut Chicken)",emoji:"🍗🔪",color:15115662},cooked_chicken:{id:"cooked_chicken",name:"ചിക്കൻ റോസ്റ്റ് / മസാല (Chicken Roast)",emoji:"🍛",color:13198376},fried_chicken:{id:"fried_chicken",name:"പൊരിച്ച ചിക്കൻ (Fried Chicken)",emoji:"🍗✨",color:14251812},chopped_fish:{id:"chopped_fish",name:"മസാല തേച്ച മീൻ (Cleaned Fish)",emoji:"🐟🔪",color:15680580},fried_fish:{id:"fried_fish",name:"പൊരിച്ച മീൻ (Crispy Fish Fry)",emoji:"🐟✨",color:11817737},cooked_fish:{id:"cooked_fish",name:"മീൻ മുളകിട്ടത് (Fish Curry)",emoji:"🍲🐟",color:14427686},cleaned_kallummakaya:{id:"cleaned_kallummakaya",name:"നിറച്ച കല്ലുമ്മക്കായ (Stuffed Mussels)",emoji:"🦪🔪",color:14251782},fried_kallummakaya:{id:"fried_kallummakaya",name:"കല്ലുമ്മക്കായ പൊരിച്ചത് (Fried Arikkadukka)",emoji:"🦪✨",color:9584654},cooked_rice:{id:"cooked_rice",name:"നെയ്ച്ചോറ് / ബിരിയാണി ചോറ് (Cooked Kaima Rice)",emoji:"🍚✨",color:16710083},cooked_egg:{id:"cooked_egg",name:"മുട്ട റോസ്റ്റ് / പുഴുങ്ങിയത് (Cooked Egg)",emoji:"🍳",color:16765286},chopped_onion:{id:"chopped_onion",name:"അരിഞ്ഞ ഉള്ളി & തക്കാളി (Sliced Onion)",emoji:"🧅🔪",color:15235577},fried_onion_vada:{id:"fried_onion_vada",name:"മൊരിഞ്ഞ ഉള്ളി വട (Fried Onion Vada)",emoji:"🍩✨",color:12730636},chopped_tapioca:{id:"chopped_tapioca",name:"കൊത്തിയ കപ്പ (Cut Kappa)",emoji:"🥔🔪",color:16708551},cooked_tapioca:{id:"cooked_tapioca",name:"വേവിച്ച കപ്പ (Boiled Kappa)",emoji:"🍲✨",color:16436245},chopped_fruit:{id:"chopped_fruit",name:"നുറുക്കിയ പഴങ്ങൾ & നാരങ്ങ (Cut Fruits)",emoji:"🍋🔪",color:10741301}},Xo={chop:{pazham:"sliced_pazham",meat:"chopped_meat",chicken:"chopped_chicken",fish:"chopped_fish",kallummakaya:"cleaned_kallummakaya",onion:"chopped_onion",tapioca:"chopped_tapioca",lemon_fruit:"chopped_fruit"},grill:{rice:"cooked_rice",meat:"cooked_meat",chopped_meat:"cooked_meat",chicken:"cooked_chicken",chopped_chicken:"cooked_chicken",fish:"cooked_fish",chopped_fish:"cooked_fish",egg:"cooked_egg",tapioca:"cooked_tapioca",chopped_tapioca:"cooked_tapioca"},fryer:{sliced_pazham:"fried_pazham",pazham:"fried_pazham",chopped_chicken:"fried_chicken",chicken:"fried_chicken",chopped_fish:"fried_fish",fish:"fried_fish",cleaned_kallummakaya:"fried_kallummakaya",kallummakaya:"fried_kallummakaya",chopped_onion:"fried_onion_vada"}},Vn=[{id:"pazham_pori",name:"കോഴിക്കോടൻ പഴം പൊരി (Pazham Pori)",emoji:"🍌✨",category:"ചായക്കട പലഹാരം",minHotelLevel:1,unlockCost:0,price:22,color:16436245,accentColor:14251782,shape:"fries",components:["fried_pazham","maida_dough"],guide:"നേന്ത്രപ്പഴം (Pazham) അരിഞ്ഞ് പൊരിക്കുക + മൈദ മാവ് (Maida) -> Plate"},{id:"sulaimani_tea",name:"കോഴിക്കോടൻ സുലൈമാനി (Sulaimani)",emoji:"☕🍋",category:"ചായ & സർബത്ത്",minHotelLevel:1,unlockCost:0,price:18,color:8138002,accentColor:16436245,shape:"cup",stationBake:"drink",components:["tea_powder","chopped_fruit"],guide:"ചായപ്പൊടി (Tea) + അരിഞ്ഞ നാരങ്ങ (Cut Lemon) പ്ലേറ്റിൽ വെച്ച് -> ചായ കൗണ്ടറിൽ (Drink Bar) തിളപ്പിക്കുക!"},{id:"porotta_beef",name:"കേരള പൊറോട്ട & ബീഫ് ഫ്രൈ (Porotta & Beef)",emoji:"🫓🥩",category:"റഹ്മത്ത് സ്പെഷ്യൽ",minHotelLevel:1,unlockCost:0,price:38,color:14254635,accentColor:6038552,shape:"burger",components:["porotta","cooked_meat","chopped_onion"],guide:"പൊറോട്ട + ബീഫ് റോസ്റ്റ് (Grill Beef) + അരിഞ്ഞ സവാള (Chop Onion) -> Plate"},{id:"pathiri_egg_roast",name:"നൈസ് പത്തിരി & മുട്ട റോസ്റ്റ് (Pathiri & Egg)",emoji:"🥞🍳",category:"പ്രാതൽ (Breakfast)",minHotelLevel:1,unlockCost:0,price:30,color:16777215,accentColor:15357964,shape:"plate_flat",components:["pathiri","cooked_egg","chopped_onion"],guide:"പത്തിരി + മുട്ട റോസ്റ്റ് (Grill Egg) + അരിഞ്ഞ സവാള -> Plate"},{id:"ulli_vada",name:"നല്ല മൊരിഞ്ഞ ഉള്ളിവട (Crispy Ulli Vada)",emoji:"🧅🍩",category:"ചായക്കട പലഹാരം",minHotelLevel:1,unlockCost:85,price:26,color:12730636,accentColor:16707722,shape:"croissant",components:["fried_onion_vada","maida_dough"],guide:"സവാള അരിഞ്ഞ് (Chop Onion) എണ്ണയിൽ പൊരിക്കുക (Fryer) + മൈദ മാവ് -> Plate"},{id:"kulukki_sarbath",name:"കോഴിക്കോടൻ കുലുക്കി സർബത്ത് (Kulukki)",emoji:"🍹🌶️",category:"ചായ & സർബത്ത്",minHotelLevel:1,unlockCost:95,price:28,color:8702998,accentColor:15792639,shape:"cup",stationBake:"drink",components:["chopped_fruit","milk_ice"],guide:"അരിഞ്ഞ നാരങ്ങ/ഫ്രൂട്ട്സ് + ഐസ് (Milk/Ice) -> Drink Bar-ൽ കുലുക്കി എടുക്കുക!"},{id:"kallummakaya_fry",name:"കല്ലുമ്മക്കായ നിറച്ചു പൊരിച്ചത് (Arikkadukka)",emoji:"🦪🔥",category:"മലബാർ പലഹാരം",minHotelLevel:2,unlockCost:140,price:48,color:9584654,accentColor:14178090,shape:"sushi",components:["fried_kallummakaya","spice"],guide:"കല്ലുമ്മക്കായ (Mussels) അരിഞ്ഞ് പൊരിക്കുക (Fry) + മലബാർ മസാല -> Plate"},{id:"chicken_65",name:"കോഴിക്കോടൻ ചിക്കൻ 65 (Malabar Chicken 65)",emoji:"🍗🌶️",category:"ഫ്രൈ സ്പെഷ്യൽ",minHotelLevel:2,unlockCost:155,price:52,color:14427686,accentColor:16707722,shape:"bucket",components:["fried_chicken","spice","chopped_onion"],guide:"പൊരിച്ച ചിക്കൻ (Fry Chicken) + മസാല + അരിഞ്ഞ സവാള -> Plate"},{id:"rahmath_beef_biryani",name:"റഹ്മത്ത് സ്പെഷ്യൽ ബീഫ് ബിരിയാണി (Beef Biryani)",emoji:"🍛🥩",category:"റഹ്മത്ത് സിഗ്നേച്ചർ",minHotelLevel:2,unlockCost:220,price:78,color:16096779,accentColor:6038552,shape:"bowl",components:["cooked_rice","cooked_meat","spice","chopped_onion"],guide:"വേവിച്ച ബിരിയാണി അരി (Grill Rice) + ബീഫ് റോസ്റ്റ് + മസാല + അരിഞ്ഞ സവാള -> Plate!"},{id:"kozhikode_chicken_biryani",name:"കോഴിക്കോടൻ ദം ചിക്കൻ ബിരിയാണി (Dum Biryani)",emoji:"🍛🍗",category:"റഹ്മത്ത് സിഗ്നേച്ചർ",minHotelLevel:2,unlockCost:240,price:82,color:16498468,accentColor:13198376,shape:"bowl",components:["cooked_rice","cooked_chicken","spice","cooked_egg"],guide:"വേവിച്ച ബിരിയാണി അരി (Grill Rice) + ചിക്കൻ റോസ്റ്റ് + മസാല + പുഴുങ്ങിയ മുട്ട -> Plate!"},{id:"neychoru_beef",name:"മലബാർ നെയ്ച്ചോറും ബീഫ് വരട്ടിയതും (Ghee Rice)",emoji:"🍚🥩",category:"മലബാർ സദ്യ",minHotelLevel:3,unlockCost:260,price:74,color:16710083,accentColor:7024674,shape:"bowl",components:["cooked_rice","ghee_sweet","cooked_meat"],guide:"വേവിച്ച കൈമ അരി (Grill Rice) + നെയ്യ് (Ghee) + ബീഫ് വരട്ടിയത് -> Plate"},{id:"pathiri_chicken_curry",name:"നൈസ് പത്തിരിയും തേങ്ങാപ്പാൽ ചിക്കനും",emoji:"🥞🍛",category:"മലബാർ സ്പെഷ്യൽ",minHotelLevel:3,unlockCost:230,price:68,color:16777215,accentColor:14251782,shape:"plate_flat",components:["pathiri","cooked_chicken","spice"],guide:"പത്തിരി + ചിക്കൻ കറി (Grill Chicken) + മസാല -> Plate"},{id:"kappa_meen_curry",name:"കപ്പയും മുളകിട്ട മീൻ കറിയും (Kappa & Fish)",emoji:"🍲🐟",category:"നാടൻ വിഭവങ്ങൾ",minHotelLevel:3,unlockCost:280,price:76,color:16436245,accentColor:14427686,shape:"bowl",components:["cooked_tapioca","cooked_fish","spice"],guide:"വേവിച്ച കപ്പ (Grill Tapioca) + മീൻ കറി (Grill Fish) + മസാല -> Plate"},{id:"karimeen_pollichathu",name:"വാഴയിലയിൽ കരിമീൻ പൊള്ളിച്ചത് (Karimeen)",emoji:"🐟🔥",category:"സീഫുഡ് സ്പെഷ്യൽ",minHotelLevel:3,unlockCost:310,price:85,color:11817737,accentColor:1483594,shape:"steak",components:["fried_fish","chopped_onion","spice"],guide:"പൊരിച്ച കരിമീൻ (Fry Fish) + അരിഞ്ഞ ഉള്ളി + മസാല -> Plate"},{id:"pazham_nirachathu",name:"കോഴിക്കോടൻ പഴം നിറച്ചത് (Stuffed Banana)",emoji:"🍌🍯",category:"മലബാർ പലഹാരം",minHotelLevel:3,unlockCost:250,price:64,color:16096779,accentColor:16774102,shape:"croissant",stationBake:"oven",components:["sliced_pazham","egg","ghee_sweet"],guide:"അരിഞ്ഞ നേന്ത്രപ്പഴം + മുട്ട + നെയ്യ്/ശർക്കര പ്ലേറ്റിൽ വെച്ച് -> ഓവനിൽ (Oven) ബേക്ക് ചെയ്യുക!"},{id:"chatti_pathiri",name:"മലബാർ ചട്ടിപ്പത്തിരി (Chatti Pathiri)",emoji:"🥧🍗",category:"മലബാർ പലഹാരം",minHotelLevel:4,unlockCost:360,price:92,color:15381256,accentColor:13198376,shape:"pizza",stationBake:"oven",components:["pathiri","cooked_chicken","egg","spice"],guide:"പത്തിരി + ചിക്കൻ റോസ്റ്റ് + മുട്ട + മസാല പ്ലേറ്റിൽ വെച്ച് -> ഓവനിൽ (Oven) ചുട്ടെടുക്കുക!"},{id:"kuttichira_fish_biryani",name:"കുറ്റിച്ചിറ മീൻ ദം ബിരിയാണി (Fish Biryani)",emoji:"🍛🐟",category:"റഹ്മത്ത് സിഗ്നേച്ചർ",minHotelLevel:4,unlockCost:420,price:98,color:16638023,accentColor:11817737,shape:"bowl",components:["cooked_rice","fried_fish","spice","chopped_onion"],guide:"വേവിച്ച ബിരിയാണി അരി + പൊരിച്ച മീൻ + മസാല + സവാള -> Plate"},{id:"mutta_mala",name:"കോഴിക്കോടൻ മുട്ടമാല & പിഞ്ഞാണത്തപ്പം",emoji:"🍮✨",category:"മലബാർ മധുരം",minHotelLevel:4,unlockCost:390,price:88,color:16436245,accentColor:16777215,shape:"cake",stationBake:"oven",components:["egg","ghee_sweet","milk_ice"],guide:"മുട്ട + നെയ്യ്/പഞ്ചസാര + പാൽ പ്ലേറ്റിൽ വെച്ച് -> ഓവനിൽ (Oven) തയ്യാറാക്കുക!"},{id:"kozhikode_black_halwa",name:"മിഠായിത്തെരുവ് കറുത്ത ഹൽവ (Kozhikode Halwa)",emoji:"🟫✨",category:"മലബാർ മധുരം",minHotelLevel:5,unlockCost:480,price:105,color:3873035,accentColor:16498468,shape:"cake",stationBake:"oven",components:["maida_dough","ghee_sweet","spice"],guide:"മൈദ മാവ് + നെയ്യ് & ശർക്കര + ഏലയ്ക്ക/മസാല -> ഓവനിൽ (Oven) വരട്ടിയെടുക്കുക!"},{id:"royal_falooda",name:"കോഴിക്കോട് റോയൽ ഐസ്ക്രീം ഫലൂദ (Falooda)",emoji:"🍨👑",category:"മലബാർ മധുരം",minHotelLevel:5,unlockCost:520,price:112,color:16020150,accentColor:16707722,shape:"cup",stationBake:"drink",components:["milk_ice","chopped_fruit","ghee_sweet"],guide:"പാൽ & ഐസ് + നുറുക്കിയ പഴങ്ങൾ + തേൻ/നെയ്യ് -> Drink Bar-ൽ മിക്സ് ചെയ്യുക!"}],En=[{level:1,name:"റഹ്മത്ത് തട്ടുകട (Thattukada)",stars:"⭐",cost:0,tables:2,tipMultiplier:1,patienceBonus:0,wallColor:4871528,floorColor1:14208964,floorColor2:12365986,accentColor:14711391,desc:"കോഴിക്കോട് തട്ടുകട തുടക്കം — 2 ടേബിളുകൾ!"},{level:2,name:"റഹ്മത്ത് ചായക്കട (Chayakada)",stars:"⭐✨",cost:320,tables:3,tipMultiplier:1.12,patienceBonus:3,wallColor:4020864,floorColor1:15125682,floorColor2:14530706,accentColor:16032353,desc:"Table #3 + ചൂട് സുലൈമാനി & പഴംപൊരി + +12% ടിപ്പ്!"},{level:3,name:"റഹ്മത്ത് 2-നില ഫാമിലി ഹോട്ടൽ (2 Floors!)",stars:"⭐⭐",cost:780,tables:6,floors:2,tipMultiplier:1.25,patienceBonus:6,wallColor:2837593,floorColor1:15066597,floorColor2:13621468,accentColor:2792847,desc:"🏢 2-ാം നില (2nd Floor Dining Balcony + ഗോവണി) തുറക്കുന്നു! 6 ടേബിളുകൾ + +25% ടിപ്പ്!"},{level:4,name:"റഹ്മത്ത് A/C ഡബിൾ ഡെക്കർ റെസ്റ്റോറന്റ്",stars:"⭐⭐✨",cost:1550,tables:7,floors:2,tipMultiplier:1.4,patienceBonus:9,wallColor:1920649,floorColor1:16446429,floorColor2:13161913,accentColor:46296,desc:"🏢 2 നില A/C ഫാമിലി ഹാൾ + ഗ്ലാസ് ബാൽക്കണി + 7 ടേബിളുകൾ + +40% ടിപ്പ്!"},{level:5,name:"കോഴിക്കോട് റഹ്മത്ത് ബിരിയാണി പാലസ്",stars:"⭐⭐⭐",cost:2800,tables:8,floors:2,tipMultiplier:1.58,patienceBonus:12,wallColor:6040126,floorColor1:15985116,floorColor2:13935475,accentColor:15320170,desc:"🏢 2-ാം നില VIP ഡൈനിങ് + റെഡ് കാർപെറ്റ് + 8 ടേബിളുകൾ + +58% ടിപ്പ്!"},{level:6,name:"റഹ്മത്ത് മലബാർ പ്ലാസ",stars:"⭐⭐⭐✨",cost:4600,tables:9,floors:2,tipMultiplier:1.78,patienceBonus:15,wallColor:1779259,floorColor1:14744572,floorColor2:10011097,accentColor:5032432,desc:"🏢 9 ടേബിളുകൾ + നിയോൺ ആർച്ച് + ഫൗണ്ടൻ ലോഞ്ച് + +78% ടിപ്പ്!"},{level:7,name:"റഹ്മത്ത് റോയൽ ദർബാർ",stars:"⭐⭐⭐⭐",cost:7200,tables:10,floors:2,tipMultiplier:2,patienceBonus:18,wallColor:3937858,floorColor1:16775399,floorColor2:15124597,accentColor:16760331,desc:"🏢 10 റോയൽ ടേബിളുകൾ (Ground + 2nd Floor Full) + ഗോൾഡ് ഡോം + +100% ടിപ്പ്!"},{level:8,name:"റഹ്മത്ത് 5-സ്റ്റാർ റിസോർട്ട്",stars:"⭐⭐⭐⭐✨",cost:11e3,tables:11,floors:2,tipMultiplier:2.22,patienceBonus:22,wallColor:1328431,floorColor1:16054772,floorColor2:10738097,accentColor:16765286,desc:"🏢 11 VIP ടേബിളുകൾ + എമറാൾഡ് പാലസ് ഡിസൈൻ + +122% ടിപ്പ്!"},{level:9,name:"റഹ്മത്ത് ഇന്റർനാഷണൽ (GCC Edition)",stars:"⭐⭐⭐⭐⭐",cost:16500,tables:12,floors:2,tipMultiplier:2.45,patienceBonus:26,wallColor:2236987,floorColor1:16777215,floorColor2:14213852,accentColor:16756684,desc:"🏢 മുഴുവൻ 12 ലക്ഷ്വറി ടേബിളുകൾ (6 Ground + 6 Upstairs) + +145% ടിപ്പ്!"},{level:10,name:"ദി ഗ്രാൻഡ് റഹ്മത്ത് എംപയർ",stars:"👑⭐⭐⭐⭐⭐👑",cost:25e3,tables:12,floors:2,tipMultiplier:2.75,patienceBonus:32,wallColor:1048619,floorColor1:16776695,floorColor2:16240752,accentColor:16766720,desc:"👑 കോഴിക്കോടിന്റെ നമ്പർ 1 2-നില സ്വർണ്ണ ഹോട്ടൽ സാമ്രാജ്യം (+175% VIP Tips)!"}],fo=["🍳 പോടാ കള്ള ഷെഫേ! പോയി പണിയെടുക്ക്!","💫 അയ്യോ ചട്ടുകം അടി!! എന്റെ തൊപ്പി പോയി!","🤣 നീ എന്നെ തല്ലിയല്ലേ, ഇപ്പൊ കാണിച്ചു തരാം!","🔥 സവാള അരിയടാ മടിയാ!","😵 തല കറങ്ങുന്നേ... സുലൈമാനി താ!"],Vc={chop:{id:"chop",name:"കത്തി & കട്ടിംഗ് ബോർഡ് (Chef Knives)",icon:"🔪",baseCost:115,costScale:1.95,maxLevel:8,tiers:["സാധാരണ കത്തി","സ്റ്റീൽ കത്തി","മലബാർ ഷെഫ് നൈഫ്","ട്വിൻ പ്രെപ്പ് പ്രോ","ലേസർ കട്ടർ","സോണിക് ചോപ്പർ","മാസ്റ്റർ കട്ടാന","ടർബോ ചോപ്പർ"],desc:"നേന്ത്രപ്പഴം, ബീഫ്, മീൻ, സവാള എന്നിവ അരിയുന്ന വേഗത കൂട്ടുന്നു."},grill:{id:"grill",name:"ബിരിയാണി ചെമ്പ് & അടുപ്പ് (Biryani Stove)",icon:"🔥",baseCost:140,costScale:1.95,maxLevel:8,tiers:["വിറകടുപ്പ്","ഗ്യാസ് സ്റ്റൗ","ഡബിൾ ബർണർ","ദം ബിരിയാണി ചെമ്പ്","ടർബോ ഇൻഡക്ഷൻ","ഹൈ-ഫ്ലെയിം റോസ്റ്റർ","റോയൽ ദം അടുപ്പ്","സൂപ്പർ ഷെഫ് സ്റ്റൗ"],desc:"ബിരിയാണി അരി, ബീഫ് റോസ്റ്റ്, ചിക്കൻ, മുട്ട, കപ്പ എന്നിവ വേഗത്തിൽ വേവിക്കുന്നു!"},fryer:{id:"fryer",name:"പഴംപൊരി & ചിക്കൻ ചീനച്ചട്ടി (Deep Fryer)",icon:"🍟",baseCost:130,costScale:1.95,maxLevel:8,tiers:["ചെറിയ ചീനച്ചട്ടി","വലിയ ഉരുളി","ട്വിൻ ഫ്രൈയർ","പ്രഷർ ഫ്രൈയർ","ഗോൾഡൻ ക്രിസ്പ് വാറ്റ്","ഫ്ലാഷ് ഫ്രൈയർ","റോയൽ ഫ്രൈയർ","ഹൈപ്പർ ക്രിസ്പ്"],desc:"പഴംപൊരി, ചിക്കൻ 65, കല്ലുമ്മക്കായ, മീൻ പൊരിച്ചത് എന്നിവ വേഗത്തിൽ പൊരിക്കുന്നു."},oven:{id:"oven",name:"ബേക്കറി & ഹൽവ ഓവൻ (Malabar Oven)",icon:"🥧",baseCost:175,costScale:2,maxLevel:8,tiers:["മൺ അടുപ്പ്","കല്ല് ഓവൻ","ബേക്കറി ഓവൻ","ചട്ടിപ്പത്തിരി ഓവൻ","ഹൽവ സ്പെഷ്യൽ ഓവൻ","ഡബിൾ ഡെക്ക് ഓവൻ","ഗോൾഡ് കിൽൻ","മാസ്റ്റർ ഓവൻ"],desc:"പഴം നിറച്ചത്, ചട്ടിപ്പത്തിരി, മുട്ടമാല, കോഴിക്കോടൻ ഹൽവ എന്നിവ വേഗത്തിൽ ഉണ്ടാക്കുന്നു."},drink:{id:"drink",name:"സമോവർ & സർബത്ത് കൗണ്ടർ (Samovar Bar)",icon:"☕",baseCost:120,costScale:1.9,maxLevel:8,tiers:["ചായ കെറ്റിൽ","നാടൻ സമോവർ","ഡബിൾ സമോവർ","കുലുക്കി ഷേക്കർ പ്രോ","ഫലൂദ മിക്സർ","മാസ്റ്റർ ചായക്കട","ഗോൾഡ് സമോവർ","ടർബോ ബരിസ്റ്റ"],desc:"സുലൈമാനി, കുലുക്കി സർബത്ത്, റോയൽ ഫലൂദ എന്നിവ ഞൊടിയിടയിൽ തയ്യാറാക്കുന്നു."},chefSpeed:{id:"chefSpeed",name:"ഷെഫ് സ്പീഡ് & സ്റ്റാമിന (Chef Speed)",icon:"👟",baseCost:145,costScale:1.9,maxLevel:8,tiers:["സാധാരണ ചെരിപ്പ്","ഗ്രിപ്പ് ഷൂസ്","റണ്ണിംഗ് ഷൂസ്","ടർബോ ഷെഫ് ബൂട്ട്","സൂപ്പർ സ്പ്രിന്റ്","മിന്നൽ ഷൂസ്","റോയൽ ഡാഷ്","സൂപ്പർസോണിക് ഷെഫ്"],desc:"അടുക്കളയിലും 2-ാം നിലയിലേക്കും പുറത്തേക്കും ഓടുന്ന വേഗത കൂട്ടുന്നു."},sousChef:{id:"sousChef",name:"സഹായി ഷെഫിനെ നിയമിക്കുക (Assistant Chef)",icon:"👨‍🍳",minHotelLevel:3,baseCost:150,costScale:2.35,maxLevel:5,tiers:["സഹായി ഇല്ല","1x സഹായി ഷെഫ്","2x ഫാസ്റ്റ് ഷെഫുകൾ","3x മാസ്റ്റർ ഷെഫുകൾ","4x എലൈറ്റ് ടീം"],desc:"Hotel Level 3-ൽ ആദ്യ സഹായിയെ ₹150-ന് നിയമിക്കാം. Pantry stock ഉപയോഗിച്ച് ഭക്ഷണം പാകം ചെയ്ത് customers-ന് വിളമ്പും. ഒറ്റത്തവണ hire charge; കൂടുതൽ സഹായികൾക്ക് വില കൂടും."},decorAmbiance:{id:"decorAmbiance",name:"ഹോട്ടൽ അലങ്കാരവും പാട്ടും (Decor & Music)",icon:"🎶",baseCost:190,costScale:1.95,maxLevel:8,tiers:["സാധാരണ ഹാൾ","ചെടിച്ചട്ടികൾ","മാപ്പിളപ്പാട്ട് സ്പീക്കർ","തൂക്കുവിളക്കുകൾ","ഫൗണ്ടൻ ലോഞ്ച്","ഗോൾഡൻ ശില്പങ്ങൾ","VIP കാർപെറ്റ്","റോയൽ ദർബാർ"],desc:"ഹോട്ടൽ മനോഹരമാക്കുകയും കസ്റ്റമേഴ്സിന്റെ ക്ഷമ (Patience) കൂട്ടുകയും ചെയ്യുന്നു!"}},Oa=new Map;function G(i,e=.45,t=.08,n=0){const s=`${i}_${e}_${t}_${n}`;return Oa.has(s)||Oa.set(s,new Cn({color:i,roughness:e,metalness:t,emissive:n})),Oa.get(s)}function Tu(i,e,t,n,s=!1){const r=(a,c,l,h,d)=>{const u=new D(a,G(c,.78,0));return u.position.set(l,h,d),u.castShadow=!0,i.add(u),u};r(new Pe(.095,.12,.16,10),e,0,n-.25,0);for(const a of[-1,1])r(new Ue(.065,8,6),e,a*.255,n,0),r(new Un(.085,.19,4,8),2435888,a*.14,.21,-.035),r(new ge(.18,.1,.3),1513756,a*.14,.07,.03),s||(r(new Un(.075,.25,4,8),t,a*.32,.65,0),r(new Ue(.075,8,6),e,a*.32,.43,.02));if(r(new Ue(.055,8,8),e,0,n-.025,.255).scale.set(.7,1.1,1.3),r(new ge(.09,.014,.015),7425344,0,n-.12,.243),s){r(new ge(.42,.44,.03),14735818,0,.52,.355),r(new ge(.19,.1,.025),13289145,.08,.62,.38);for(const a of[-1,1]){const c=r(new Un(.1,.2,4,8),t,a*.31,.8,.08);c.rotation.x=-.4}}}function Lv(i,e,t){for(const n of[i,e]){n.material=G(12880743,.83,0),n.scale.set(.86,.65,1.2);for(let o=0;o<4;o++){const a=new D(new Un(.013,.065,3,6),n.material);a.rotation.x=Math.PI/2,a.position.set((o-1.5)*.032,-.005,-.075),n.add(a)}const s=new D(new Un(.02,.04,3,6),n.material);s.position.set(.07,0,-.01),s.rotation.z=-.7,n.add(s);const r=new D(new Pe(.065,.08,.27,10),G(15262681,.95,0));r.rotation.x=Math.PI/2,r.position.copy(n.position),r.position.z+=.19,r.position.y-=.035,t.add(r)}}function Lr({isBot:i=!1,primaryColor:e=16777215,accentColor:t=15087942}={}){if(!i)return Iv(t);const n=new We,s=new D(new Rr(.48,20),new Ut({color:0,transparent:!0,opacity:.25}));s.rotation.x=-Math.PI/2,s.position.y=.02,n.add(s);const r=new Pe(.32,.38,.78,16),o=G(i?5032432:e,.4,i?.5:.05),a=new D(r,o);a.position.y=.58,a.castShadow=!0,n.add(a);const c=new D(new ri(.28,.065,10,20),G(t,.5,.1));c.rotation.x=Math.PI/2,c.position.y=.94,n.add(c);for(let I=0;I<3;I++){const z=new D(new Ue(.035,8,8),G(2236962));z.position.set(0,.78-I*.16,.34),n.add(z)}const l=i?14213852:16764338,h=new D(new Ue(.29,18,16),G(l,.45,i?.6:.05));h.position.y=1.24,h.castShadow=!0,n.add(h);const d=i?62932:1907997,u=i?48121:0,f=new D(new Ue(.042,10,10),G(d,.2,.2,u)),m=f.clone();if(f.position.set(-.1,1.27,.25),m.position.set(.1,1.27,.25),n.add(f,m),i){const I=new D(new Pe(.02,.02,.25,8),G(8947848,.3,.8));I.position.set(0,1.65,0);const z=new D(new Ue(.055,10,10),G(62932,.2,.2,62932));z.position.set(0,1.78,0),n.add(I,z)}else{const I=new D(new Un(.028,.09,6,8),G(4860952));I.rotation.z=Math.PI/2.4,I.position.set(-.06,1.17,.27);const z=I.clone();z.rotation.z=-Math.PI/2.4,z.position.x=.06,n.add(I,z)}const _=new D(new Pe(.26,.25,.16,16),G(16777215,.5));_.position.y=1.5,_.castShadow=!0,n.add(_);const g=new D(new Ue(.32,16,12),G(16777215,.55));g.scale.set(1,.72,1),g.position.y=1.68,g.castShadow=!0,n.add(g);const p=G(l,.5,i?.5:.05),b=new D(new Ue(.095,10,10),p),S=b.clone();b.position.set(-.36,.76,.22),S.position.set(.36,.76,.22),n.add(b,S);const x=new We;x.position.set(0,.92,.56),n.add(x);const P=new We;P.position.set(.44,.88,.25);const y=new D(new Pe(.032,.032,.42,8),G(2236962,.4,.6));y.rotation.x=Math.PI/2,y.position.z=.2;const w=new D(new Pe(.22,.19,.06,16),G(9345950,.38,.38,2370606));w.position.set(0,0,.48);const C=new D(new Pe(.16,.16,.065,14),G(10990775,.4,.35,2106919));C.position.set(0,.005,.48);const E=new D(new ri(.205,.014,6,20),G(12173506,.25,.85));E.rotation.x=Math.PI/2,E.position.set(0,.04,.48),P.add(y,w,C,E),P.visible=!1,n.add(P);const v=new We;v.position.set(0,1.92,0);for(let I=0;I<4;I++){const z=I/4*Math.PI*2,B=new D(new Ir(.085,0),G(16766720,.2,.5,11171584));B.position.set(Math.cos(z)*.36,0,Math.sin(z)*.36),v.add(B)}return v.visible=!1,n.add(v),i||Tu(n,l,e,1.24,!0),n.userData={handL:b,handR:S,carryAnchor:x,body:a,head:h,panGroup:P,dizzyGroup:v},n}function Cu({isVIP:i=!1}={}){const e=new We,t=[3835647,8599788,16711790,16471559,2792847,15167313,5420936,4415982],n=[16764338,15843965,14724201,13010498,9262372],s=[1776411,4860952,11887901,13935475,7166330],r=i?16760331:t[Math.floor(Math.random()*t.length)],o=n[Math.floor(Math.random()*n.length)],a=s[Math.floor(Math.random()*s.length)],c=new D(new Rr(.42,16),new Ut({color:0,transparent:!0,opacity:.22}));c.rotation.x=-Math.PI/2,c.position.y=.02,e.add(c);const l=new D(new Pe(.28,.34,.74,14),G(r,.45,i?.35:.05));l.position.y=.54,l.castShadow=!0,e.add(l),Tu(e,o,r,1.16);const h=new D(new Ue(.26,16,14),G(o,.8,0));h.position.y=1.16,h.castShadow=!0,e.add(h);const d=new D(new Ue(.275,14,12,0,Math.PI*2,0,Math.PI*.55),G(a,.7));d.position.y=1.18,d.rotation.x=-.18,e.add(d);const u=new D(new Ue(.036,8,8),G(1118481)),f=u.clone();if(u.position.set(-.09,1.18,.23),f.position.set(.09,1.18,.23),e.add(u,f),i){const _=new D(new Pe(.2,.16,.15,8),G(16766720,.2,.85,3351040));_.position.y=1.48,e.add(_)}const m=new We;m.position.set(0,1.65,0);for(let _=0;_<4;_++){const g=_/4*Math.PI*2,p=new D(new Ir(.075,0),G(16760331,.2,.5,11167232));p.position.set(Math.cos(g)*.34,0,Math.sin(g)*.34),m.add(p)}return m.visible=!1,e.add(m),e.userData={isVIP:i,body:l,head:h,dizzyGroup:m},e}function ko(i){const e=new We;if(!i)return e;if(i.kind==="plate"){const n=new D(new Pe(.36,.28,.06,20),G(16777215,.25,.1));n.position.y=.03,n.castShadow=!0,e.add(n);const s=new D(new ri(.33,.015,8,24),G(16041008,.25,.7));if(s.rotation.x=Math.PI/2,s.position.y=.062,e.add(s),i.dishId){const o=Vn.find(a=>a.id===i.dishId);if(o){const a=Dv(o);return a.position.y=.06,e.add(a),e}}const r=i.components||[];return r.forEach((o,a)=>{const c=od(o);c.scale.setScalar(.75),c.position.set(Math.cos(a*2.1)*(r.length>1?.08:0),.08+a*.085,Math.sin(a*2.1)*(r.length>1?.08:0)),e.add(c)}),e}const t=od(i.id);return e.add(t),e}function od(i){const e=new We,n=(Nt[i]||Hc[i]||{color:13421772}).color;if(i==="porotta"||i==="pathiri"||i==="bun")for(let s=0;s<2;s++){const r=new D(new Pe(.23-s*.01,.23,.04,16),G(n,.55));r.position.y=.04+s*.045,e.add(r)}else if(i==="rice"||i==="cooked_rice"){const s=new D(new Ue(.22,14,10,0,Math.PI*2,0,Math.PI*.6),G(n,.5));if(s.position.y=.02,e.add(s),i==="cooked_rice"){const r=new D(new Ue(.05,8,8),G(14251782,.4));r.position.y=.21,e.add(r)}}else if(i==="pazham"||i==="sliced_pazham"||i==="fried_pazham"){const s=i==="pazham"?2:4;for(let r=0;r<s;r++){const o=new D(new Pe(.048,.052,.34,10),G(n,.4));o.rotation.x=Math.PI/2,o.rotation.z=(r-(s-1)/2)*.16,o.position.set((r-(s-1)/2)*.08,.07+r%2*.03,0),e.add(o)}}else if(i==="meat"||i==="chopped_meat"||i==="cooked_meat"){const s=new D(new Pe(.22,.22,.1,14),G(n,.5));if(s.position.y=.06,e.add(s),i==="cooked_meat")for(let r=-1;r<=1;r++){const o=new D(new ge(.3,.015,.03),G(2822408));o.position.set(0,.115,r*.08),e.add(o)}}else if(i.includes("fish")){const s=new D(new ge(.34,.1,.18),G(n,.4));s.position.y=.06,e.add(s)}else if(i.includes("kallummakaya"))for(let s=0;s<3;s++){const r=new D(new Ue(.1,10,8),G(n,.45));r.scale.set(1.3,.65,.9),r.position.set((s-1)*.11,.07,s%2*.05),e.add(r)}else if(i.includes("chicken")){const s=new D(new Ue(.18,12,10),G(n,.5));s.scale.set(1.25,.75,.9),s.position.y=.12,e.add(s)}else if(i.includes("onion")){const s=new D(new Pe(.2,.2,.07,14),G(n,.35));s.position.y=.05,e.add(s)}else if(i.includes("tapioca")){const s=new D(new Ue(.18,12,10),G(n,.7));s.scale.set(1.2,.85,.95),s.position.y=.14,e.add(s)}else if(i==="egg"||i==="cooked_egg")if(i==="egg"){const s=new D(new Ue(.15,12,12),G(16775403,.35));s.scale.set(.85,1.15,.85),s.position.y=.16,e.add(s)}else{const s=new D(new Pe(.21,.21,.03,14),G(16777215,.3));s.position.y=.02;const r=new D(new Ue(.09,12,10),G(16758531,.25));r.scale.set(1,.55,1),r.position.y=.05,e.add(s,r)}else{const s=new D(new Wo(.18,1),G(n,.45));s.position.y=.16,e.add(s)}return e}function Dv(i){const e=new We,t=i.color,n=i.accentColor;switch(i.shape){case"burger":case"burger_tall":{const s=i.shape==="burger_tall",r=new D(new Pe(.24,.22,.08,16),G(14261074));r.position.y=.04;const o=new D(new Pe(.25,.25,.09,16),G(6039062));o.position.y=.12,e.add(r,o);let a=.18;if(s){const l=new D(new ge(.38,.03,.38),G(16760331));l.position.y=a,l.rotation.y=.4;const h=new D(new Pe(.26,.26,.04,12),G(5420936));h.position.y=a+.04;const d=o.clone();d.position.y=a+.1,e.add(l,h,d),a+=.16}const c=new D(new Ue(.25,16,12,0,Math.PI*2,0,Math.PI*.55),G(14261074));c.position.y=a-.02,e.add(c);break}case"pizza":{const s=new D(new Pe(.31,.31,.045,20),G(14720830));s.position.y=.025;const r=new D(new Pe(.27,.27,.052,20),G(n));r.position.y=.03,e.add(s,r);for(let o=0;o<6;o++){const a=o/6*Math.PI*2,c=new D(new Pe(.045,.045,.02,10),G(t));c.position.set(Math.cos(a)*.14,.06,Math.sin(a)*.14),e.add(c)}break}case"cup":{const s=new D(new Pe(.16,.12,.32,16),G(16777215,.2));s.position.y=.16;const r=new D(new Pe(.145,.145,.03,16),G(t,.2));r.position.y=.31;const o=new D(new Ue(.11,12,10),G(n,.4));o.position.y=.33,o.scale.set(1,.5,1),e.add(s,r,o);break}case"bowl":{const s=new D(new Pe(.27,.16,.16,18),G(16448250,.25));s.position.y=.08;const r=new D(new Ue(.24,16,12),G(t,.45));r.scale.set(1,.45,1),r.position.y=.15;const o=new D(new Ue(.08,10,10),G(n));o.position.y=.23,e.add(s,r,o);break}case"cake":{const s=new D(new Pe(.22,.22,.2,18),G(t,.4));s.position.y=.1;const r=new D(new Pe(.23,.23,.05,18),G(16775408,.3));r.position.y=.2;const o=new D(new Ue(.055,10,10),G(n,.25));o.position.y=.25,e.add(s,r,o);break}case"sushi":{for(let s=-1;s<=1;s+=2){const r=new D(new ge(.12,.09,.24),G(16777215));r.position.set(s*.09,.045,0);const o=new D(new ge(.13,.045,.26),G(t,.3));o.position.set(s*.09,.11,0),e.add(r,o)}break}default:{const s=new D(new ge(.28,.11,.2),G(t,.4));s.position.set(-.04,.06,0);const r=new D(new Ue(.12,12,10),G(n,.45));r.position.set(.12,.08,.06),e.add(s,r);break}}return e}function kv(i,e){var l,h,d;const t=new We;t.name="Architectural finishing",i.add(t);function n(u,f,m,_,g,p,b,S,x){const P=new D(new Gc(f,m,_,1,g),p);return P.position.set(b,S,x),P.castShadow=!0,P.receiveShadow=!0,u.add(P),P}const s=G(12173248,.3,.82),r=G(3357755,.72,.1),o=G(7228210,.78,0),a=G(15129023,.85,0);for(const u of e.stations)if(!(u.type==="pantry"||u.type==="trash")){for(const f of((l=u.mesh)==null?void 0:l.children)||((h=u.group)==null?void 0:h.children)||[]){const m=(d=f.geometry)==null?void 0:d.parameters;if(f.isMesh&&(m==null?void 0:m.width)===1.85&&(m==null?void 0:m.height)===.12){const _=f.geometry;f.geometry=new Gc(m.width,m.height,m.depth,1,.035),_.dispose(),f.material=s}}for(const f of[-1,1])n(t,.72,.6,.035,.025,r,u.x+f*.4,.52,u.z+.735),n(t,.22,.025,.04,.01,s,u.x+f*.4,.72,u.z+.77);n(t,1.65,.07,.045,.012,s,u.x,.15,u.z+.76)}for(const u of e.tables){u.y;for(const f of[-1,1]){const m=f*1.12;n(u.group,.54,.065,.5,.035,o,0,.49,m);for(const _ of[-.23,.23]){n(u.group,.045,.7,.045,.012,o,_,.65,m+f*.24);for(const g of[-.19,.19])n(u.group,.045,.47,.045,.01,o,_,.245,m+g)}n(u.group,.5,.2,.055,.025,o,0,.94,m+f*.24)}}for(const u of[-10.65,-3.05,3.05,10.65])n(t,.26,3.05,.32,.035,a,u,1.525,8.28),n(t,.38,.13,.44,.025,a,u,.1,8.28),n(t,.38,.13,.44,.025,a,u,3.02,8.28);n(t,21.7,.18,.38,.035,a,0,3.15,8.28);const c=new D(new Pe(1.18,1.18,5.75,24,1,!0,0,Math.PI),G(3234120,.69,.05));c.rotation.z=Math.PI/2,c.position.set(0,2.7,8.65),c.scale.set(1,.55,1),c.castShadow=!0,t.add(c);for(const u of[-2.9,2.9])n(t,.06,.8,.06,.015,s,u,2.5,8.8);return Vs(t,{cellSize:24})}function Uv(i){return{resolution:i?1024:2048,interval:i?1/8:1/15,extent:i?20:23,normalBias:.035,bias:-12e-5}}function Nv(i){const e=(i/60%24+24)%24,t=xt.smoothstep(Math.sin((e-6)/24*Math.PI*2),-.12,.35),n=Math.exp(-Math.pow((e-18)/1.45,2))+Math.exp(-Math.pow((e-6)/1.3,2));return{top:new Ne("#101d3d").lerp(new Ne("#79b5d1"),t),horizon:new Ne("#29354c").lerp(new Ne("#e7e2cd"),t).lerp(new Ne("#efba8e"),Math.min(.65,n*.55)),ground:new Ne("#18292e").lerp(new Ne("#9bab9b"),t),light:t,dusk:n}}function Ov(i,e,t,n,s=!1){const r=Uv(s);t.shadow.mapSize.set(r.resolution,r.resolution),Object.assign(t.shadow.camera,{left:-r.extent,right:r.extent,top:r.extent,bottom:-r.extent,near:.5,far:95}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=r.normalBias,t.shadow.bias=r.bias,t.shadow.autoUpdate=!1,t.shadow.needsUpdate=!0,i.add(t.target);const o=document.createElement("canvas");o.width=512,o.height=256;const a=o.getContext("2d"),c=new Ms(o);c.colorSpace=Vt;const l=new D(new Ue(185,32,18),new Ut({map:c,side:Jt,depthWrite:!1,fog:!1,toneMapped:!1}));l.renderOrder=-100,l.frustumCulled=!1,i.add(l);const h=document.createElement("canvas");h.width=8,h.height=128;const d=h.getContext("2d"),u=d.createLinearGradient(0,0,0,128);u.addColorStop(0,"#fffdf5"),u.addColorStop(.48,"#e6e4d8"),u.addColorStop(1,"#aeb4ac"),d.fillStyle=u,d.fillRect(0,0,8,128);const f=new Ms(h);f.colorSpace=Vt;const m=document.createElement("canvas");m.width=m.height=64;const _=m.getContext("2d"),g=_.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(21,31,30,0.30)"),g.addColorStop(.35,"rgba(21,31,30,0.19)"),g.addColorStop(.7,"rgba(21,31,30,0.055)"),g.addColorStop(1,"rgba(21,31,30,0)"),_.fillStyle=g,_.fillRect(0,0,64,64);const p=new Ms(m);p.colorSpace=Vt;const b=new rn(1,1);b.rotateX(-Math.PI/2);const S=new hv(b,new Ut({map:p,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),192);S.instanceMatrix.setUsage(Lp),S.frustumCulled=!1,S.renderOrder=2,S.count=0,i.add(S);const x=new kt;let P=3,y=1,w=3;function C(){i.traverse(v=>{var z,B;if(!v.isMesh||v.userData.gradientPolished||!((z=v.geometry)!=null&&z.parameters)||!((B=v.material)!=null&&B.isMeshStandardMaterial))return;const I=v.geometry.parameters;I.height>=.9&&(I.width>=7&&I.depth<1||I.depth>=7&&I.width<1)&&(v.material.transparent||v.material.map||(v.material=v.material.clone(),v.material.map=f,v.material.roughness=.85,v.material.envMapIntensity=.28,v.material.color.getHex()===4871528&&v.material.color.set("#9aa7a1"),v.castShadow=!0,v.receiveShadow=!0,v.material.needsUpdate=!0,v.userData.gradientPolished=!0))})}function E(v,I,z,B,Y=[],J=[]){var Xe,ot,q,ie;const $=Nv(I);if(l.position.copy(z.position),P+=v,w+=v,y+=v,P>1.5){P=0;const ne=a.createLinearGradient(0,0,0,256);ne.addColorStop(0,$.top.getStyle()),ne.addColorStop(.42,$.top.clone().lerp($.horizon,.65).getStyle()),ne.addColorStop(.51,$.horizon.getStyle()),ne.addColorStop(.63,$.ground.getStyle()),ne.addColorStop(1,$.ground.clone().multiplyScalar(.65).getStyle()),a.fillStyle=ne,a.fillRect(0,0,512,256),c.needsUpdate=!0}i.fog&&i.fog.color.copy($.horizon).lerp($.ground,.12),t.color.set("#fff2dc").lerp(new Ne("#ffc58f"),Math.min(.6,$.dusk*.5));const ee=Math.round(B.x/2)*2,X=Math.round(B.z/2)*2,le=I/60;t.position.set(Math.cos(le/24*Math.PI*2)*30+ee,8+$.light*24,12+X),t.target.position.set(ee,0,X),t.target.updateMatrixWorld(),n.color.set("#d7ebf4").lerp(new Ne("#ffe6c2"),$.dusk*.4),n.groundColor.set("#667266"),y>=r.interval&&(t.shadow.needsUpdate=!0,y=0),w>2&&(C(),w=0);let _e=0;const Ee=(ne,oe,Ie,ze,Ye)=>{_e>=192||Math.hypot(B.x-ne,B.z-Ie)>36||(x.position.set(ne,oe+.025,Ie),x.rotation.set(0,0,0),x.scale.set(ze,1,Ye),x.updateMatrix(),S.setMatrixAt(_e++,x.matrix))};for(const ne of e.tables)((Xe=ne.mesh)==null?void 0:Xe.visible)!==!1&&Ee(ne.x,ne.y||0,ne.z,2.9,2.2);for(const ne of e.stations)Ee(ne.x,0,ne.z,2.3,1.7);for(const ne of Y){const oe=((ot=ne.mesh)==null?void 0:ot.position)||ne;if(((q=ne.mesh)==null?void 0:q.visible)===!1||!Number.isFinite(oe.x))continue;const Ie=ne.y??oe.y??0;ne.riding||Ie>.45&&Ie<3.2||Ee(oe.x,Ie>3.2?3.6:0,oe.z,1.15,.85)}for(const ne of J)(ie=ne==null?void 0:ne.mesh)!=null&&ie.visible&&Ee(ne.mesh.position.x,0,ne.mesh.position.z,1.25,2.4);S.count=_e,S.instanceMatrix.needsUpdate=!0}return C(),{update:E,profile:r}}class zv{constructor(){this.step=0,this.last=null;try{const t=JSON.parse(localStorage.getItem("rahmath_controls_v1"));Number.isInteger(t==null?void 0:t.step)&&(this.step=Math.max(0,Math.min(5,t.step)))}catch{}this.element=document.createElement("section"),this.element.id="control-coach",this.element.hidden=!0,this.label=document.createElement("span"),this.label.setAttribute("role","status");const e=document.createElement("button");e.textContent="Skip",e.type="button",e.onclick=()=>{this.step=5,this.save()},this.element.append(this.label,e),document.body.appendChild(this.element)}save(){try{localStorage.setItem("rahmath_controls_v1",JSON.stringify({step:this.step}))}catch{}}replay(){this.step=0,this.last=null,this.save()}record(e){["move","look","use","bonk","camera"][this.step]===e&&(this.step++,this.save())}update(e,t,n){if(this.element.hidden=!t||this.step>=5,!t)return;this.last&&Math.hypot(e.x-this.last.x,e.z-this.last.z)>.8&&this.record("move"),this.last||(this.last={x:e.x,z:e.z});const s=n?["ഇടത് joystick നീക്കി നടക്കൂ","സ്ക്രീനിന്റെ നടുവിൽ drag ചെയ്ത് ചുറ്റും നോക്കൂ","🖐️ Use അമർത്തൂ — അടുത്തുള്ള station-ൽ interact ചെയ്യാം","🍳 അമർത്തി ചട്ടുകം വീശൂ","👀 First Person / 🎥 button ഉപയോഗിച്ച് camera മാറ്റൂ"]:["WASD ഉപയോഗിച്ച് നടക്കൂ","ഗെയിമിൽ click ചെയ്ത് mouse നീക്കി ചുറ്റും നോക്കൂ","E / Left-click ഉപയോഗിച്ച് interact ചെയ്യൂ","F / Right-click ഉപയോഗിച്ച് ചട്ടുകം വീശൂ","V / C അമർത്തി camera മാറ്റൂ"];this.label.textContent=`🎮 Controls ${Math.min(5,this.step+1)}/5 · ${s[this.step]||"തയ്യാർ!"}`}}class Fv extends gu{constructor(){super();const e=new ge;e.deleteAttribute("uv");const t=new Cn({side:Jt}),n=new Cn,s=new Cl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new D(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new D(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new D(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new D(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new D(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new D(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new D(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new D(e,ms(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new D(e,ms(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new D(e,ms(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const _=new D(e,ms(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const g=new D(e,ms(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new D(e,ms(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ms(i){const e=new Ut;return e.color.setScalar(i),e}function wu(i,e,t,n){return Math.max(.75,Math.min(n?2:2.5,Math.max(n?1:1.35,t||1),Math.sqrt(32e5/Math.max(1,i*e))))}function Bv(i,e,t){const n=new Oc(i),s=new Fv,r=n.fromScene(s,.035);e.environment=r.texture,s.dispose(),n.dispose();function o(d){const u=document.createElement("canvas");u.width=u.height=512;const f=u.getContext("2d");f.fillStyle=d?"#657071":"#e6dfcf",f.fillRect(0,0,512,512);let m=91;const _=()=>(m=m*1664525+1013904223>>>0,m/4294967296);for(let p=0;p<18e3;p++){const b=Math.floor((d?65:160)+_()*(d?85:75));f.fillStyle=`rgba(${b},${b},${b},${d?.4:.13})`,f.fillRect(_()*512,_()*512,1+_()*2,1+_()*2)}d||(f.strokeStyle="#8b867966",f.lineWidth=3,f.strokeRect(0,0,512,512),f.strokeStyle="#ffffff44",f.lineWidth=2,f.strokeRect(4,4,504,504));const g=new Ms(u);return g.colorSpace=Vt,g.wrapS=g.wrapT=Ao,g.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),g}const a=o(!1),c=o(!0),l=new Map,h=()=>{let d=!1;t.floorGroup.traverse(u=>{if(!u.isMesh||u.userData.surfaceDetailed)return;const f=u.material;if(!l.has(f.uuid)){const m=f.clone();m.map=a,m.bumpMap=a,m.bumpScale=.012,m.roughness=.62,l.set(f.uuid,m)}u.material=l.get(f.uuid),u.userData.surfaceDetailed=!0,d=!0}),d&&Vs(t.floorGroup,{cellSize:48})};return t.cityGroup.traverse(d=>{var _;if(!d.isMesh||!((_=d.material)!=null&&_.color)||d.userData.surfaceDetailed)return;const u=d.material.color.getHex();if(![2370352,2042167].includes(u))return;const f=d.geometry.parameters;if(!(f.width>20))return;const m=c.clone();m.repeat.set(f.width/4,(f.depth||f.height||8)/4),m.needsUpdate=!0,d.material=d.material.clone(),d.material.map=m,d.material.roughness=.95,d.material.needsUpdate=!0,d.userData.surfaceDetailed=!0}),h(),{decorate:h}}const ad="rahmath_supplies_v1",Tn={x:90,z:21},Wc=6,Uo={porotta:4,rice:5,pathiri:4,maida_dough:3,meat:12,chicken:10,fish:9,kallummakaya:9,egg:5,pazham:4,onion:3,tapioca:4,lemon_fruit:3,spice:5,tea_powder:4,milk_ice:6,ghee_sweet:7};class Gv{constructor(){this.stock=Object.fromEntries(Object.keys(Nt).map(e=>[e,8])),this.cargo=Object.fromEntries(Object.keys(Nt).map(e=>[e,0])),this.open=!0;try{const e=JSON.parse(localStorage.getItem(ad));(e==null?void 0:e.version)===1&&this.apply(e)}catch{}}apply(e){var t;for(const n of["stock","cargo"])for(const s of Object.keys(Nt)){const r=(t=e[n])==null?void 0:t[s];Number.isInteger(r)&&r>=0&&r<=999&&(this[n][s]=r)}typeof e.open=="boolean"&&(this.open=e.open)}snapshot(){return{version:1,stock:{...this.stock},cargo:{...this.cargo},open:this.open}}save(){try{localStorage.setItem(ad,JSON.stringify(this.snapshot()))}catch{}}take(e){return!Object.hasOwn(Nt,e)||this.stock[e]<1?!1:(this.stock[e]--,this.save(),!0)}rawFor(e,t=new Set){if(Object.hasOwn(Nt,e))return e;if(t.has(e))return null;t.add(e);for(const n of Object.values(Xo))for(const[s,r]of Object.entries(n))if(r===e){const o=this.rawFor(s,new Set(t));if(o)return o}return null}takeRecipe(e){const t={};for(const n of e.components){const s=this.rawFor(n);if(!s)return!1;t[s]=(t[s]||0)+1}if(Object.entries(t).some(([n,s])=>this.stock[n]<s))return!1;for(const[n,s]of Object.entries(t))this.stock[n]-=s;return this.save(),!0}buy(e,t){return Object.hasOwn(Nt,e)?Object.values(this.cargo).reduce((n,s)=>n+s,0)+Wc>42?"📦 ബാഗ് നിറഞ്ഞു! ഹോട്ടലിൽ കൊണ്ടുപോയി refill ചെയ്യൂ":t.coins<Uo[e]?"💰 പണം തികയുന്നില്ല":(t.coins-=Uo[e],this.cargo[e]+=Wc,this.save(),null):"Invalid ingredient"}refill(){let e=0;for(const t of Object.keys(Nt)){const n=Math.min(this.cargo[t],999-this.stock[t]);this.stock[t]+=n,this.cargo[t]-=n,e+=n}return this.save(),e}}class Hv{constructor(){this.element=document.createElement("div"),this.element.id="shop-waypoint",this.element.setAttribute("aria-label","PALACHARAK KADA direction and distance"),this.arrow=document.createElement("span"),this.arrow.className="shop-direction",this.label=document.createElement("span"),this.element.append(this.arrow,this.label),document.body.appendChild(this.element),this.position=new L(Tn.x,3.7,22.3),this.projected=new L,this.local=new L}update(e,t,n){if(this.element.hidden=!n,!n)return;e.updateMatrixWorld(),this.projected.copy(this.position).project(e),this.local.copy(this.position).applyMatrix4(e.matrixWorldInverse);const s=this.local.z>0;let r=this.projected.x,o=-this.projected.y;s&&(r=-r,o=-o),(!Number.isFinite(r)||!Number.isFinite(o))&&(r=0,o=-1);const a=window.innerWidth,c=window.innerHeight,l=Math.min(90,a*.23),h=115,d=Math.max(h,c-150);let u=a/2+r*a/2,f=c/2+o*c/2;const m=s||u<l||u>a-l||f<h||f>d;if(m){Math.abs(r)+Math.abs(o)<.001&&(o=-1);const g=r*a/2,p=o*c/2,b=Math.min((a/2-l)/Math.max(Math.abs(g),.001),(c/2-35)/Math.max(Math.abs(p),.001));u=a/2+g*b,f=c/2+p*b}u=xt.clamp(u,l,a-l),f=xt.clamp(f,h,d);const _=Math.round(Math.hypot(t.x-Tn.x,t.z-Tn.z));this.label.textContent=`PALACHARAK KADA · ${_}m`,this.arrow.textContent=_<4?"🏪":m?"➤":"◆",this.arrow.style.transform=m&&_>=4?`rotate(${Math.atan2(o,r)}rad)`:"none",this.element.style.left=`${u}px`,this.element.style.top=`${f}px`,this.element.classList.toggle("nearby",_<4)}}const cd="rahmath_shift_life_v1",hr=()=>{const i=new Date;return`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`};function za(){return{date:hr(),served:0,earned:0,perfect:0}}function Vv(i){return i>=.65?5:i>=.4?4:i>=.2?3:2}class Wv{constructor(e,t,n){var o;this.world=t,this.lights=n,this.data={version:1,tutorial:0,reviews:[],daily:za(),minute:480};try{const a=JSON.parse(localStorage.getItem(cd));(a==null?void 0:a.version)===1&&(this.data.tutorial=Math.max(0,Math.min(8,Number(a.tutorial)||0)),this.data.reviews=Array.isArray(a.reviews)?a.reviews.filter(c=>Number.isFinite(c.stars)&&c.stars>=1&&c.stars<=5&&typeof c.text=="string").slice(-30):[],((o=a.daily)==null?void 0:o.date)===hr()&&(this.data.daily={date:hr(),...Object.fromEntries(["served","earned","perfect"].map(c=>[c,Math.max(0,Number(a.daily[c])||0)]))}),Number.isFinite(a.minute)&&(this.data.minute=a.minute%1440))}catch{}this.arrow=new Rv(new L(0,0,1),new L,2,16436245,.5,.25),e.add(this.arrow),this.arrow.visible=!1,this.marker=new D(new ri(.6,.045,6,24),new Ut({color:16436245,depthTest:!1})),this.marker.rotation.x=Math.PI/2,e.add(this.marker),this.marker.visible=!1,this.panel=document.createElement("section"),this.panel.id="shift-life",this.panel.innerHTML='<button id="shift-toggle" aria-expanded="false">🌤️ ഷിഫ്റ്റ്</button><div id="shift-details" hidden><h3>⭐ ഹോട്ടൽ റേറ്റിംഗ്</h3><div id="shift-rating"></div><div id="shift-reviews"></div><h3>🏅 ഇന്നത്തെ നേട്ടങ്ങൾ</h3><div id="shift-daily"></div><button id="shift-tutorial-replay">🎓 പരിശീലനം വീണ്ടും</button></div><div id="shift-tutorial" role="status"></div>',document.body.appendChild(this.panel);const s=this.panel.querySelector("#shift-toggle"),r=this.panel.querySelector("#shift-details");s.onclick=()=>{r.hidden=!r.hidden,s.setAttribute("aria-expanded",String(!r.hidden))},this.panel.querySelector("#shift-tutorial-replay").onclick=()=>{this.data.tutorial=0,this.startPosition=null,this.prepStation=null,this.save()},this.accum=0,this.saveAccum=0,this.startPosition=null,this.dayColor=new Ne(9352906),this.nightColor=new Ne(1055542),this.scene=e,this.guide=["ഹോട്ടലിലൂടെ അല്പം നടക്കൂ (WASD / joystick)","മഞ്ഞ അമ്പ് കാണിക്കുന്ന കലവറയിൽ നിന്ന് ഒരു ചേരുവ എടുക്കൂ","നിങ്ങൾ എടുത്ത ചേരുവ ശരിയായ സ്റ്റേഷനിൽ E / Use ഉപയോഗിച്ച് തയ്യാറാക്കൂ","മെനു നോക്കി ingredients counter-ൽ ചേർക്കൂ; finished dish വീണ്ടും എടുത്ത് കയ്യിൽ പിടിക്കൂ","അതേ വിഭവം ആവശ്യപ്പെട്ട കസ്റ്റമർക്ക് വിളമ്പൂ","🏍️ Hotel close ചെയ്ത് bike എടുത്ത് PALACHARAK KADA-യിലേക്ക് പോകൂ (90m വലത്ത്)","🏪 കടയിൽ bike നിർത്തി ഇറങ്ങൂ; Stock / കട തുറന്ന് ഒരു pack വാങ്ങൂ","📦 Hotel pantry-യിലേക്ക് മടങ്ങി വാങ്ങിയ സാധനങ്ങൾ Refill ചെയ്യൂ"]}save(){try{localStorage.setItem(cd,JSON.stringify(this.data))}catch{}}event(e){({pickup:1,processed:2,dish:3,served:4,shop_visit:5,shop_buy:6,shop_refill:7})[e]===this.data.tutorial&&(this.data.tutorial++,this.save())}served(e,t,n){this.data.daily.date!==hr()&&(this.data.daily=za());const s=Vv(e.patience/e.maxPatience),o={5:["അടിപൊളി രുചി! പെട്ടെന്ന് കിട്ടി. വീണ്ടും വരാം!","കോഴിക്കോടിന്റെ കൈപ്പുണ്യം! കൂട്ടുകാരെയും കൊണ്ടുവരാം."],4:["നല്ല ഭക്ഷണം, നല്ല സേവനം. നന്ദിയുണ്ട്!","രുചി കൊള്ളാം. ഒരു സുലൈമാനി കൂടി വേണം!"],3:["ഭക്ഷണം നന്നായി, പക്ഷേ കുറച്ചു കാത്തിരുന്നു.","രുചി ഇഷ്ടമായി. സേവനം കുറച്ചുകൂടി വേഗത്തിലാക്കാം."],2:["ഒരുപാട് കാത്തിരിക്കേണ്ടിവന്നു. അടുത്ത തവണ വേഗം തരണേ.","വിശന്നിട്ട് വയ്യായിരുന്നു. സേവനം മെച്ചപ്പെടുത്തണം."]}[s];this.data.reviews.push({stars:s,text:o[Math.floor(Math.random()*o.length)],dish:e.recipe.name}),this.data.reviews=this.data.reviews.slice(-30),this.data.daily.served++,this.data.daily.earned+=t,s===5&&this.data.daily.perfect++,n&&this.event("served"),this.save()}update(e,t,n,s,r,o){var b,S,x;if(this.panel.hidden=!n.started,!n.started)return;this.startPosition||(this.startPosition={x:t.x,z:t.z}),this.data.tutorial===0&&Math.hypot(t.x-this.startPosition.x,t.z-this.startPosition.z)>2&&(this.data.tutorial=1,this.save()),Math.hypot(t.x-Tn.x,t.z-Tn.z)<=4&&(t.y||0)<1&&!t.riding&&this.event("shop_visit"),(b=t.held)!=null&&b.dishId&&this.event("dish"),this.data.daily.date!==hr()&&(this.data.daily=za(),this.save()),r!=="guest"&&(this.data.minute=(this.data.minute+e*2)%1440);const a=this.data.minute/60,c=xt.smoothstep(Math.sin((a-6)/24*Math.PI*2),-.12,.35);this.scene.background.copy(this.nightColor).lerp(this.dayColor,c),this.scene.fog.color.copy(this.scene.background),this.lights.sun.intensity=.15+c*1.6,this.lights.sun.position.set(Math.cos(a/24*Math.PI*2)*30,8+c*24,12),this.lights.hemi.intensity=.5+c*.6,this.lights.kitchen.intensity=1.9-c*.9,this.lights.dining.intensity=1.7-c*.8;let l;const h=this.data.tutorial,d=s.find(P=>{var y;return P.phase==="waiting"&&(!((y=t.held)!=null&&y.dishId)||P.recipe.id===t.held.dishId)});if(h===0&&(l={x:0,z:2,y:0}),h===1&&(l=this.world.stations.find(P=>P.id==="pantry_produce")),h===2){const P=(S=t.held)==null?void 0:S.id,y=Object.keys(o).find(w=>o[w][P]);l=((x=this.prepStation)==null?void 0:x.processTimer)>0?this.prepStation:this.world.stations.find(w=>w.type===(y||"chop"))}if(h===3&&(l=this.world.stations.find(P=>P.type==="counter")),h===4&&d&&(l=d.table),(h===5||h===6)&&(l=t.z<8.5?{x:0,z:9.6,y:0}:Tn),h===7&&(l=t.z>8.5?{x:0,z:7.3,y:0}:this.world.stations.find(P=>P.id==="pantry_bakery")),this.arrow.visible=this.marker.visible=!!l,l){const P=new L(l.x,(l.y||0)+.25,l.z),y=new L(t.x,(t.y||0)+.25,t.z),w=P.clone().sub(y);w.length()>.05&&(this.arrow.position.copy(y),this.arrow.setDirection(w.normalize()),this.arrow.setLength(Math.min(2.4,y.distanceTo(P)),.45,.22)),this.marker.position.copy(P)}if(this.accum+=e,this.saveAccum+=e,this.saveAccum>15&&(this.saveAccum=0,this.save()),this.accum<.4)return;this.accum=0;const u=String(Math.floor(a)).padStart(2,"0"),f=String(Math.floor(this.data.minute%60)).padStart(2,"0");this.panel.querySelector("#shift-toggle").textContent=`${c>.5?"☀️":"🌙"} ${u}:${f} · ⭐ ഹോട്ടൽ / നേട്ടങ്ങൾ`,this.panel.querySelector("#shift-tutorial").textContent=h<8?`🎓 ${h+1}/8 · ${this.guide[h]}`:"";const m=this.data.reviews,_=m.length?m.reduce((P,y)=>P+y.stars,0)/m.length:0;this.panel.querySelector("#shift-rating").textContent=m.length?`⭐ ${_.toFixed(1)} / 5 · ${m.length} അഭിപ്രായങ്ങൾ`:"ആദ്യ അഭിപ്രായത്തിനായി കാത്തിരിക്കുന്നു",this.panel.querySelector("#shift-reviews").replaceChildren(...m.slice(-3).reverse().map(P=>{const y=document.createElement("p");return y.textContent=`${"★".repeat(P.stars)} ${P.text}`,y}));const p=this.data.daily;this.panel.querySelector("#shift-daily").replaceChildren(...[[p.served,5,"5 വിഭവങ്ങൾ വിളമ്പുക"],[p.earned,200,"₹200 സമ്പാദിക്കുക"],[p.perfect,3,"3 മികച്ച അഭിപ്രായങ്ങൾ നേടുക"]].map(([P,y,w])=>{const C=document.createElement("p");return C.textContent=`${P>=y?"🏅":"◻️"} ${w} · ${Math.min(P,y)}/${y}`,C}))}}function lt(i,e,t,n,s,r,o,a,c=0){const l=new D(new ge(e,t,n),G(s,.65,c));return l.position.set(r,o,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function Au(){const i=new We;i.userData.wheels=[];for(const l of[-.69,.69]){const h=new We,d=new D(new ri(.32,.082,8,20),G(1513755,.9));d.rotation.y=Math.PI/2,h.add(d);const u=new D(new Pe(.13,.13,.2,12),G(11845317,.3,.8));u.rotation.z=Math.PI/2,h.add(u);for(let f=0;f<6;f++){const m=lt(h,.035,.52,.025,10792373,0,0,0,.7);m.rotation.x=f*Math.PI/3}h.position.set(0,.4,l),i.add(h),i.userData.wheels.push(h)}lt(i,.3,.16,1.15,2370096,0,.62,0,.7),lt(i,.46,.3,.55,10430760,0,.94,.14,.45),lt(i,.4,.12,.67,2367260,0,1.06,-.4),lt(i,.32,.36,.36,8555665,0,.7,-.05,.8);for(const l of[-.13,.13]){const h=lt(i,.045,.69,.045,12107202,l,.73,.66,.8);h.rotation.x=-.15}const e=new We;e.position.set(0,1.29,.58),i.add(e),i.userData.handlebar=e;function t(l,h,d){const u=new xu(l.map(m=>new L(...m))),f=new D(new El(u,20,h,8,!1),d);return f.castShadow=!0,e.add(f),f}const n=G(12240332,.22,.9),s=G(2106406,.92,.02);t([[-.46,.035,-.04],[-.29,.015,.015],[-.17,-.04,.07],[.17,-.04,.07],[.29,.015,.015],[.46,.035,-.04]],.025,n);for(const l of[-1,1]){const h=new D(new Pe(.039,.039,.19,16),s);h.rotation.z=Math.PI/2,h.position.set(l*.4,.035,-.04),e.add(h);for(let u=0;u<7;u++){const f=new D(new ri(.04,.003,5,16),n);f.rotation.y=Math.PI/2,f.position.set(l*(.32+u*.025),.035,-.04),e.add(f)}t([[l*.27,.025,.025],[l*.34,.01,.065],[l*.48,.02,.055]],.009,n),t([[l*.24,.02,.03],[l*.27,.19,.08],[l*.35,.32,.12]],.011,n);const d=new D(new Ue(1,20,12),G(11190218,.13,.88));d.scale.set(.11,.065,.018),d.position.set(l*.35,.32,.12),d.rotation.y=l*.2,e.add(d),lt(e,.07,.065,.08,1514528,l*.265,.04,-.025),lt(e,.026,.016,.03,l<0?14981940:13911865,l*.265,.078,-.035),t([[l*.25,0,.04],[l*.17,-.2,.17],[l*.1,-.47,.12]],.006,s)}const r=new D(new Pe(.105,.105,.035,28),G(1778987,.35,.5));r.position.set(0,.015,.13),e.add(r);const o=new D(new Rr(.09,28),G(14804701,.6));o.rotation.x=-Math.PI/2,o.position.set(0,.034,.13),e.add(o);for(let l=0;l<11;l++){const h=(-.8+l*.16)*Math.PI,d=lt(e,.008,.004,.018,2107438,Math.sin(h)*.072,.038,.13+Math.cos(h)*.072);d.rotation.y=h}const a=lt(e,.008,.008,.072,14103335,0,.044,.13);i.userData.speedNeedle=a;const c=new D(new Ue(.15,12,8),G(16769957,.2,.3,9136944));return c.scale.z=.5,c.position.set(0,1.1,.77),i.add(c),lt(i,.22,.08,.055,14959666,0,1,-.81),lt(i,.07,.07,.75,12764359,.25,.5,-.38,.8),i}function Xv(i){const e=new We;i.cityGroup.add(e),lt(e,456,.06,26,5464660,0,-.12,15),lt(e,448,.045,8.2,2370352,0,-.035,15.3),lt(e,448,.045,3,10855579,0,-.025,9.7),lt(e,448,.045,3,10855579,0,-.025,21);for(let t=-220;t<=220;t+=5){if(Math.abs(t)>58&&lt(e,2.3,.012,.16,14796141,t,.012,15.3),Math.abs(t)<40)continue;const n=5+Math.abs(t)*7%9;lt(e,4.5,n,5,[13218704,6720903,11501670][Math.abs(t/5)%3],t,n/2,26),lt(e,4.7,.16,1.7,4877656,t,2.6,22.7);for(let s=3.7;s<n;s+=2)lt(e,2.7,1,.04,3360336,t,s,23.47);if(t%10===0){lt(e,.09,4.8,.09,4541260,t,2.4,20.2),lt(e,.6,.1,.3,16772540,t,4.8,20.2),lt(e,.8,.35,.8,8082240,t+2,.18,20.4);const s=new D(new bl(.68,1),G(3433546,.95));s.position.set(t+2,.95,20.4),e.add(s)}}lt(e,4.7,.22,1.8,3235651,90,2.8,22.5),lt(e,4.3,1,.16,14004855,90,1.1,22.75);for(let t=0;t<5;t++)lt(e,.6,.55,.45,[13281398,10184780,7310163][t%3],88.5+t*.75,.6,22.5);if(typeof document<"u"){const t=document.createElement("canvas");t.width=1024,t.height=256;const n=t.getContext("2d");if(n){n.fillStyle="#164334",n.fillRect(0,0,1024,256),n.textAlign="center",n.fillStyle="#ffe4a0",n.font="bold 62px sans-serif",n.fillText("PALACHARAK KADA",512,95),n.font="42px sans-serif",n.fillText("പലചരക്ക് കട • അരി, മൈദ, പൊറോട്ട",512,175);const s=new Ms(t);s.colorSpace=Vt;const r=new D(new rn(5.2,1.3),new Ut({map:s}));r.position.set(90,3.65,22.3),r.rotation.y=Math.PI,r.material.side=ii,lt(e,5.35,1.45,.12,13810046,90,3.65,22.4),e.add(r)}}for(const t of[-2.7,2.7])lt(e,.13,3,.2,12096599,t,1.5,8.2,.6);for(let t=-10;t<=10;t+=.8)Math.abs(t)<3||lt(e,.76,.24,.035,t%2?12890772:11706762,t,.18,8.4);for(const t of i.stations)t.type==="pantry"||t.type==="trash"||lt(e,1.5,.04,.07,11976900,t.x,1.04,t.z+.5,.8)}class Ru{constructor(e){this.mesh=Au(),this.mesh.position.set(4,0,10.1),e.add(this.mesh),this.active=!1,this.speed=0,this.heading=Math.PI/2,this.mesh.rotation.y=this.heading,this.lastCamera=3}toggle(e,t,n){if(this.active){if(Math.abs(this.speed)>1){n("🛑 ആദ്യം ബ്രേക്ക് ചെയ്ത് നിർത്തൂ");return}this.active=!1,this.speed=0,e.x=this.mesh.position.x,e.z=this.mesh.position.z<15.3?10:20.7,e.y=0,t.cameraMode=this.lastCamera,e.targetPos=null,n("🚶 ബൈക്കിൽ നിന്ന് ഇറങ്ങി");return}if(Math.hypot(e.x-this.mesh.position.x,e.z-this.mesh.position.z)>2.7||(e.y||0)>.5){n("🏍️ ബൈക്ക് ഹോട്ടലിന് മുന്നിൽ — അടുത്തേക്ക് നടക്കൂ");return}if(e.held){n("🍽️ ആദ്യം കയ്യിലെ ഭക്ഷണം കൗണ്ടറിൽ വെക്കൂ");return}this.everMounted=!0,this.active=!0,this.lastCamera=t.cameraMode,t.cameraMode=3,e.targetPos=null,n("🏍️ W മുന്നോട്ട് · S ബ്രേക്ക്/റിവേഴ്‌സ് · A/D തിരിക്കുക · B ഇറങ്ങുക")}update(e,t,n,s,r){if(!this.active)return;this.speed=xt.clamp(this.speed+t*e*10,-4,17),Math.abs(t)<.05&&(this.speed*=Math.exp(-1.8*e)),this.heading-=n*e*1.65*Math.min(Math.abs(this.speed)/3,1)*Math.sign(this.speed);const o=this.mesh.position.x,a=this.mesh.position.z;this.mesh.position.x=xt.clamp(o+Math.sin(this.heading)*this.speed*e,-220,220),this.mesh.position.z=xt.clamp(a+Math.cos(this.heading)*this.speed*e,9.2,21.4),(Math.abs(this.mesh.position.x)===220||this.mesh.position.z===9.2||this.mesh.position.z===21.4)&&(this.speed*=.8);for(const c of r)if(Math.abs(this.mesh.position.x-c.mesh.position.x)<(c.kind==="bus"?2.8:1.8)&&Math.abs(this.mesh.position.z-c.laneZ)<1.25){this.mesh.position.set(o,0,a<15.3?10:20.6),this.speed=0;break}this.mesh.userData.handlebar&&(this.mesh.userData.handlebar.rotation.y=xt.damp(this.mesh.userData.handlebar.rotation.y,-n*.38,10,e)),this.mesh.userData.speedNeedle&&(this.mesh.userData.speedNeedle.rotation.y=-2.2+Math.abs(this.speed)/17*4.4),this.mesh.rotation.y=this.heading,this.mesh.rotation.z=-n*Math.min(Math.abs(this.speed)/17,1)*.12;for(const c of this.mesh.userData.wheels)c.rotation.x+=this.speed*e/.32;s.x=this.mesh.position.x,s.z=this.mesh.position.z,s.y=.38,s.rotY=this.heading}}const ht=3.6;function $v(i){const e={stations:[],tables:[],decorGroup:new We,wallMeshes:[],upperWallMeshes:[],floorGroup:new We,secondFloorGroup:new We,exteriorDesignGroup:new We,cityGroup:new We,vehicles:[],accentMeshes:[],hasSecondFloor:!1,stairBounds:{minX:8.1,maxX:10.6,bottomZ:5.8,topZ:.8}};i.add(e.cityGroup),i.add(e.floorGroup),i.add(e.secondFloorGroup),i.add(e.exteriorDesignGroup),i.add(e.decorGroup),jv(e);const t=new D(new ge(22.4,4.2,.45),G(4871528,.7));t.position.set(0,2.1,-8.2),t.receiveShadow=!0,i.add(t);const n=new D(new ge(.45,4.2,16.8),G(4871528,.7));n.position.set(-11,2.1,0),n.receiveShadow=!0,i.add(n);const s=new D(new ge(.45,4.2,16.8),G(4871528,.7));s.position.set(11,2.1,0),s.receiveShadow=!0,i.add(s);const r=new D(new ge(8.2,1.1,.35),G(4871528,.65));r.position.set(-6.9,.55,8.2);const o=new D(new ge(8.2,1.1,.35),G(4871528,.65));o.position.set(6.9,.55,8.2),i.add(r,o);const a=new Cn({color:12248829,transparent:!0,opacity:.22,roughness:.1,metalness:.5}),c=new D(new ge(8,2.4,.08),a);c.position.set(-6.9,2.3,8.2);const l=c.clone();l.position.set(6.9,2.3,8.2),i.add(c,l),e.wallMeshes.push(t,n,s,r,o);const h=Pu("★ റഹ്മത്ത് ഹോട്ടൽ ★","RAHMATH HOTEL • KOZHIKODE"),d=new D(new ge(8.8,1.35,.25),new Ut({map:h}));d.position.set(0,2.85,-7.88),i.add(d);const u=new D(new ge(9.05,1.52,.16),G(15320170,.25,.75));u.position.set(0,2.85,-7.96),i.add(u),e.accentMeshes.push(u);const f=new D(new ge(7.2,1.15,.3),new Ut({map:h}));f.position.set(0,3.85,8.32),i.add(f);const m=new D(new ge(7.2,1.05,.4),G(2829634,.5));m.position.set(-7.2,.525,-.4),m.castShadow=!0,m.receiveShadow=!0,i.add(m);const _=new D(new ge(3,1.05,.4),G(2829634,.5));_.position.set(6.6,.525,-.4),_.castShadow=!0,_.receiveShadow=!0,i.add(_);const g=new D(new ge(4.4,.08,2),G(10166822,.7));g.position.set(0,.02,7.9),i.add(g),e.accentMeshes.push(g),Kv(e,a);const p=S=>{const x=Zv(S);return i.add(x.group),e.stations.push(x),x};return p({id:"pantry_bakery",type:"pantry",title:"അരി, പൊറോട്ട & പത്തിരി (Rice & Breads)",icon:"🍚",x:-9.6,z:-6.4,color:14261074,items:["porotta","rice","pathiri","maida_dough"]}),p({id:"pantry_protein",type:"pantry",title:"ബീഫ്, ചിക്കൻ, മീൻ & കല്ലുമ്മക്കായ",icon:"🥩",x:-9.6,z:-4.2,color:12653087,items:["meat","chicken","fish","kallummakaya","egg"]}),p({id:"pantry_produce",type:"pantry",title:"നേന്ത്രപ്പഴം, സവാള & കപ്പ (Pazham & Veg)",icon:"🍌",x:-9.6,z:-2,color:4231532,items:["pazham","onion","tapioca","lemon_fruit"]}),p({id:"pantry_dairy",type:"pantry",title:"മസാല, ചായപ്പൊടി & നെയ്യ് (Masala & Tea)",icon:"🌶️",x:-6.8,z:-7.1,color:16032353,items:["spice","tea_powder","milk_ice","ghee_sweet"]}),p({id:"chop_1",type:"chop",toolKey:"chop",title:"Cutting Board #1",icon:"🔪",x:-4.2,z:-7.1,color:9279918}),p({id:"chop_2",type:"chop",toolKey:"chop",title:"Cutting Board #2",icon:"🔪",x:-2,z:-7.1,color:9279918}),p({id:"grill_1",type:"grill",toolKey:"grill",title:"Biryani & Roast Stove #1",icon:"🔥",x:.4,z:-7.1,color:15087942}),p({id:"grill_2",type:"grill",toolKey:"grill",title:"Biryani & Roast Stove #2",icon:"🔥",x:2.6,z:-7.1,color:15087942}),p({id:"fryer_1",type:"fryer",toolKey:"fryer",title:"Pazham Pori & Chicken Fryer",icon:"🍟",x:4.9,z:-7.1,color:16758531}),p({id:"oven_1",type:"oven",toolKey:"oven",title:"Shawarma & Brick Oven",icon:"🍕",x:7.3,z:-7.1,color:12339017}),p({id:"drink_1",type:"drink",toolKey:"drink",title:"Chaya & Kulukki Counter",icon:"☕",x:9.6,z:-5.4,color:7294519}),p({id:"plate_stack",type:"plates",title:"Clean Banana Leaf Plates",icon:"🍽️",x:-5.5,z:-.4,color:16316922}),p({id:"counter_1",type:"counter",title:"Plating Counter #1",icon:"✨",x:-3.2,z:-3.6,color:15066597}),p({id:"counter_2",type:"counter",title:"Plating Counter #2",icon:"✨",x:-1,z:-3.6,color:15066597}),p({id:"counter_3",type:"counter",title:"Plating Counter #3",icon:"✨",x:1.2,z:-3.6,color:15066597}),p({id:"counter_4",type:"counter",title:"Pass Counter #4",icon:"🛎️",x:4.4,z:-.4,color:15320170}),p({id:"trash_bin",type:"trash",title:"Waste Bin",icon:"🗑️",x:9.6,z:-2.4,color:3422784}),[{id:0,x:-6.8,y:0,z:2.5,floor:1},{id:1,x:-2.3,y:0,z:2.5,floor:1},{id:2,x:2.3,y:0,z:2.5,floor:1},{id:3,x:6,y:0,z:2.5,floor:1},{id:4,x:-5.2,y:0,z:5.6,floor:1},{id:5,x:4.5,y:0,z:5.6,floor:1},{id:6,x:-7.2,y:ht,z:3,floor:2},{id:7,x:-2.6,y:ht,z:3,floor:2},{id:8,x:2,y:ht,z:3,floor:2},{id:9,x:-7.2,y:ht,z:5.8,floor:2},{id:10,x:-2.6,y:ht,z:5.8,floor:2},{id:11,x:2,y:ht,z:5.8,floor:2}].forEach(S=>{const x=Qv(S.id,S.x,S.y,S.z,S.floor);i.add(x.group),e.tables.push(x)}),br(e,1,1,{}),e}function Pu(i,e,t="#141b29",n="#fbbf24"){const s=document.createElement("canvas");s.width=1024,s.height=192;const r=s.getContext("2d");return r.fillStyle=t,r.fillRect(0,0,1024,192),r.strokeStyle=n,r.lineWidth=10,r.strokeRect(8,8,1008,176),r.fillStyle="#fde68a",r.font="bold 70px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(i,512,76),r.fillStyle="#4ade80",r.font="bold 34px sans-serif",r.fillText(e,512,146),new Ms(s)}function jv(i){const e=i.cityGroup,t=new D(new rn(160,160),new Cn({color:1979688,roughness:.92}));t.rotation.x=-Math.PI/2,t.position.y=-.08,t.receiveShadow=!0,e.add(t);const n=new D(new ge(90,.1,3.2),G(9741240,.8));n.position.set(0,-.01,9.7),n.receiveShadow=!0,e.add(n);const s=new D(new rn(130,8.2),G(2042167,.85));s.rotation.x=-Math.PI/2,s.position.set(0,-.02,15.3),s.receiveShadow=!0,e.add(s);for(let h=-56;h<=56;h+=4.5){const d=new D(new rn(2.2,.22),G(16436245,.5));d.rotation.x=-Math.PI/2,d.position.set(h,0,15.3),e.add(d)}for(let h=-3;h<=3;h++){const d=new D(new rn(2.2,.45),G(16317180,.5));d.rotation.x=-Math.PI/2,d.position.set(0,.005,12.2+(h+3)*.95),e.add(d)}const r=new D(new ge(90,.12,3.4),G(9741240,.8));r.position.set(0,0,21),e.add(r);const o=[{x:-28,z:26.5,w:8,h:14,d:7,col:3359061,sign:"KERALA TEXTILES"},{x:-18,z:25.5,w:7.5,h:9.5,d:6.5,col:1013358,sign:"MALABAR BAKERY"},{x:-9,z:26,w:7.8,h:12.5,d:6.5,col:8138002,sign:"KOZHIKODE HALWA"},{x:0,z:27,w:9.2,h:17,d:7.5,col:1981066,sign:"CITY MALL 3D"},{x:9.5,z:25.5,w:7.4,h:10.5,d:6.5,col:7020968,sign:"GOLD JEWELLERS"},{x:19,z:26,w:8.2,h:15,d:7,col:3621201,sign:"METRO TOWER"},{x:29,z:26.5,w:8.5,h:11.5,d:7,col:10033947,sign:"CINEMA TALKIES"},{x:-20,z:1.5,w:8.5,h:11,d:12,col:3359061,sign:""},{x:20,z:1.5,w:8.5,h:12.5,d:12,col:1976635,sign:""},{x:-22,z:-18,w:9,h:18,d:8,col:1976635,sign:""},{x:-8,z:-20,w:10,h:22,d:8,col:1516884,sign:""},{x:8,z:-19,w:9.5,h:19,d:8,col:3223169,sign:""},{x:23,z:-18,w:9,h:16,d:8,col:1976635,sign:""}],a=G(16707722,.3,.1,13273604);o.forEach(h=>{const d=new D(new ge(h.w,h.h,h.d),G(h.col,.7));d.position.set(h.x,h.h/2,h.z),d.castShadow=!0,d.receiveShadow=!0,e.add(d);const u=Math.floor(h.h/2.4),f=Math.max(2,Math.floor(h.w/2.2));for(let m=1;m<u;m++)for(let _=0;_<f;_++){if((m+_)%3===0)continue;const g=new D(new rn(.95,1.15),a),p=h.x-(f-1)*1.8/2+_*1.8,b=m*2.2+.6,S=h.z>0?h.z-h.d/2-.04:h.z+h.d/2+.04;g.position.set(p,b,S),h.z>0&&(g.rotation.y=Math.PI),e.add(g)}if(h.sign){const m=Pu(h.sign,"★ OPEN ★","#0f172a","#38bdf8"),_=new D(new rn(h.w*.85,1.1),new Ut({map:m}));_.position.set(h.x,2.6,h.z-h.d/2-.06),_.rotation.y=Math.PI,e.add(_)}}),[-24,-14,-6.5,6.5,14,24].forEach((h,d)=>{Yv(e,h,d%2===0?10.2:20.2);const u=new D(new Pe(.08,.11,4.6,8),G(4674921,.4,.7));u.position.set(h+2.2,2.3,10.8);const f=new D(new Ue(.24,10,10),G(16707722,.2,.1,16096779));f.position.set(h+2.2,4.65,11.1),e.add(u,f)}),[-8.5,8.5,-16,16].forEach((h,d)=>{const u=new D(new ge(2,.45,.65),G(7877903,.7));u.position.set(h,.25,d<2?9.8:20.6),u.castShadow=!0,e.add(u)}),[{kind:"auto",laneZ:13.4,dir:1,speed:6.5,x:-35,color:16436245},{kind:"car",laneZ:13.4,dir:1,speed:9.2,x:-5,color:3718648},{kind:"bus",laneZ:17.2,dir:-1,speed:7.4,x:28,color:14427686},{kind:"auto",laneZ:17.2,dir:-1,speed:6,x:-12,color:16436245},{kind:"car",laneZ:13.4,dir:1,speed:8.4,x:22,color:2278750}].forEach(h=>{const d=qv(h.kind,h.color);d.position.set(h.x,0,h.laneZ),d.rotation.y=h.dir>0?Math.PI/2:-Math.PI/2,e.add(d),i.vehicles.push({...h,mesh:d})})}function Yv(i,e,t){const n=new We;n.position.set(e,0,t);const s=new D(new Pe(.16,.26,5.2,8),G(7877903,.85));s.position.y=2.6,s.rotation.z=.08,n.add(s);for(let r=0;r<6;r++){const o=r/6*Math.PI*2,a=new D(new ge(.45,.08,2.2),G(1409085,.65));a.position.set(Math.cos(o)*.95-.2,5.1,Math.sin(o)*.95),a.rotation.y=-o+Math.PI/2,a.rotation.x=.35,n.add(a)}i.add(n)}function qv(i,e){const t=new We;if(i==="auto"){const r=new D(new ge(1.1,.55,1.8),G(1579035,.6));r.position.y=.42;const o=new D(new ge(1.12,.68,1.65),G(16436245,.4));o.position.set(0,1.02,-.05),t.add(r,o)}else if(i==="bus"){const r=new D(new ge(1.9,1.85,4.6),G(14427686,.5));r.position.y=1.15;const o=new D(new ge(1.94,.32,4.62),G(16436245,.4));o.position.y=.95;const a=new D(new ge(1.92,.55,4.2),G(12248829,.2,.5));a.position.y=1.62,t.add(r,o,a)}else{const r=new D(new ge(1.45,.55,2.8),G(e,.35,.3));r.position.y=.48;const o=new D(new ge(1.3,.48,1.5),G(14870768,.2,.5));o.position.set(0,.96,-.1),t.add(r,o)}const n=new D(new Ue(.11,8,8),G(16710083,.2,0,16436245));n.position.set(-.45,.5,i==="bus"?2.32:1.38);const s=n.clone();return s.position.x=.45,t.add(n,s),t}function Kv(i,e){const t=i.secondFloorGroup,n=new D(new ge(18.8,.26,7),G(15857145,.35,.15));n.position.set(-1.4,ht-.13,4.5),n.castShadow=!0,n.receiveShadow=!0,t.add(n);const s=new D(new ge(4.2,.26,2.2),G(15857145,.35,.15));s.position.set(8.7,ht-.13,.7),t.add(s);const r=14;for(let m=0;m<r;m++){const _=(m+.5)/r,g=_*ht,p=5.8-_*5,b=new D(new ge(2.2,.24,.44),G(m%2===0?16708551:14251782,.35,.25));b.position.set(9.35,g-.1,p),b.castShadow=!0,b.receiveShadow=!0,t.add(b)}const o=new D(new ge(.1,.1,6.25),G(16498468,.25,.8));o.position.set(8.2,ht*.5+.85,3.3),o.rotation.x=Math.atan2(ht,5),t.add(o);const a=new D(new ge(17.6,1,.1),e);a.position.set(-2,ht+.5,1.05);const c=new D(new ge(17.7,.09,.16),G(16498468,.25,.8));c.position.set(-2,ht+1.02,1.05),t.add(a,c);const l=new D(new ge(21.6,1.05,.12),e);l.position.set(0,ht+.52,8.05);const h=new D(new ge(21.8,.1,.18),G(16498468,.25,.8));h.position.set(0,ht+1.06,8.05),t.add(l,h);const d=new D(new ge(22.4,3.8,.45),G(2837593,.65));d.position.set(0,6,-8.2);const u=new D(new ge(.45,3.8,16.8),G(2837593,.65));u.position.set(-11,6,0);const f=new D(new ge(.45,3.8,16.8),G(2837593,.65));f.position.set(11,6,0),t.add(d,u,f),i.upperWallMeshes.push(d,u,f),[-8.5,-2.5,3.5,7.6].forEach(m=>{const _=new D(new Pe(.22,.26,ht,12),G(16317180,.3,.3));_.position.set(m,ht/2,1.15),t.add(_)}),t.visible=!1}function Jv(i,e){for(const t of i.vehicles)t.x+=t.dir*t.speed*e,t.dir>0&&t.x>58&&(t.x=-58),t.dir<0&&t.x<-58&&(t.x=58),t.mesh.position.x=t.x}function Zv(i){const e=new We;e.position.set(i.x,0,i.z);const t=G(2829634,.5,.25),n=new D(new ge(1.75,.92,1.45),t);n.position.y=.46,n.castShadow=!0,n.receiveShadow=!0,e.add(n);const s=G(i.color,.35,.2),r=new D(new ge(1.85,.12,1.55),s);r.position.y=.96,r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=new D(new ge(1.9,.06,1.6),new Cn({color:5592405,metalness:.7,roughness:.25}));o.position.y=.89,e.add(o);let a=null;if(i.type==="grill"){const h=new D(new ge(1.3,.06,1),G(1710618,.6,.6));h.position.y=1.04,e.add(h),a=new D(new rn(1.15,.85),new Ut({color:16731392,transparent:!0,opacity:0})),a.rotation.x=-Math.PI/2,a.position.y=1.08,e.add(a)}else if(i.type==="fryer"){const h=new D(new ge(1.2,.14,.95),G(16032353,.25,.3));h.position.y=1.04,e.add(h),a=new D(new rn(1.05,.8),new Ut({color:16770669,transparent:!0,opacity:.35})),a.rotation.x=-Math.PI/2,a.position.y=1.12,e.add(a)}else if(i.type==="oven"){const h=new D(new Ue(.78,18,12,0,Math.PI*2,0,Math.PI*.5),G(10365483,.65));h.position.y=1,h.castShadow=!0,e.add(h);const d=new D(new ge(.7,.42,.3),new Cn({color:16739072,emissive:13382400,roughness:.4}));d.position.set(0,1.2,.6),e.add(d),a=d}else if(i.type==="chop"){const h=new D(new ge(1.2,.06,.85),G(15125682,.6));h.position.y=1.04;const d=new D(new ge(.08,.02,.45),G(15066597,.2,.85));d.position.set(.45,1.09,0),e.add(h,d)}else if(i.type==="drink"){const h=new D(new ge(.95,.75,.65),G(4009006,.3,.5));h.position.set(0,1.38,-.25),e.add(h)}else if(i.type==="plates")for(let h=0;h<4;h++){const d=new D(new Pe(.34,.27,.05,18),G(16777215,.2));d.position.y=1.05+h*.06,e.add(d)}else if(i.type==="trash")n.scale.set(.7,.9,.7),r.scale.set(.72,1,.72);else if(i.type==="pantry")for(let h=0;h<2;h++){const d=new D(new ge(.68,.24,.55),G(14530706,.7));d.position.set((h-.5)*.76,1.12,0),e.add(d)}const c=new D(new Hs(.95,1.12,28),new Ut({color:62932,side:pn,transparent:!0,opacity:0}));c.rotation.x=-Math.PI/2,c.position.y=.04,e.add(c);const l=new We;return l.position.set(0,1.06,0),e.add(l),{...i,y:0,group:e,top:r,upgradeTrim:o,activeGlow:a,highlightRing:c,itemAnchor:l,heldItem:null,processTimer:0,processDuration:0,processOutput:null,claimedByBot:!1}}function Qv(i,e,t,n,s=1){const r=new We;r.position.set(e,t,n);const o=new D(new Pe(.14,.35,.78,14),G(2829634,.4,.5));o.position.y=.39,o.castShadow=!0,r.add(o);const a=new D(new Pe(.92,.92,.1,24),G(16448250,.4));a.position.y=.82,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const c=new D(new Pe(.95,.98,.16,24),G(15087942,.55));c.position.y=.76,r.add(c);const l=new D(new Pe(.05,.06,.16,10),G(16774064,.3,0,5583616));l.position.set(0,.95,0),r.add(l);const h=new D(new Pe(.28,.24,.46,14),G(7166330,.6));h.position.set(0,.23,-1.12),h.castShadow=!0,r.add(h);const d=h.clone();d.position.set(0,.23,1.12),r.add(d);const u=new D(new Hs(1.05,1.22,28),new Ut({color:16765286,side:pn,transparent:!0,opacity:0}));u.rotation.x=-Math.PI/2,u.position.y=.04,r.add(u);const f=new We;return f.position.set(0,.88,-.25),r.add(f),{id:i,x:e,y:t,z:n,floor:s,group:r,clothTrim:c,highlightRing:u,dishAnchor:f,unlocked:i<2,customer:null,servedMesh:null}}function br(i,e,t,n={}){const s=En[Math.min(e-1,En.length-1)];for(i.hasSecondFloor=e>=3,i.secondFloorGroup.visible=i.hasSecondFloor,i.wallMeshes.forEach(c=>{c.material=G(s.wallColor,.65,.1)}),i.upperWallMeshes.forEach(c=>{c.material=G(s.wallColor,.6,.15)}),i.accentMeshes.forEach(c=>{c.material=G(s.accentColor,.35,.55)});i.exteriorDesignGroup.children.length>0;)i.exteriorDesignGroup.remove(i.exteriorDesignGroup.children[0]);if(e===1){const c=new D(new ge(6.2,.18,1.8),G(14251782,.7));c.position.set(0,3.1,8.9),c.rotation.x=.22,i.exteriorDesignGroup.add(c)}else if(e===2){const c=new D(new ge(9,.22,2),G(11817737,.5));c.position.set(0,3.25,8.9),i.exteriorDesignGroup.add(c),[-3.5,3.5].forEach(l=>{const h=new D(new Ue(.26,10,10),G(16707722,.2,0,15357964));h.position.set(l,2.85,8.9),i.exteriorDesignGroup.add(h)})}if(e>=3){[-2.6,2.6].forEach(l=>{const h=new D(new Pe(.25,.3,7.6,14),G(16317180,.25,.3));h.position.set(l,3.8,8.55),i.exteriorDesignGroup.add(h)});const c=new D(new ge(7.6,.55,1.6),G(s.accentColor,.3,.6));c.position.set(0,7.75,8.55),i.exteriorDesignGroup.add(c)}if(e>=5){const c=new D(new ge(22.2,.18,.18),G(s.accentColor,.1,.5,s.accentColor));c.position.set(0,7.92,8.25),i.exteriorDesignGroup.add(c)}for(e>=7&&[-8.5,0,8.5].forEach((c,l)=>{const h=l===1?1.85:1.15,d=new D(new Ue(h,20,14,0,Math.PI*2,0,Math.PI*.55),G(16766720,.2,.88,4469504));d.position.set(c,7.85,l===1?7.8:-7.6);const u=new D(new Do(.16,.9,10),G(16766720,.15,.95));u.position.set(c,7.85+h+.35,l===1?7.8:-7.6),i.exteriorDesignGroup.add(d,u)});i.floorGroup.children.length>0;)i.floorGroup.remove(i.floorGroup.children[0]);const r=2.2;for(let c=-5;c<5;c++)for(let l=-4;l<4;l++){const h=l<0,d=(c+l)%2===0,u=h?d?3422784:4804695:d?s.floorColor1:s.floorColor2,f=new D(new rn(r,2.05),G(u,h?.45:.25,h?.1:.15));f.rotation.x=-Math.PI/2,f.position.set((c+.5)*r,0,(l+.5)*2.05),f.receiveShadow=!0,i.floorGroup.add(f)}i.tables.forEach((c,l)=>{c.unlocked=l<s.tables&&(c.floor===1||i.hasSecondFloor),c.group.visible=c.unlocked,c.clothTrim.material=G(s.accentColor,.45,.2)});const o=[7107965,5155038,5420936,10182117,16032353,16760331,16711790,62932];for(i.stations.forEach(c=>{if(c.toolKey&&n[c.toolKey]){const l=n[c.toolKey],h=o[Math.min(l-1,o.length-1)];c.upgradeTrim.material=new Cn({color:h,metalness:.8,roughness:.2,emissive:l>=5?h:0,emissiveIntensity:l>=5?.25:0})}});i.decorGroup.children.length>0;)i.decorGroup.remove(i.decorGroup.children[0]);const a=e+t;if(a>=3&&[[-9.8,0,1.2],[-9.8,0,7],...i.hasSecondFloor?[[-9.6,ht,1.8],[6.8,ht,6.8]]:[]].forEach(([l,h,d])=>{const u=new D(new Pe(.35,.24,.48,12),G(s.accentColor,.4,.4));u.position.set(l,h+.24,d);const f=new D(new Wo(.5,1),G(2976335,.6));f.position.set(l,h+.8,d),i.decorGroup.add(u,f)}),a>=5){const c=new D(new ge(2.1,.025,7.6),G(10166822,.7));c.position.set(0,.015,4);const l=new D(new ge(2.3,.018,7.7),G(16760331,.3,.7));l.position.set(0,.01,4),i.decorGroup.add(l,c)}if(a>=9){const c=new D(new Pe(.95,.8,.3,20),G(16316922,.2,.3));c.position.set(0,.15,.6);const l=new D(new Pe(.84,.84,.26,20),G(48121,.15,.2,21879));l.position.set(0,.2,.6);const h=new D(new Do(.2,.8,12),G(16766720,.2,.85));h.position.set(0,.6,.6),i.decorGroup.add(c,l,h)}}class ey{constructor(){this.ctx=null,this.muted=!1}init(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}toggleMute(){return this.muted=!this.muted,this.muted&&this.updateBikeEngine(!1),this.muted}playTone(e,t="sine",n=.15,s=.15,r=null){if(this.muted||(this.init(),!this.ctx))return;const o=this.ctx.currentTime,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=t,a.frequency.setValueAtTime(e,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+n),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(.001,o+n),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+n)}playPickup(){this.playTone(440,"triangle",.1,.14,660)}playDrop(){this.playTone(320,"triangle",.1,.12,200)}playChop(){if(this.muted||(this.init(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.sampleRate*.06,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<t;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(t*.25));const r=this.ctx.createBufferSource();r.buffer=n;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1100;const a=this.ctx.createGain();a.gain.value=.22,r.connect(o),o.connect(a),a.connect(this.ctx.destination),r.start(e)}playSizzle(){if(this.muted||(this.init(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.sampleRate*.18,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<t;c++)s[c]=(Math.random()*2-1)*.35*(1-c/t);const r=this.ctx.createBufferSource();r.buffer=n;const o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.value=2600;const a=this.ctx.createGain();a.gain.value=.12,r.connect(o),o.connect(a),a.connect(this.ctx.destination),r.start(e)}playDing(){this.playTone(880,"sine",.35,.18),setTimeout(()=>this.playTone(1318.5,"sine",.45,.16),90)}playCash(){this.playTone(987.77,"sine",.12,.18),setTimeout(()=>this.playTone(1318.51,"sine",.32,.2),90),setTimeout(()=>this.playTone(1567.98,"triangle",.35,.15),180)}playUpgrade(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>{setTimeout(()=>this.playTone(t,"triangle",.25,.18),n*75)})}playFail(){this.playTone(260,"sawtooth",.22,.14,150),setTimeout(()=>this.playTone(170,"sawtooth",.3,.14,110),150)}playBell(){this.playTone(1174.66,"sine",.22,.12)}playBonk(){this.muted||(this.init(),this.ctx&&(this.playTone(185,"square",.14,.22,92),this.playTone(720,"triangle",.22,.2,290),setTimeout(()=>this.playTone(420,"sine",.18,.16,680),65)))}updateBikeEngine(e,t=0){if(!e||this.muted||document.hidden){if(this.bikeEngine){const o=this.bikeEngine;this.bikeEngine=null,o.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.035),o.osc.stop(this.ctx.currentTime+.18),o.overtone.stop(this.ctx.currentTime+.18),setTimeout(()=>{o.gain.disconnect(),o.filter.disconnect()},240)}return}if(this.init(),!this.ctx)return;if(!this.bikeEngine){const o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),c=this.ctx.createGain(),l=this.ctx.createBiquadFilter();o.type="sawtooth",a.type="triangle",l.type="lowpass",l.frequency.value=430,c.gain.value=0,o.connect(l),a.connect(l),l.connect(c),c.connect(this.ctx.destination),o.start(),a.start(),this.bikeEngine={osc:o,overtone:a,gain:c,filter:l}}const n=this.bikeEngine,s=this.ctx.currentTime,r=Math.min(1,Math.abs(t)/15);n.osc.frequency.setTargetAtTime(36+r*82,s,.1),n.overtone.frequency.setTargetAtTime(72+r*164,s,.1),n.filter.frequency.setTargetAtTime(360+r*750,s,.1),n.gain.gain.setTargetAtTime(.025+r*.035,s,.07)}playTrafficHorn(e,t=8,n=0){if(this.muted||!["bus","auto"].includes(e)||(this.init(),!this.ctx))return!1;const s=this.ctx,r=s.currentTime,o=s.createGain();o.gain.value=0;const a=Math.min(.17,.17/(1+t*.08)),c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=e==="bus"?1450:2300,o.connect(c);let l;s.createStereoPanner?(l=s.createStereoPanner(),l.pan.value=Math.max(-1,Math.min(1,n)),c.connect(l),l.connect(s.destination)):c.connect(s.destination);const h=e==="bus"?[[0,.62]]:[[0,.13],[.21,.15]];for(const[u,f]of h){const m=r+u;o.gain.setValueAtTime(0,m),o.gain.linearRampToValueAtTime(a,m+.025),o.gain.setValueAtTime(a,m+f-.035),o.gain.linearRampToValueAtTime(0,m+f)}const d=e==="bus"?.7:.43;for(const u of e==="bus"?[130.8,174.6]:[466,554]){const f=s.createOscillator();f.type=e==="bus"?"sawtooth":"square",f.frequency.setValueAtTime(u,r),f.connect(o),f.start(r),f.stop(r+d)}return setTimeout(()=>{o.disconnect(),c.disconnect(),l==null||l.disconnect()},(d+.2)*1e3),!0}playSwing(){this.playTone(300,"sine",.09,.1,140)}}const xe=new ey,ty={bonk:[["bonk-1","അയ്യോ ഷെഫേ! തലയിൽ തല്ലല്ലേ, ബിരിയാണി തന്നാൽ മതി!"],["bonk-2","എന്താ ഷെഫേ ഇത്! ശരി ശരി, ഞാൻ കുറച്ചുകൂടി കാത്തിരിക്കാം."],["bonk-3","അയ്യോ എന്റെ തല! ചട്ടുകം അടിക്കാനല്ല, പാചകം ചെയ്യാനാണ്!"],["bonk-4","അടിക്കല്ലേ മോനേ! വിശന്നിട്ട് കണ്ണു കാണുന്നില്ല. ഭക്ഷണം കൊണ്ടുവാ!"]],thanks:[["thanks-1","ഭക്ഷണത്തിന് നന്ദിയുണ്ട് ഷെഫേ! നല്ല മണവും രുചിയും. വീണ്ടും വരാം!"],["thanks-2","ആഹാ, അടിപൊളി! കോഴിക്കോടിന്റെ രുചി തന്നെ. കൂട്ടുകാരെയും കൂട്ടി വീണ്ടും വരാം!"],["thanks-3","വളരെ നന്ദി! കാത്തിരുന്നത് വെറുതെയായില്ല. ഒരു സുലൈമാനി കൂടി കിട്ടുമോ?"],["thanks-4","ഇതാണ് ഭക്ഷണം! കൈപ്പുണ്യം ഉണ്ട് കേട്ടോ. അടുത്ത തവണ കുടുംബത്തെയും കൊണ്ടുവരാം!"]]};let ei=null,Zn=null,ld,hd=0;const dd={};function Iu(i,e){const t=performance.now();if(t-hd<1800||e&&t-(e.lastSpokeAt||-1e4)<4500)return null;const n=ty[i];if(!n)return null;let s=Math.floor(Math.random()*n.length);s===dd[i]&&(s=(s+1)%n.length),dd[i]=s,hd=t,e&&(e.lastSpokeAt=t);const[r,o]=n[s];return Zn||(Zn=document.createElement("div"),Zn.id="customer-dialogue",Zn.setAttribute("role","status"),Zn.style.cssText="position:fixed;bottom:clamp(160px,25vh,230px);left:50%;transform:translateX(-50%);width:max-content;max-width:88vw;box-sizing:border-box;padding:12px 18px;border:1px solid #fbbf24;border-radius:16px;background:rgba(15,23,42,.94);color:#fff7d6;font:600 clamp(14px,2vw,18px)/1.7 sans-serif;text-align:center;z-index:95;pointer-events:none;box-shadow:0 8px 30px #0006",document.body.appendChild(Zn)),Zn.textContent=`🗣️ കസ്റ്റമർ: ${o}`,Zn.hidden=!1,clearTimeout(ld),ld=setTimeout(()=>{Zn.hidden=!0},8500),ei==null||ei.pause(),xe.muted||(ei=new Audio(`/audio/${r}.mp3`),ei.volume=.85,ei.play().catch(()=>{})),o}function ny(){ei==null||ei.pause()}class iy{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return sy(e).buffer}}function sy(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Lu(i){return new ry(i).unpack()}function Du(i){const e=new oy,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class ry{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class oy{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new iy,this._textEncoder=new TextEncoder}}let ku=!0,Uu=!0;function dr(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function qi(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){wl("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const l=h=>{const d=t(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function ay(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(ku=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function cy(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Uu=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function wl(){if(typeof window=="object"){if(ku)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Al(i,e){Uu&&console.warn(i+" is deprecated, please use "+e+" instead.")}function ly(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(dr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(dr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(dr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=dr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function ud(i){return Object.prototype.toString.call(i)==="[object Object]"}function Nu(i){return ud(i)?Object.keys(i).reduce(function(e,t){const n=ud(i[t]),s=n?Nu(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Xc(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Xc(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Xc(i,i.get(s),t)})}))}function fd(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Xc(i,a,s)})}),s}const pd=wl;function Ou(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const d=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[d("min",l)]=h.ideal,c.optional.push(u),u={},u[d("max",l)]=h.ideal,c.optional.push(u)):(u[d("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(u,l)]=h[u])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,d,u){d in h&&!(u in h)&&(h[u]=h[d],delete h[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return t.mediaDevices.enumerateDevices().then(u=>{u=u.filter(m=>m.kind==="videoinput");let f=u.find(m=>d.some(_=>m.label.toLowerCase().includes(_)));return!f&&u.length&&d.includes("back")&&(f=u[u.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),pd("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return pd("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function zu(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Fu(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else qi(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Bu(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Gu(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>fd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),qi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>fd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Hu(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Vu(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Hu(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(f=>f.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const d=new i.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const m=this._streams[d.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new i.MediaStream([h]);this._streams[d.id]=_,this._reverseStreams[_.id]=d,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],m=l._streams[f.id];d=d.replace(new RegExp(m.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function o(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],m=l._streams[f.id];d=d.replace(new RegExp(f.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],d={[l](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{const _=r(this,m);u[0].apply(null,[_])},m=>{u[1]&&u[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};i.RTCPeerConnection.prototype[l]=d[l]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function $c(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Wu(i,e){e.version>102||qi(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const md=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Wu,shimAddTrackRemoveTrack:Vu,shimAddTrackRemoveTrackWithNative:Hu,shimGetSendersWithDtmf:Bu,shimGetUserMedia:Ou,shimMediaStream:zu,shimOnTrack:Fu,shimPeerConnection:$c,shimSenderReceiverGetStats:Gu},Symbol.toStringTag,{value:"Module"}));function Xu(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Al("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function hy(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function $u(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function jc(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function ju(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Yu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function qu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),qi(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Ku(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Al("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Ju(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Zu(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Qu(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ef(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function tf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const gd=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Zu,shimCreateAnswer:tf,shimCreateOffer:ef,shimGetDisplayMedia:hy,shimGetParameters:Qu,shimGetStats:ju,shimGetUserMedia:Xu,shimOnTrack:$u,shimPeerConnection:jc,shimRTCDataChannel:Ju,shimReceiverGetStats:qu,shimRemoveStream:Ku,shimSenderGetStats:Yu},Symbol.toStringTag,{value:"Module"}));function nf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function sf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function rf(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=t.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u},e.createAnswer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u};let a=function(c,l,h){const d=s.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};e.setLocalDescription=a,a=function(c,l,h){const d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.setRemoteDescription=a,a=function(c,l,h){const d=o.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},e.addIceCandidate=a}function of(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(af(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}).bind(e))}function af(i){return i&&i.video!==void 0?Object.assign({},i,{video:Nu(i.video)}):i}function cf(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Al("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function lf(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function hf(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function df(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const _d=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:df,shimCallbacksAPI:rf,shimConstraints:af,shimCreateOfferLegacy:hf,shimGetUserMedia:of,shimLocalStreamsAPI:nf,shimRTCIceServerUrls:cf,shimRemoteStreamsAPI:sf,shimTrackEventTransceiver:lf},Symbol.toStringTag,{value:"Module"}));function dy(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Fa={exports:{}},xd;function uy(){return xd||(xd=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(s=>s.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const s=t.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[o,...a]=s[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},e.writeFmtp=function(t){let n="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(s.attribute=t.substring(n+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(n+1),s},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let s="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const s=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const h=e.parseRtpMap(l),d=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(h.parameters=d.length?e.parseFmtp(d[0]):{},h.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let s="";s+="m="+t+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{s+=e.writeRtpMap(o),s+=e.writeFmtp(o),s+=e.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{s+=e.writeExtmap(o)}),s},e.parseRtpEncodingParameters=function(t){const n=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(u=>e.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=e.matchPrefix(t,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(m=>parseInt(m,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(u.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let d=e.matchPrefix(t,"b=");return d.length&&(d[0].indexOf("b=TIAS:")===0?d=parseInt(d[0].substring(7),10):d[0].indexOf("b=AS:")===0?d=parseInt(d[0].substring(5),10)*1e3*.95-2e3*8:d=void 0,n.forEach(u=>{u.maxBitrate=d})),n},e.parseRtcpParameters=function(t){const n={},s=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,s){let r;const o=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=e})(Fa)),Fa.exports}var uf=uy();const Ss=dy(uf),fy=Hf({__proto__:null,default:Ss},[uf]);function So(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new e(n),r=Ss.parseCandidate(n.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,qi(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Yc(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||qi(i,"icecandidate",e=>{if(e.candidate){const t=Ss.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function bo(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=Ss.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=Ss.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const h=Ss.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return d}}),this._sctp=u}return o.apply(this,arguments)}}function Eo(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},qi(i,"datachannel",s=>(t(s.channel,s.target),s))}function qc(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Kc(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function To(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Co(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const py=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Kc,shimAddIceCandidateNullOrEmpty:To,shimConnectionState:qc,shimMaxMessageSize:bo,shimParameterlessSetLocalDescription:Co,shimRTCIceCandidate:So,shimRTCIceCandidateRelayProtocol:Yc,shimSendThrowTypeError:Eo},Symbol.toStringTag,{value:"Module"}));function my({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=wl,n=ly(i),s={browserDetails:n,commonShim:py,extractVersion:dr,disableLog:ay,disableWarnings:cy,sdp:fy};switch(n.browser){case"chrome":if(!md||!$c||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=md,To(i,n),Co(i),Ou(i,n),zu(i),$c(i,n),Fu(i,n),Vu(i,n),Bu(i),Gu(i,n),Wu(i,n),So(i),Yc(i),qc(i),bo(i,n),Eo(i,n),Kc(i,n);break;case"firefox":if(!gd||!jc||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=gd,To(i,n),Co(i),Xu(i,n),jc(i,n),ju(i,n),$u(i),Ku(i),Yu(i),qu(i),Ju(i),Zu(i,n),Qu(i,n),ef(i,n),tf(i,n),So(i),qc(i),bo(i,n),Eo(i,n);break;case"safari":if(!_d||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=_d,To(i,n),Co(i),cf(i),hf(i),rf(i),nf(i),sf(i),lf(i),of(i),df(i),So(i),Yc(i),bo(i,n),Eo(i,n),Kc(i,n);break;default:t("Unsupported browser!");break}return s}const vd=my({window:typeof window>"u"?void 0:window});function Ki(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class ff{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}}function gy(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i)t.set(s,n),n+=s.byteLength;return t}const Ba=vd.default||vd,sr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Ba.browserDetails.browser}getVersion(){return Ba.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=Ba.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},_y=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),pf=()=>Math.random().toString(36).slice(2),yd={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class xy extends ff{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=yd,this.browser=sr.getBrowser(),this.browserVersion=sr.getVersion(),this.pack=Du,this.unpack=Lu,this.supports=(function(){const t={browser:sr.isBrowserSupported(),webRTC:sr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(yd),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!sr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=_y,this.randomToken=pf}}const ln=new xy,vy="PeerJS: ";class yy{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[vy,...t];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Se=new yy,Rl={},My=Object.prototype.hasOwnProperty,an="~";function Er(){}Object.create&&(Er.prototype=Object.create(null),new Er().__proto__||(an=!1));function Sy(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function mf(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Sy(t,n||i,s),o=an?an+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function wo(i,e){--i._eventsCount===0?i._events=new Er:delete i._events[e]}function en(){this._events=new Er,this._eventsCount=0}en.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)My.call(t,n)&&e.push(an?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};en.prototype.listeners=function(e){var t=an?an+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};en.prototype.listenerCount=function(e){var t=an?an+e:e,n=this._events[t];return n?n.fn?1:n.length:0};en.prototype.emit=function(e,t,n,s,r,o){var a=an?an+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var u=c.length,f;for(d=0;d<u;d++)switch(c[d].once&&this.removeListener(e,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,t);break;case 3:c[d].fn.call(c[d].context,t,n);break;case 4:c[d].fn.call(c[d].context,t,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[d].fn.apply(c[d].context,h)}}return!0};en.prototype.on=function(e,t,n){return mf(this,e,t,n,!1)};en.prototype.once=function(e,t,n){return mf(this,e,t,n,!0)};en.prototype.removeListener=function(e,t,n,s){var r=an?an+e:e;if(!this._events[r])return this;if(!t)return wo(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&wo(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:wo(this,r)}return this};en.prototype.removeAllListeners=function(e){var t;return e?(t=an?an+e:e,this._events[t]&&wo(this,t)):(this._events=new Er,this._eventsCount=0),this};en.prototype.off=en.prototype.removeListener;en.prototype.addListener=en.prototype.on;en.prefixed=an;en.EventEmitter=en;Rl=en;var Ji={};Ki(Ji,"ConnectionType",()=>Si);Ki(Ji,"PeerErrorType",()=>Lt);Ki(Ji,"BaseConnectionErrorType",()=>Jc);Ki(Ji,"DataConnectionErrorType",()=>Pl);Ki(Ji,"SerializationType",()=>$o);Ki(Ji,"SocketEventType",()=>xi);Ki(Ji,"ServerMessageType",()=>Yt);var Si=(function(i){return i.Data="data",i.Media="media",i})({}),Lt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Jc=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Pl=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),$o=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),xi=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Yt=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const gf="1.5.5";class by extends Rl.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+gf),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Se.log("Server message received:",r)}catch{Se.log("Invalid server message",s.data);return}this.emit(xi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Se.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(xi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Se.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Se.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:Yt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(xi.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class _f{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Si.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Se.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Se.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Se.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Yt.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Se.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Jc.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Se.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Jc.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Se.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Se.log("Listening for data channel"),e.ondatachannel=o=>{Se.log("Received data channel");const a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Se.log("Listening for remote stream"),e.ontrack=o=>{Se.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,n);if(c.type===Si.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Se.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);Se.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Se.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Si.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Yt.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Lt.WebRTC,s),Se.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Lt.WebRTC,n),Se.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();Se.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Se.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Yt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Lt.WebRTC,s),Se.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Lt.WebRTC,n),Se.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,s=this.connection.provider;Se.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),Se.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Lt.WebRTC,o),Se.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Se.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Se.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Lt.WebRTC,t),Se.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Se.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Se.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Se.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class xf extends Rl.EventEmitter{emitError(e,t){Se.error("Error:",t),this.emit("error",new Ey(`${e}`,t))}}class Ey extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class vf extends xf{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}var nl;const vr=class vr extends vf{get type(){return Si.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||vr.ID_PREFIX+ln.randomToken(),this._negotiator=new _f(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Se.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Se.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Se.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case Yt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Yt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Se.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Se.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};nl=new WeakMap,Ys(vr,nl,vr.ID_PREFIX="mc_");let No=vr;class Ty{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",gf),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Se.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==ln.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===ln.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Se.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var il,sl;const Fi=class Fi extends vf{get type(){return Si.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Fi.ID_PREFIX+pf(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new _f(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Se.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Se.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Se.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Pl.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case Yt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Yt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Se.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};il=new WeakMap,sl=new WeakMap,Ys(Fi,il,Fi.ID_PREFIX="dc_"),Ys(Fi,sl,Fi.MAX_BUFFERED_AMOUNT=8388608);let Oo=Fi;class Il extends Oo{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Oo.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Se.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Ga extends Il{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new ff,this.serialization=$o.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Lu(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const s=gy(n.data);this._handleDataMessage({data:s})}}_send(e,t){const n=Du(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Se.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class Cy extends Il{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=$o.None}}class wy extends Il{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=ln.chunkedMTU){this.emitError(Pl.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=$o.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var rl;const yr=class yr extends xf{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Cy,json:wy,binary:Ga,"binary-utf8":Ga,default:Ga},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:ln.CLOUD_HOST,port:ln.CLOUD_PORT,path:"/",key:yr.DEFAULT_KEY,token:ln.randomToken(),config:ln.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==ln.CLOUD_HOST?this._options.secure=ln.isSecure():this._options.host==ln.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Se.setLogFunction(this._options.logFunction),Se.logLevel=this._options.debug||0,this._api=new Ty(t),this._socket=this._createServerConnection(),!ln.supports.audioVideo&&!ln.supports.data){this._delayedAbort(Lt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!ln.validateId(n)){this._delayedAbort(Lt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Lt.ServerError,s))}_createServerConnection(){const e=new by(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(xi.Message,t=>{this._handleMessage(t)}),e.on(xi.Error,t=>{this._abort(Lt.SocketError,t)}),e.on(xi.Disconnected,()=>{this.disconnected||(this.emitError(Lt.Network,"Lost connection to server."),this.disconnect())}),e.on(xi.Close,()=>{this.disconnected||this._abort(Lt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,s=e.src;switch(t){case Yt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Yt.Error:this._abort(Lt.ServerError,n.msg);break;case Yt.IdTaken:this._abort(Lt.UnavailableID,`ID "${this.id}" is taken`);break;case Yt.InvalidKey:this._abort(Lt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Yt.Leave:Se.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Yt.Expire:this.emitError(Lt.PeerUnavailable,`Could not connect to peer ${s}`);break;case Yt.Offer:{const r=n.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Se.warn(`Offer received for existing Connection ID:${r}`)),n.type===Si.Media){const c=new No(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===Si.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Se.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){Se.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Se.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Se.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Lt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Se.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Lt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Se.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new No(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Se.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Se.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Se.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;Se.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Se.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Se.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Lt.ServerError,t))}};rl=new WeakMap,Ys(yr,rl,yr.DEFAULT_KEY="peerjs");let Zc=yr;var Md=Zc;const Sd="grand-chef-hotel-3d-";function Ay(i=5){const e="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let t="";for(let n=0;n<i;n++)t+=e[Math.floor(Math.random()*e.length)];return t}class Ry{constructor(){this.myId="chef_"+Math.random().toString(36).slice(2,8),this.myName="Chef "+Math.floor(100+Math.random()*900),this.myColor=15087942,this.peer=null,this.role="offline",this.roomCode="",this.connections=new Map,this.bc=null,this.localCoopEnabled=!1,this.onRemoteChefUpdate=null,this.onRemoteChefLeave=null,this.onWorldSync=null,this.onGuestAction=null,this.onChatMessage=null,this.onBonkEvent=null,this.onStatusChange=null,this.onToast=null,this.connecting=!1,this.pending=new Map,this.roster=new Map,this.lastSeen=new Map,this.onRosterChange=null,this.joinTimer=null,this.heartbeatTimer=setInterval(()=>this.tickHeartbeat(),5e3),window.addEventListener("pagehide",()=>this.disconnectAll())}getRoster(){const e=new Map([[this.myId,{id:this.myId,name:this.myName,role:this.role}]]);for(const[t,n]of this.roster)t!==this.myId&&e.set(t,n);return this.localCoopEnabled&&e.set(this.myId+":local2",{id:this.myId+":local2",name:"ഷെഫ് 2 (Keyboard)",role:"local"}),[...e.values()]}getConnectedCount(){return this.getRoster().length}notifyStatus(e){var t,n;this.statusText=e,(t=this.onStatusChange)==null||t.call(this,e,this.getConnectedCount()),(n=this.onRosterChange)==null||n.call(this,this.getRoster(),this.connecting)}publishRoster(){this.role==="host"&&this.sendPacket({type:"roster",rows:this.getRoster()}),this.notifyStatus(this.role==="offline"?"സിംഗിൾ പ്ലെയർ":`Room ${this.roomCode}`)}removeConnection(e,t){var n;this.connections.get(e)!==t&&this.pending.get(e)!==t||(this.connections.delete(e),this.pending.delete(e),this.lastSeen.delete(e),this.roster.delete(e),this.roster.delete(e+":local2"),(n=this.onRemoteChefLeave)==null||n.call(this,e),this.role==="guest"&&!this.bc?(this.disconnectAll(),this.notifyStatus("ഹോസ്റ്റുമായുള്ള ബന്ധം നഷ്ടപ്പെട്ടു")):this.publishRoster())}tickHeartbeat(){var t;if(this.role==="offline")return;const e=Date.now();for(const[n,s]of this.lastSeen){if(e-s<=45e3)continue;const r=this.connections.get(n)||this.pending.get(n);r?(this.removeConnection(n,r),r.close()):(this.lastSeen.delete(n),this.roster.delete(n),this.roster.delete(n+":local2"),(t=this.onRemoteChefLeave)==null||t.call(this,n),this.publishRoster())}this.sendPacket({type:"heartbeat",name:this.myName,role:this.role,localCoop:this.localCoopEnabled})}watchPeer(e){e.on("close",()=>{this.peer===e&&this.disconnectAll()}),e.on("disconnected",()=>{this.peer===e&&(this.disconnectAll(),this.notifyStatus("നെറ്റ്‌വർക്ക് ബന്ധം നഷ്ടപ്പെട്ടു — വീണ്ടും Join ചെയ്യുക"))}),e.on("error",t=>{this.peer===e&&(this.connecting&&this.disconnectAll(),this.notifyStatus(`P2P Error: ${t.type||"retry"}`))}),this.joinTimer=setTimeout(()=>{this.peer===e&&this.connecting&&(this.disconnectAll(),this.notifyStatus("കണക്ഷൻ സമയപരിധി കഴിഞ്ഞു — വീണ്ടും ശ്രമിക്കുക"))},2e4)}hostOnlineRoom(e,t){if(this.connecting)return this.roomCode;this.disconnectAll(),e&&(this.myName=e),t&&(this.myColor=t),this.roomCode=Ay(5);const n=Sd+this.roomCode;return this.connecting=!0,this.notifyStatus(`Creating Room ${this.roomCode}...`),this.peer=new Md(n,{debug:0}),this.watchPeer(this.peer),this.peer.on("open",s=>{var r;this.myId=s,this.connecting=!1,clearTimeout(this.joinTimer),this.role="host",this.notifyStatus(`Hosting Room: ${this.roomCode}`),(r=this.onToast)==null||r.call(this,`🌐 Hosting P2P Room: ${this.roomCode}`)}),this.peer.on("connection",s=>{this.setupConnection(s)}),this.roomCode}joinOnlineRoom(e,t,n){const s=(e||"").trim().toUpperCase();!/^[A-Z2-9]{5}$/.test(s)||this.connecting||(this.disconnectAll(),t&&(this.myName=t),n&&(this.myColor=n),this.roomCode=s,this.connecting=!0,this.notifyStatus(`Joining ${s}...`),this.peer=new Md({debug:0}),this.watchPeer(this.peer),this.peer.on("open",r=>{this.myId=r;const o=this.peer.connect(Sd+s,{reliable:!0});this.role="guest",this.setupConnection(o)}))}setupConnection(e){const t=e.peer;if(this.connections.has(t)||this.pending.has(t)){e.close();return}this.pending.set(t,e),this.lastSeen.set(t,Date.now()),e.on("open",()=>{if(this.pending.get(t)!==e){e.close();return}this.pending.delete(t),this.connections.set(t,e),this.lastSeen.set(t,Date.now()),this.roster.set(t,{id:t,name:"Chef",role:this.role==="host"?"guest":"host"}),this.connecting=!1,clearTimeout(this.joinTimer),e.send({type:"hello",senderId:this.myId,name:this.myName,role:this.role,localCoop:this.localCoopEnabled}),this.publishRoster()}),e.on("data",n=>{this.connections.get(t)===e&&(this.lastSeen.set(t,Date.now()),this.handleIncomingMessage(t,this.role==="host"?{...n,senderId:t}:n))}),e.on("close",()=>this.removeConnection(t,e)),e.on("error",()=>{this.removeConnection(t,e),e.close()})}enableSameBrowserTabSync(e,t,n=!0){var s,r;if(this.disconnectAll(),e&&(this.myName=e),t&&(this.myColor=t),typeof BroadcastChannel>"u"){(s=this.onToast)==null||s.call(this,"BroadcastChannel not supported in this browser");return}this.bc=new BroadcastChannel("grand_chef_hotel_3d_lan_tabs"),this.role=n?"host":"guest",this.roomCode="LOCAL-TABS",this.bc.onmessage=o=>{const a=o.data;!a||a.senderId===this.myId||this.handleIncomingMessage(a.senderId,a)},this.sendPacket({type:"hello",name:this.myName,role:this.role}),this.notifyStatus(`Multi-Tab Sync Active (${this.role.toUpperCase()})`),(r=this.onToast)==null||r.call(this,"⚡ Multi-Tab P2P Active! Open another tab to play together.")}toggleLocalKeyboardCoop(e){return this.localCoopEnabled=e,this.notifyStatus(e?"2-Player Split Keyboard Active!":this.role==="offline"?"Singleplayer Mode":`Room ${this.roomCode}`),this.publishRoster(),this.sendPacket({type:"heartbeat",name:this.myName,role:this.role,localCoop:this.localCoopEnabled}),this.localCoopEnabled}sendPacket(e){const t={...e,senderId:this.myId};for(const n of this.connections.values())if(n.open)try{n.send(t)}catch{}if(this.bc)try{this.bc.postMessage(t)}catch{}}handleIncomingMessage(e,t){var s,r,o,a,c,l,h,d;if(!t||!t.type)return;const n=t.senderId||e;if(n!==this.myId){if(this.bc&&this.lastSeen.set(n,Date.now()),t.type==="roster"){if(this.role!=="guest"||!Array.isArray(t.rows))return;const u=new Set(t.rows.map(f=>f.id));for(const f of this.roster.keys())u.has(f)||(s=this.onRemoteChefLeave)==null||s.call(this,f);this.roster=new Map(t.rows.filter(f=>f&&typeof f.id=="string"&&f.id!==this.myId).map(f=>[f.id,{id:f.id,name:String(f.name||"Chef").slice(0,40),role:f.role}])),this.notifyStatus(`Room ${this.roomCode}`);return}if(t.type==="goodbye"){if(this.bc){if(t.role==="host"&&this.role==="guest"){this.disconnectAll();return}this.roster.delete(n),this.roster.delete(n+":local2"),this.lastSeen.delete(n),(r=this.onRemoteChefLeave)==null||r.call(this,n),this.publishRoster()}else{const u=this.connections.get(e);u&&(this.removeConnection(e,u),u.close())}return}if(t.type==="hello"||t.type==="heartbeat"){(this.role==="host"||this.bc)&&(this.roster.set(n,{id:n,name:String(t.name||"Chef").slice(0,40),role:t.role}),this.roster.delete(n+":local2"),t.localCoop&&this.roster.set(n+":local2",{id:n+":local2",name:"ഷെഫ് 2 (Keyboard)",role:"local"}),this.publishRoster()),t.type==="hello"&&this.sendPacket({type:"heartbeat",name:this.myName,role:this.role,localCoop:this.localCoopEnabled});return}if(t.type==="supply_result"){(o=this.onSupplyResult)==null||o.call(this,t);return}if(t.type==="chef_pose"){if((a=this.onRemoteChefUpdate)==null||a.call(this,n,t),this.role==="host"&&this.connections.size>1)for(const[u,f]of this.connections.entries())u!==e&&f.open&&f.send(t)}else if(t.type==="world_sync"&&this.role==="guest")(c=this.onWorldSync)==null||c.call(this,t.snapshot);else if(t.type==="guest_action"&&this.role==="host")(l=this.onGuestAction)==null||l.call(this,n,t.action);else if(t.type==="chat_msg"){if((h=this.onChatMessage)==null||h.call(this,{senderId:n,name:t.name||"Chef",text:t.text||"",color:t.color||"#38bdf8",ts:t.ts||Date.now()}),this.role==="host"&&this.connections.size>1)for(const[u,f]of this.connections.entries())u!==e&&f.open&&f.send(t)}else if(t.type==="bonk_hit"&&((d=this.onBonkEvent)==null||d.call(this,t),this.role==="host"&&this.connections.size>1))for(const[u,f]of this.connections.entries())u!==e&&f.open&&f.send(t)}}sendChatMessage(e,t="#fde68a"){const n=(e||"").trim().slice(0,160);if(!n)return null;const s={type:"chat_msg",name:this.myName,text:n,color:t,ts:Date.now()};return this.sendPacket(s),{senderId:this.myId,name:this.myName,text:n,color:t,ts:s.ts,isSelf:!0}}disconnectAll(){var n;this.sendPacket({type:"goodbye",role:this.role}),clearTimeout(this.joinTimer),this.connecting=!1;const e=[...this.connections.values(),...this.pending.values()],t=this.peer;this.peer=null,this.connections.clear(),this.pending.clear();for(const s of this.roster.keys())(n=this.onRemoteChefLeave)==null||n.call(this,s);this.roster.clear(),this.lastSeen.clear();for(const s of e)try{s.close()}catch{}if(t)try{t.destroy()}catch{}if(this.bc){try{this.bc.close()}catch{}this.bc=null}this.role="offline",this.roomCode="",this.notifyStatus("സിംഗിൾ പ്ലെയർ / Multiplayer Ready")}}const Rs={status:"Loading Rust/WASM",bounds:()=>!1,steer:()=>null,traffic:()=>!1,particles:()=>!1};$f().then(i=>Object.assign(Rs,i));const jo=new Xf("/audio/hotel-background.mp3"),yf="rahmath_hotel_kozhikode_3d_v2",Qc=["pazham_pori","sulaimani_tea","porotta_beef","pathiri_egg_roast"],F={started:!1,coins:90,totalServed:0,combo:1,comboTimer:0,hotelLevel:1,unlockedRecipes:new Set(Qc),toolLevels:{chop:1,grill:1,fryer:1,oven:1,drink:1,chefSpeed:1,sousChef:1,decorAmbiance:1},cameraMode:3,fpvYaw:Math.PI,fpvPitch:-.08};function Py(){try{const i=localStorage.getItem(yf);if(!i)return;const e=JSON.parse(i);if(typeof e.coins=="number"&&(F.coins=e.coins),typeof e.totalServed=="number"&&(F.totalServed=e.totalServed),typeof e.hotelLevel=="number"&&(F.hotelLevel=e.hotelLevel),Array.isArray(e.unlockedRecipes)){const t=new Set(Vn.map(s=>s.id)),n=e.unlockedRecipes.filter(s=>t.has(s));F.unlockedRecipes=new Set(n.length>0?n:Qc),Qc.forEach(s=>F.unlockedRecipes.add(s))}e.toolLevels&&Object.assign(F.toolLevels,e.toolLevels)}catch{}}function Ps(){try{localStorage.setItem(yf,JSON.stringify({coins:F.coins,totalServed:F.totalServed,hotelLevel:F.hotelLevel,unlockedRecipes:Array.from(F.unlockedRecipes),toolLevels:F.toolLevels}))}catch{}}Py();const Iy=document.getElementById("canvas-container"),et=new gu;et.background=new Ne(1976635);et.fog=new yl(1976635,.0085);const mt=new fn(68,window.innerWidth/window.innerHeight,.1,220);mt.position.set(0,1.5,-2);mt.lookAt(0,1.5,-6);const Ct=new av({antialias:!0,powerPreference:"high-performance"});Ct.setSize(window.innerWidth,window.innerHeight);Ct.setPixelRatio(wu(window.innerWidth,window.innerHeight,window.devicePixelRatio,matchMedia("(pointer:coarse)").matches));Ct.shadowMap.enabled=!0;Ct.shadowMap.type=Fd;Ct.toneMapping=Gd;Ct.toneMappingExposure=1.12;Iy.appendChild(Ct.domElement);const Ll=new Ev(16775399,2829634,.9);et.add(Ll);const gn=new wv(16773584,1.35);gn.position.set(9,18,11);gn.castShadow=!0;gn.shadow.mapSize.set(2048,2048);gn.shadow.camera.left=-15;gn.shadow.camera.right=15;gn.shadow.camera.top=15;gn.shadow.camera.bottom=-15;gn.shadow.bias=-5e-4;gn.shadow.autoUpdate=!1;gn.shadow.needsUpdate=!0;et.add(gn);const Dl=new Cl(16752451,.85,18);Dl.position.set(2,4.5,-5.2);et.add(Dl);const kl=new Cl(16765286,.75,22);kl.position.set(0,5,4.2);et.add(kl);const Be=$v(et);Xv(Be);const Ze=new Ru(et);br(Be,F.hotelLevel,F.toolLevels.decorAmbiance,F.toolLevels);const Mf=Bv(Ct,et,Be),Ly=Ov(et,Be,gn,Ll,matchMedia("(pointer:coarse)").matches),Dy=kv(et,Be),ky=Vs(Be.cityGroup,{exclude:new Set(Be.vehicles.map(i=>i.mesh))});for(const i of Be.stations)Vs(i.group,{cellSize:100,exclude:new Set([i.top,i.upgradeTrim,i.activeGlow,i.highlightRing,i.itemAnchor])});for(const i of Be.tables)Vs(i.group,{cellSize:100,exclude:new Set([i.clothTrim,i.highlightRing,i.dishAnchor])});const A={id:"local_p1",name:"Chef 1",mesh:Lr({isBot:!1,primaryColor:16777215,accentColor:15087942}),x:0,y:0,z:-2,rotY:Math.PI,held:null,targetPos:null,dashCooldown:0,dashTimer:0,swingTimer:0,dizzyTimer:0,knockVx:0,knockVz:0};A.mesh.position.set(A.x,0,A.z);A.mesh.visible=!1;et.add(A.mesh);const Ws=new We,Yo=new D(new Ue(.085,12,12),new Cn({color:16764338,roughness:.5}));Yo.position.set(-.26,-.24,-.52);const Ul=Yo.clone();Ul.position.set(.26,-.24,-.52);const zn=new We;zn.position.set(.32,-.22,-.55);const Sf=new D(new Pe(.022,.022,.34,8),new Cn({color:2236962,metalness:.6}));Sf.rotation.x=Math.PI/2.6;const Dr=new D(new Pe(.16,.14,.045,16),new Cn({color:9345950,metalness:.38,roughness:.38,emissive:2370606}));Dr.position.set(0,.09,-.22);Dr.rotation.x=Math.PI/3;zn.add(Sf,Dr);const vi=new We;vi.position.set(0,-.22,-.62);Ws.add(Yo,Ul,zn,vi);Lv(Yo,Ul,Ws);const Nl=new D(new ri(.155,.009,6,20),Dr.material);Nl.rotation.x=Math.PI/2;Nl.position.y=.027;Dr.add(Nl);Ws.visible=!0;mt.add(Ws);et.add(mt);const ce={id:"local_p2",name:"Chef 2 (Green)",enabled:!1,mesh:Lr({isBot:!1,primaryColor:15858414,accentColor:2278750}),x:2,y:0,z:-2,rotY:0,held:null,pantryIndex:0,swingTimer:0,dizzyTimer:0,knockVx:0,knockVz:0};ce.mesh.position.set(ce.x,0,ce.z);ce.mesh.visible=!1;et.add(ce.mesh);const Sn=new Ru(et);Sn.mesh.position.x=5.5;Sn.mesh.visible=!1;const Qt=new Map,be=new Ry,bt=new Gv,Uy=new Hv,Ci=new zv,Pt=new Wv(et,Be,{sun:gn,hemi:Ll,kitchen:Dl,dining:kl}),Ol=document.createElement("button");Ol.textContent="🎮 Controls വീണ്ടും പഠിക്കാം";Ol.onclick=()=>Ci.replay();document.getElementById("shift-details").appendChild(Ol);const bi=new D(new Hs(.25,.38,24),new Ut({color:3718648,side:pn,transparent:!0,opacity:0}));bi.rotation.x=-Math.PI/2;bi.position.y=.05;et.add(bi);const ur=[];function Tt(i,e,t,n=16777215,s=7,r=1.6){for(let o=0;o<s;o++){const a=new D(new Ue(.07+Math.random()*.06,6,6),new Ut({color:n,transparent:!0,opacity:.85}));a.position.set(i+(Math.random()-.5)*.4,e,t+(Math.random()-.5)*.4),et.add(a),ur.push({mesh:a,vx:(Math.random()-.5)*.8,vy:(.7+Math.random()*.9)*r,vz:(Math.random()-.5)*.8,life:.65+Math.random()*.4})}}function bf(i){if(!i)return"👐 Empty Hands";if(i.kind==="plate"){if(i.dishId){const n=Vn.find(s=>s.id===i.dishId);return n?`🍽️ ${n.emoji} ${n.name}`:"🍽️ Plated Dish"}return!i.components||i.components.length===0?"🍽️ Clean Gold Plate":`🍽️ Plate [${i.components.map(n=>{var s;return((s=Nt[n]||Hc[n])==null?void 0:s.emoji)||n}).join(" + ")}]`}const e=Nt[i.id]||Hc[i.id];return e?`${e.emoji} ${e.name}`:i.id}function St(i){var t,n,s,r;const e=i.mesh.userData.carryAnchor;if(i.mesh.userData.humanRig&&(i.mesh.userData.humanRig.carrying=!!i.held),e){for(;e.children.length>0;)e.remove(e.children[0]);if(i.held){const o=ko(i.held);e.add(o),(t=i.mesh.userData.handL)==null||t.position.set(-.24,.86,.42),(n=i.mesh.userData.handR)==null||n.position.set(.24,.86,.42)}else(s=i.mesh.userData.handL)==null||s.position.set(-.36,.76,.22),(r=i.mesh.userData.handR)==null||r.position.set(.36,.76,.22)}if(i===A){for(document.getElementById("held-content").textContent=bf(A.held);vi.children.length>0;)vi.remove(vi.children[0]);if(A.held){const o=ko(A.held);o.scale.setScalar(.85),vi.add(o)}}}function sn(i){for(;i.itemAnchor.children.length>0;)i.itemAnchor.remove(i.itemAnchor.children[0]);i.heldItem&&i.itemAnchor.add(ko(i.heldItem))}function Is(i){const e=[...i].sort().join("|");for(const t of Vn){if(t.stationBake)continue;const n=[...t.components].sort().join("|");if(e===n)return t.id}return null}function bd(i,e){const t=[...i].sort().join("|");for(const n of Vn)if(n.stationBake===e){const s=[...n.components].sort().join("|");if(t===s)return n.id}return null}function Ha(i,e=3.2){const t=F.toolLevels[i]||1;return Math.max(.45,e*Math.pow(.8,t-1))}const kr=()=>window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;function Ny(){if(document.getElementById("grocery-modal")&&!document.getElementById("grocery-modal").hidden)return!0;const i=["welcome-modal","pantry-popup","modal-upgrades","modal-menu","modal-mp"];for(const e of i){const t=document.getElementById(e);if(t&&t.style.display&&t.style.display!=="none")return!0}return!1}function wi(){var i;if(document.pointerLockElement)try{(i=document.exitPointerLock)==null||i.call(document)}catch{}}function Xs(){var i,e;if(!(F.cameraMode!==3||!F.started||kr()||Ny())&&!(document.activeElement&&(document.activeElement.tagName==="INPUT"||document.activeElement.tagName==="TEXTAREA"))&&document.pointerLockElement!==Ct.domElement)try{const t=(e=(i=Ct.domElement).requestPointerLock)==null?void 0:e.call(i);t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}document.addEventListener("pointerlockchange",()=>{const i=document.getElementById("fpv-hint-banner");i&&(document.pointerLockElement===Ct.domElement?i.textContent="🔒 Mouse Locked • Left-Click: Cook/Serve • Right-Click/[F]: 🍳 തല്ല് • [ESC] Unlock":kr()?i.textContent="👀 1st-Person Chef View • Drag Screen to Look Around":i.textContent="🖱️ Click Screen to Lock Mouse • Left-Click: Cook/Serve • Right-Click/[F]: 🍳 തല്ല്")});let Ls=null;function Ef(i){wi(),Ls=i;const e=document.getElementById("pantry-popup"),t=document.getElementById("pantry-grid");document.getElementById("pantry-title").textContent=`${i.icon} ${i.title}`,t.innerHTML="",i.items.forEach((s,r)=>{const o=Nt[s],a=document.createElement("button");a.className="pantry-item-btn",a.innerHTML=`
      <span class="pantry-emoji">${o.emoji}</span>
      <div>
        <div style="font-weight:800;font-size:0.9rem;">[${r+1}] ${o.name}</div>
        <div style="font-size:0.72rem;color:#94a3b8;">📦 Stock: ${bt.stock[s]} ${bt.stock[s]===0?"— തീർന്നു!":""}</div>
      </div>
    `,a.disabled=bt.stock[s]<=0,a.onclick=()=>Ko(s),t.appendChild(a)});const n=document.createElement("button");n.className="buy-btn",n.textContent="📦 വാങ്ങിയ സാധനങ്ങൾ Refill ചെയ്യുക",n.onclick=()=>ji({op:"refill"},()=>Ef(i)),t.appendChild(n),e.style.display="flex"}function qo(){Ls=null,document.getElementById("pantry-popup").style.display="none",Xs()}function Ko(i,e=A,t=!1){if(Nt[i]){if(!t){if(e===A){ji({op:"take",itemId:i},()=>Ko(i,e,!0));return}if(!bt.take(i))return}if(e.held&&e.held.kind==="plate"&&!e.held.dishId){e.held.components.push(i);const n=Is(e.held.components);n?(e.held.dishId=n,xe.playDing(),Tt(e.x,1.3,e.z,16765286,10,1.6)):xe.playPickup()}else e.held={kind:"item",id:i},xe.playPickup();St(e),e===A&&qo()}}function Va(i,e){if(i.dishId||e.kind!=="item"||i.components.length>=5)return!1;i.components.push(e.id);const t=Is(i.components);return t?(i.dishId=t,xe.playDing()):xe.playDrop(),!0}function zl(i,e=A){var t;if(be.role==="guest"&&e===A&&i.type!=="pantry"&&be.sendPacket({type:"guest_action",action:{kind:"station",stationId:i.id,held:A.held}}),i.type==="pantry"){if(e===A)Ef(i);else{const n=(e.pantryIndex||0)%i.items.length;e.pantryIndex=n+1;const s=i.items[n];Ko(s,e),Qe(i.x,1.6,i.z,`${Nt[s].emoji} ${Nt[s].name}`,"#4ade80")}return}if(i.type==="trash"){e.held&&(e.held=null,St(e),xe.playDrop(),Qe(i.x,1.4,i.z,"🗑️ Cleared","#94a3b8"));return}if(i.type==="plates"){if(!e.held)e.held={kind:"plate",components:[],dishId:null},St(e),xe.playPickup();else if(e.held.kind==="item"){const n={kind:"plate",components:[e.held.id],dishId:null},s=Is(n.components);s?(n.dishId=s,xe.playDing()):xe.playPickup(),e.held=n,St(e)}return}if(i.type==="counter"){if(!i.heldItem&&e.held)i.heldItem=e.held,e.held=null,sn(i),St(e),xe.playDrop();else if(i.heldItem&&!e.held)e.held=i.heldItem,i.heldItem=null,sn(i),St(e),xe.playPickup();else if(i.heldItem&&e.held){if(i.heldItem.kind==="plate"&&e.held.kind==="item")Va(i.heldItem,e.held)&&(e.held=null,sn(i),St(e),Tt(i.x,1.25,i.z,16765286,8));else if(e.held.kind==="plate"&&i.heldItem.kind==="item")Va(e.held,i.heldItem)&&(i.heldItem=null,sn(i),St(e),Tt(i.x,1.25,i.z,16765286,8));else if(e.held.kind==="item"&&i.heldItem.kind==="item"){const n={kind:"plate",components:[i.heldItem.id,e.held.id],dishId:null};n.dishId=Is(n.components),i.heldItem=n,e.held=null,sn(i),St(e),xe.playDing(),Tt(i.x,1.25,i.z,4906624,9)}}return}if(i.processTimer>0){Qe(i.x,1.6,i.z,"⏳ Cooking...","#fbbf24");return}if(i.heldItem&&!e.held){e.held=i.heldItem,i.heldItem=null,sn(i),St(e),xe.playPickup();return}if(i.heldItem&&e.held&&e.held.kind==="plate"&&!e.held.dishId){if(i.heldItem.kind==="item"){Va(e.held,i.heldItem)&&(i.heldItem=null,sn(i),St(e));return}else if(i.heldItem.kind==="plate"&&i.heldItem.dishId&&e.held.components.length===0){e.held=i.heldItem,i.heldItem=null,sn(i),St(e),xe.playPickup();return}}if(!i.heldItem&&e.held){if(i.type==="chop"||i.type==="grill"||i.type==="fryer"){if(e.held.kind==="item"){const n=(t=Xo[i.type])==null?void 0:t[e.held.id];n?(i.heldItem=e.held,e.held=null,St(e),sn(i),i.processDuration=Ha(i.toolKey,i.type==="chop"?2.4:3.4),i.processTimer=i.processDuration,i.preparedBy=e===A?be.myId:e.id,e===A&&(Pt.prepStation=i),i.processOutput={kind:"item",id:n},i.type==="chop"?xe.playChop():xe.playSizzle(),Tt(i.x,1.2,i.z,i.type==="chop"?16777215:16752412,6)):(Qe(i.x,1.5,i.z,`Cannot ${i.type} this!`,"#f87171"),xe.playFail())}}else if(i.type==="oven")if(e.held.kind==="plate"&&!e.held.dishId){const n=bd(e.held.components,"oven");n?(i.heldItem=e.held,e.held=null,St(e),sn(i),i.processDuration=Ha("oven",3.8),i.processTimer=i.processDuration,i.preparedBy=e===A?be.myId:e.id,e===A&&(Pt.prepStation=i),i.processOutput={kind:"plate",components:[],dishId:n},xe.playSizzle(),Tt(i.x,1.3,i.z,16739072,9)):(Qe(i.x,1.5,i.z,"Check Oven Recipe in Menu!","#f87171"),xe.playFail())}else Qe(i.x,1.5,i.z,"Assemble on Plate first!","#fbbf24");else if(i.type==="drink"){const n=e.held.kind==="item"?[e.held.id]:e.held.kind==="plate"&&!e.held.dishId?e.held.components:[],s=bd(n,"drink");s?(i.heldItem=e.held,e.held=null,St(e),sn(i),i.processDuration=Ha("drink",2.6),i.processTimer=i.processDuration,i.preparedBy=e===A?be.myId:e.id,e===A&&(Pt.prepStation=i),i.processOutput={kind:"plate",components:[],dishId:s},xe.playSizzle(),Tt(i.x,1.3,i.z,3718648,8)):(Qe(i.x,1.5,i.z,"ചായപ്പൊടി + നാരങ്ങ പ്ലേറ്റിൽ വെച്ച് കൊണ്ടുവരൂ! (Check Menu)","#fbbf24"),xe.playFail())}}}function Tf(i,e=A){if(!(!i.customer||i.customer.phase!=="waiting"))if(e.held&&e.held.kind==="plate"&&e.held.dishId===i.customer.recipe.id){if(be.role==="guest"&&e===A){be.sendPacket({type:"guest_action",action:{kind:"serve_table",tableId:i.id,dishId:e.held.dishId}}),Pt.event("served"),e.held=null,St(e),xe.playCash();return}Jo(i,e)}else{const t=i.customer.recipe;Qe(i.x,(i.y||0)+1.8,i.z,`Wants ${t.emoji} ${t.name}!`,"#fde68a"),xe.playFail()}}const Rt=[];let Wa=1.5;function Oy(){if(!bt.open)return;const i=Be.tables.filter(h=>h.unlocked&&!h.customer);if(i.length===0)return;const e=i[Math.floor(Math.random()*i.length)],t=Vn.filter(h=>F.unlockedRecipes.has(h.id)),n=t[Math.floor(Math.random()*t.length)],s=Math.random()<Math.min(.24,.05+F.hotelLevel*.02),r=Cu({isVIP:s});r.position.set((Math.random()-.5)*2,0,10.6),et.add(r);const o=En[F.hotelLevel-1],a=(F.toolLevels.decorAmbiance-1)*4,c=50+o.patienceBonus+a+n.components.length*8,l={id:Math.random().toString(36).slice(2),mesh:r,x:r.position.x,y:0,z:r.position.z,rotY:Math.PI,table:e,recipe:n,isVIP:s,phase:"entering_door",patience:c,maxPatience:c,eatTimer:0};e.customer=l,Rt.push(l),xe.playBell(),Ei()}function Jo(i,e){const t=i.customer;if(!t)return;e.held=null,St(e),i.servedMesh=ko({kind:"plate",components:[],dishId:t.recipe.id}),i.dishAnchor.add(i.servedMesh);const n=En[F.hotelLevel-1],s=t.patience/t.maxPatience,r=s>.68?1.15:s>.35?1.05:1,o=t.isVIP?1.4:1;F.combo=Math.min(1.85,+(F.combo+.08).toFixed(2)),F.comboTimer=15;const a=Math.round(t.recipe.price*n.tipMultiplier*r*o*F.combo);F.coins+=a,F.totalServed+=1,Pt.served(t,a,e===A),t.phase="eating",t.eatTimer=8.5,Iu("thanks",t);const c=i.y||0;xe.playCash(),Tt(i.x,c+1.3,i.z,4906624,14,1.9),Qe(i.x,c+1.9,i.z,`+₹${a} ${t.isVIP?"👑 അടിപൊളി VIP ടിപ്പ്!":"✨ പൊളി!"}`,t.isVIP?"#fbbf24":"#4ade80"),Ps(),wn(),Ei()}function Zo(){var a;if(Vi.size||Ze.active)return;const i=Rt.filter(c=>c.phase==="waiting");if(i.length===0){Qe(A.x,2,A.z,"Waiting for next guest!","#38bdf8");return}i.sort((c,l)=>c.patience-l.patience);const e=i[0],t=e.recipe;if(A.z>8.2){A.targetPos={x:0,y:0,z:9.6,nextStep:{x:0,y:0,z:6.8}},Qe(A.x,2,A.z,"⚡ ഹോട്ടലിന് അകത്തേക്ക് കയറുന്നു!","#38bdf8");return}if(A.held&&A.held.kind==="plate"&&A.held.dishId===t.id){const c=e.table;c.floor===2&&(A.y||0)<1?A.targetPos={x:9.35,y:0,z:5.8,nextStep:{x:9.35,y:ht,z:1.1,nextStep:{x:c.x,y:ht,z:c.z-1.35,table:c}}}:A.targetPos={x:c.x,y:c.y||0,z:c.z-1.35,table:c},Qe(A.x,(A.y||0)+2,A.z,`⚡ Delivering ${t.emoji}!`,"#4ade80");return}if((A.y||0)>1.5){A.targetPos={x:9.35,y:ht,z:1,nextStep:{x:9.35,y:0,z:5.8}},Qe(A.x,(A.y||0)+2,A.z,"⚡ Heading downstairs to kitchen!","#38bdf8");return}const n=Be.stations.find(c=>c.heldItem&&c.heldItem.kind==="plate"&&c.heldItem.dishId===t.id&&c.processTimer<=0);if(n&&!A.held){A.targetPos={x:n.x,z:n.z+1.25,station:n};return}if(!A.held)for(const c of t.components){const l=Be.stations.find(h=>h.heldItem&&h.heldItem.kind==="item"&&h.heldItem.id===c&&h.processTimer<=0);if(l){A.targetPos={x:l.x,z:l.z+1.25,station:l},Qe(A.x,2,A.z,"⚡ Grabbing cooked item!","#38bdf8");return}}let s=Be.stations.find(c=>c.type==="counter"&&c.heldItem&&c.heldItem.kind==="plate"&&!c.heldItem.dishId);s||(s=Be.stations.find(c=>c.type==="counter"&&!c.heldItem));const r=A.held&&A.held.kind==="plate"?A.held.components:((a=s==null?void 0:s.heldItem)==null?void 0:a.components)||[],o=[...t.components];for(const c of r){const l=o.indexOf(c);l!==-1&&o.splice(l,1)}if(o.length===0&&t.stationBake){const c=Be.stations.find(l=>l.type===t.stationBake&&!l.heldItem&&l.processTimer<=0);if(c){!A.held&&(s!=null&&s.heldItem)&&(A.held=s.heldItem,s.heldItem=null,sn(s),St(A)),A.targetPos={x:c.x,z:c.z+1.25,station:c},Qe(A.x,2,A.z,`⚡ Heading to ${c.title}!`,"#fbbf24");return}}if(o.length>0){const c=o[0];if(Nt[c]){if(A.held&&(A.held.kind!=="plate"||A.held.dishId))return;ji({op:"take",itemId:c},()=>{A.held?A.held.kind==="plate"&&!A.held.dishId&&(A.held.components.push(c),A.held.dishId=Is(A.held.components)):(A.held={kind:"plate",components:[c],dishId:null},A.held.dishId=Is(A.held.components)),St(A),xe.playPickup(),Qe(A.x,2,A.z,`⚡ Grabbed ${Nt[c].emoji}!`,"#38bdf8")});return}for(const[l,h]of Object.entries(Xo))for(const[d,u]of Object.entries(h))if(u===c&&Nt[d]){const f=Be.stations.find(m=>m.type===l&&!m.heldItem&&m.processTimer<=0);if(f&&!A.held){ji({op:"take",itemId:d},()=>{A.held={kind:"item",id:d},St(A),A.targetPos={x:f.x,z:f.z+1.25,station:f},xe.playPickup(),Qe(A.x,2,A.z,`⚡ Prepping ${Nt[d].emoji} -> ${f.icon}`,"#fbbf24")});return}}}}const Gn=[];function Fl(){const i=Math.max(0,(F.toolLevels.sousChef||1)-1);for(;Gn.length<i;){const e=Gn.length,t=Lr({isBot:!0,accentColor:48121}),n=-4+e*2.5,s=-1.8;t.position.set(n,0,s),et.add(t),Gn.push({mesh:t,x:n,z:s,rotY:0,held:null,state:"idle",timer:1.5,targetTable:null,workStation:null})}}Fl();const Ur=new D(new Hs(.45,.55,24),new Ut({color:4906624,side:pn}));Ur.rotation.x=-Math.PI/2;Ur.position.set(0,.035,-1.6);Ur.visible=!1;et.add(Ur);const on=new Wf({scene:et,world:Be,state:F,supplies:bt,customers:Rt,createModel:i=>Lr({accentColor:i==="cook"?2916444:2443627}),move:jt,refresh:St,serve:Jo,refreshStation:sn,robotClaims:()=>Gn.map(i=>i.targetTable).filter(Boolean)});function zy(i){const e=4.2+F.toolLevels.sousChef*.5;Gn.forEach((t,n)=>{var s,r,o;if(typeof t.y!="number"&&(t.y=0),t.state==="idle"){if(t.timer-=i,t.timer<=0){const a=new Set([...Gn.map(l=>l.targetTable),...on.actors.map(l=>{var h;return(h=l.task)==null?void 0:h.table}),...on.ready.map(l=>l.table)]),c=Rt.find(l=>l.phase==="waiting"&&!a.has(l.table));if(c){t.targetTable=c.table;const l=Be.stations.filter(h=>["grill","oven","fryer","drink"].includes(h.type));t.workStation=l[n%l.length],t.state=t.y>.5?"descending_stairs":"going_to_cook"}else t.timer=1}}else if(t.state==="descending_stairs")t.y>.2&&Math.hypot(t.x-9.35,t.z-5.8)>.35?t.z<.95&&Math.abs(t.x-9.35)>.4?jt(t,9.35,ht,.9,e,i):jt(t,9.35,0,5.8,e,i):(t.y=0,t.state="going_to_cook");else if(t.state==="going_to_cook"){if(!((s=t.targetTable)!=null&&s.customer)||t.targetTable.customer.phase!=="waiting"){t.state="idle",t.targetTable=null;return}jt(t,t.workStation.x,0,t.workStation.z+1.35,e,i)&&(t.state="cooking_dish",t.timer=Math.max(1.8,5.2-F.toolLevels.sousChef*.65),Tt(t.workStation.x,1.25,t.workStation.z,62932,6))}else if(t.state==="cooking_dish"){if(!((r=t.targetTable)!=null&&r.customer)||t.targetTable.customer.phase!=="waiting"){t.state="idle",t.targetTable=null;return}if(t.timer-=i,t.timer<=0){if(!bt.takeRecipe(t.targetTable.customer.recipe)){t.state="idle",t.timer=3,t.targetTable=null;return}t.held={kind:"plate",components:[],dishId:t.targetTable.customer.recipe.id},St(t),xe.playDing(),t.state=t.targetTable.floor===2?"climbing_stairs_foot":"delivering"}}else if(t.state==="climbing_stairs_foot")jt(t,9.35,0,5.8,e,i)&&(t.state="climbing_stairs_up");else if(t.state==="climbing_stairs_up")jt(t,9.35,ht,1.2,e,i)&&(t.state="delivering");else if(t.state==="delivering"){if(!((o=t.targetTable)!=null&&o.customer)||t.targetTable.customer.phase!=="waiting"){t.held=null,St(t),t.state="idle",t.targetTable=null;return}const a=t.targetTable.y||0;jt(t,t.targetTable.x,a,t.targetTable.z-1.35,e,i)&&(Jo(t.targetTable,t),t.targetTable=null,t.state="idle",t.timer=1)}})}function jt(i,e,t,n,s,r){const o=Rs.steer(i,e,t,n,s,r);if(o!==null)return i.mesh.position.set(i.x,i.y+(o?0:Math.abs(Math.sin(performance.now()*.012))*.05),i.z),o||(i.mesh.rotation.y=i.rotY),o;const a=i.y||0,c=e-i.x,l=t-a,h=n-i.z,d=Math.hypot(c,l,h);if(d<.25)return i.x=e,i.y=t,i.z=n,i.mesh.position.set(e,t,n),!0;const u=Math.min(d,s*r);return i.x+=c/d*u,i.y=a+l/d*u,i.z+=h/d*u,Math.hypot(c,h)>.02&&(i.rotY=Math.atan2(c,h)),i.mesh.position.set(i.x,i.y+Math.abs(Math.sin(performance.now()*.012))*.05,i.z),i.mesh.rotation.y=i.rotY,!1}function Hi(i=A){if(i===A&&F.started&&Ci.record("bonk"),i===A&&Ze.active||i===ce&&Sn.active||!F.started)return;i.swingTimer=.36,xe.playSwing();const e=2.65;let t=!1;for(const[r,o]of Qt.entries()){const a=o.mesh.position.x-i.x,c=o.mesh.position.z-i.z,l=Math.hypot(a,c);if(l<e){t=!0;const h=a/(l||1),d=c/(l||1);o.dizzyTimer=2.6,xe.playBonk(),Tt(o.mesh.position.x,1.5,o.mesh.position.z,16766720,14,2.2);const u=fo[Math.floor(Math.random()*fo.length)];Qe(o.mesh.position.x,2.2,o.mesh.position.z,u,"#fde68a"),be.sendPacket({type:"bonk_hit",targetId:r,attackerName:be.myName,kx:+(h*8.5).toFixed(2),kz:+(d*8.5).toFixed(2),quote:u})}}const n=i===A?ce.enabled?ce:null:A;if(n){const r=n.x-i.x,o=n.z-i.z,a=Math.hypot(r,o);if(a<e){t=!0;const c=r/(a||1),l=o/(a||1);n.knockVx=c*8.5,n.knockVz=l*8.5,n.dizzyTimer=2.5,xe.playBonk(),Tt(n.x,1.5,n.z,16766720,14,2.2);const h=fo[Math.floor(Math.random()*fo.length)];Qe(n.x,2.2,n.z,h,"#fde68a")}}for(const r of Gn){const o=r.x-i.x,a=r.z-i.z;Math.hypot(o,a)<e&&(t=!0,r.dizzyTimer=2,r.timer=Math.max(.2,r.timer*.4),xe.playBonk(),Tt(r.x,1.4,r.z,62932,12,2),Qe(r.x,2.1,r.z,"🤖💥 അയ്യോ മുതലാളി! സ്പീഡ് കൂട്ടി!!","#38bdf8"))}const s=i.y||0;for(const r of Rt){const o=r.mesh.position.x,a=r.mesh.position.y,c=r.mesh.position.z;if(Math.abs(a-s)>1.8)continue;const l=o-i.x,h=c-i.z;if(Math.hypot(l,h)<e){t=!0,r.dizzyTimer=2.8,r.bonkBounce=.45,r.phase==="waiting"&&(r.patience=Math.min(r.maxPatience+15,r.patience+20)),Ei(),xe.playBonk(),Tt(o,a+1.5,c,16498468,15,2.2);const u=Iu("bonk",r)||"അയ്യോ ഷെഫേ!";Qe(o,a+2.3,c,`${u} (⏳ +20s സമയം കൂടി!)`,"#fbbf24")}}t||Qe(i.x,s+1.95,i.z,"🍳 വീശി! (അടുത്ത് ആരുമില്ല)","#cbd5e1")}const Dt={active:!1,pointerId:null,dx:0,dy:0,startX:0,startY:0},Ui=document.getElementById("joystick-zone"),el=document.getElementById("joystick-stick");if(Ui&&el){Ui.addEventListener("pointerdown",e=>{e.stopPropagation(),xe.init(),Dt.active=!0,Dt.pointerId=e.pointerId;const t=Ui.getBoundingClientRect();Dt.startX=t.left+t.width/2,Dt.startY=t.top+t.height/2,Ui.setPointerCapture(e.pointerId),Ed(e.clientX,e.clientY)}),Ui.addEventListener("pointermove",e=>{!Dt.active||e.pointerId!==Dt.pointerId||Ed(e.clientX,e.clientY)});const i=e=>{e.pointerId===Dt.pointerId&&(Dt.active=!1,Dt.dx=0,Dt.dy=0,el.style.transform="translate(-50%, -50%)")};Ui.addEventListener("pointerup",i),Ui.addEventListener("pointercancel",i)}function Ed(i,e){let n=i-Dt.startX,s=e-Dt.startY;const r=Math.hypot(n,s);r>38&&(n=n/r*38,s=s/r*38),Dt.dx=n/38,Dt.dy=s/38,el.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${s}px))`}const qt={dragging:!1,pointerId:null,lastX:0,lastY:0,moved:!1},oi=document.createElement("button");oi.id="btn-chef-bike";oi.type="button";oi.textContent="🏍️ Bike [B]";oi.hidden=!0;oi.setAttribute("aria-label","ബൈക്കിൽ കയറുക / ഇറങ്ങുക");document.body.appendChild(oi);function Cf(){F.started&&(Ze.toggle(A,F,i=>Qe(A.x,2.2,A.z,i,"#fde68a")),Nr(F.cameraMode))}oi.addEventListener("click",Cf);const $i=document.createElement("button");$i.id="btn-bike-view";$i.textContent="👀 Bike POV";$i.hidden=!0;document.body.appendChild($i);$i.onclick=()=>Nr(F.cameraMode===3?1:3);const Bt={};window.addEventListener("keydown",i=>{if(!(i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA"))){if(Bt[i.code]=!0,Ls&&["Digit1","Digit2","Digit3","Digit4"].includes(i.code)){const e=parseInt(i.code.replace("Digit",""),10)-1,t=Ls.items[e];t&&Ko(t,A);return}if(i.code==="Escape"){Us.hidden=!0,qo(),document.getElementById("modal-upgrades").style.display="none",document.getElementById("modal-menu").style.display="none",document.getElementById("modal-mp").style.display="none";return}if(F.started){if(ce.enabled&&i.code==="KeyN"&&!i.repeat){const e={cameraMode:1};Sn.toggle(ce,e,t=>Qe(ce.x,2,ce.z,t,"#a5e4ff"));return}if(i.code==="KeyB"&&!i.repeat){Cf();return}Ze.active&&["KeyE","Space","KeyF","KeyQ"].includes(i.code)||(i.code==="KeyE"||i.code==="Space"?(i.preventDefault(),Ds(A)):i.code==="KeyF"?(i.preventDefault(),Hi(A)):ce.enabled&&i.code==="Period"?(i.preventDefault(),Hi(ce)):ce.enabled&&(i.code==="Enter"||i.code==="Slash")?(i.preventDefault(),Ds(ce)):i.code==="KeyQ"?Zo():i.code==="KeyV"?Uf():i.code==="KeyT"?(i.preventDefault(),Lf()):i.code==="KeyC"?Nf():(i.code==="ShiftLeft"||i.code==="ShiftRight")&&A.dashCooldown<=0&&(A.dashTimer=.26,A.dashCooldown=1.1,Tt(A.x,.3,A.z,3718648,6,1.2)))}}});window.addEventListener("keyup",i=>{Bt[i.code]=!1});const Td=new Av,Xa=new de,Cd=new gi(new L(0,1,0),0);Ct.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});document.addEventListener("mousemove",i=>{F.cameraMode===3&&document.pointerLockElement===Ct.domElement&&(Math.abs(i.movementX||0)+Math.abs(i.movementY||0)>2&&Ci.record("look"),F.fpvYaw-=(i.movementX||0)*.0026,F.fpvPitch=xt.clamp(F.fpvPitch-(i.movementY||0)*.0022,-.95,.78),A.rotY=F.fpvYaw)});Ct.domElement.addEventListener("pointerdown",i=>{var a,c;if(!F.started||Ls)return;if(F.cameraMode===3){if(i.pointerType!=="touch"&&!kr()){document.pointerLockElement!==Ct.domElement&&Xs(),i.button===2?Hi(A):i.button===0&&Ds(A);return}qt.dragging=!0,qt.pointerId=i.pointerId,qt.lastX=i.clientX,qt.lastY=i.clientY,qt.moved=!1,(c=(a=Ct.domElement).setPointerCapture)==null||c.call(a,i.pointerId);return}if(i.button===2){Hi(A);return}Xa.x=i.clientX/window.innerWidth*2-1,Xa.y=-(i.clientY/window.innerHeight)*2+1,Td.setFromCamera(Xa,mt);const e=(A.y||0)>1.8?ht:0;Cd.constant=-e;const t=new L;if(!Td.ray.intersectPlane(Cd,t))return;const n=e>1?xt.clamp(t.x,-10,10):xt.clamp(t.x,-220,220),s=e>1?xt.clamp(t.z,.9,7.6):xt.clamp(t.z,-7.2,21.8);if(e<1){let l=null,h=1.45;for(const d of Be.stations){const u=Math.hypot(n-d.x,s-d.z);u<h&&(h=u,l=d)}if(l){const d=l.x<-8.5?l.x+1.45:l.x>8.5?l.x-1.45:l.x,u=l.z<-6.2?l.z+1.45:l.z;A.targetPos={x:d,y:0,z:u,station:l},$a(l.x,l.z,0);return}}let r=null,o=1.5;for(const l of Be.tables){if(!l.unlocked||Math.abs((l.y||0)-e)>1.2)continue;const h=Math.hypot(n-l.x,s-l.z);h<o&&(o=h,r=l)}if(r){A.targetPos={x:r.x,y:r.y||0,z:r.z-1.35,table:r},$a(r.x,r.z,r.y||0);return}A.targetPos={x:n,y:e,z:s},$a(n,s,e)});Ct.domElement.addEventListener("pointermove",i=>{if(F.cameraMode===3&&qt.dragging&&i.pointerId===qt.pointerId){const e=i.clientX-qt.lastX,t=i.clientY-qt.lastY;Math.hypot(e,t)>4&&(qt.moved=!0,Ci.record("look")),qt.lastX=i.clientX,qt.lastY=i.clientY,F.fpvYaw-=e*.0055,F.fpvPitch=xt.clamp(F.fpvPitch-t*.0042,-.85,.65),A.rotY=F.fpvYaw}});const wf=i=>{qt.dragging&&i.pointerId===qt.pointerId&&(qt.dragging=!1,!qt.moved&&F.cameraMode===3&&Ds(A))};Ct.domElement.addEventListener("pointerup",wf);Ct.domElement.addEventListener("pointercancel",wf);function $a(i,e,t=0){bi.position.set(i,t+.05,e),bi.material.opacity=.9}function Af(i=A){let e=null,t=2.45;const n=i.y||0,s=i===A&&F.cameraMode===3,r=Math.sin(F.fpvYaw),o=Math.cos(F.fpvYaw);if(n<1.6)for(const a of Be.stations){const c=a.x-i.x,l=a.z-i.z,h=Math.hypot(c,l);if(h>2.45)continue;let d=h;if(s&&h>.2){const u=c/h*r+l/h*o;if(u<-.25)continue;d=h-u*.65}d<t&&(t=d,e={kind:"station",ref:a})}for(const a of Be.tables){if(!a.unlocked)continue;const c=a.y||0;if(Math.abs(n-c)>1.6)continue;const l=a.x-i.x,h=a.z-i.z,d=Math.hypot(l,h);if(d>2.55)continue;let u=d;if(s&&d>.2){const f=l/d*r+h/d*o;if(f<-.25)continue;u=d-f*.65}u<t&&(t=u,e={kind:"table",ref:a})}return e}function Ds(i=A){if(i===A&&F.started&&Ci.record("use"),i===A&&Vi.size||i===A&&Ze.active||i===ce&&Sn.active)return;if(i===A&&Ls){qo();return}if(be.role!=="guest"&&on.takeReady(i)){xe.playPickup();return}const e=Af(i);e&&(e.kind==="station"?zl(e.ref,i):e.kind==="table"&&Tf(e.ref,i))}function wn(){const i=En[F.hotelLevel-1];document.getElementById("hud-stars").textContent=i.stars,document.getElementById("hud-hotel-name").textContent=i.name,document.getElementById("hud-hotel-sub").textContent=`Tier ${F.hotelLevel}/${En.length} • +${Math.round((i.tipMultiplier-1)*100)}% Tips`,document.getElementById("hud-coins").textContent=`₹${F.coins.toLocaleString()}`,document.getElementById("hud-served").textContent=F.totalServed.toString(),document.getElementById("hud-combo").textContent=`x${F.combo.toFixed(1)}`,document.getElementById("hud-menu-count").textContent=`${F.unlockedRecipes.size}/${Vn.length}`;const e=En[F.hotelLevel];let t=e&&F.coins>=e.cost;if(!t)for(const n of Object.keys(Vc)){const s=Vc[n],r=F.toolLevels[n]||1;if(r<s.maxLevel){const o=Math.round(s.baseCost*Math.pow(s.costScale,r-1));if(F.coins>=o){t=!0;break}}}document.getElementById("upgrade-dot").style.display=t?"inline-block":"none"}function ks(){const i=document.getElementById("hotel-upgrade-banner"),e=En[F.hotelLevel];if(e){const s=F.coins>=e.cost;i.innerHTML=`
      <div class="hotel-next-card">
        <div>
          <div style="font-size:0.78rem;color:#fbbf24;font-weight:800;">NEXT GRAND HOTEL EXPANSION (TIER ${e.level}/10)</div>
          <h3 style="font-size:1.25rem;margin-top:3px;">${e.stars} ${e.name}</h3>
          <p style="font-size:0.84rem;color:#cbd5e1;margin-top:4px;">${e.desc}</p>
        </div>
        <button class="buy-btn" id="btn-buy-hotel-tier" ${s?"":"disabled"}>
          🏨 Upgrade Hotel (₹${e.cost.toLocaleString()})
        </button>
      </div>
    `,document.getElementById("btn-buy-hotel-tier").onclick=()=>{F.coins<e.cost||(F.coins-=e.cost,F.hotelLevel+=1,xe.playUpgrade(),br(Be,F.hotelLevel,F.toolLevels.decorAmbiance,F.toolLevels),Tt(0,2.2,2,16766720,26,2.5),Qe(0,2.5,1.5,`🎉 UPGRADED TO ${e.name.toUpperCase()}!`,"#fbbf24"),Ps(),wn(),ks())}}else i.innerHTML=`
      <div class="hotel-next-card">
        <div>
          <h3 style="font-size:1.25rem;color:#fde68a;">👑 MAXIMUM CELESTIAL EMPIRE REACHED!</h3>
          <p style="font-size:0.85rem;color:#cbd5e1;">Your 5-Star Palace is at peak architectural prestige (+325% VIP Tips)!</p>
        </div>
      </div>
    `;const t=document.getElementById("hotel-tier-list");t.innerHTML=En.map(s=>`
      <div class="tier-card ${s.level===F.hotelLevel?"current":s.level<F.hotelLevel?"unlocked":""}">
        <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.86rem;">
          <span>Lv.${s.level} ${s.name}</span>
          <span>${s.stars}</span>
        </div>
        <div style="font-size:0.74rem;color:#cbd5e1;margin-top:4px;">${s.desc}</div>
        <div style="font-size:0.72rem;color:#4ade80;margin-top:6px;font-weight:700;">
          Floors: ${s.floors||1}F • Tables: ${s.tables} • Tips: x${s.tipMultiplier.toFixed(2)}
        </div>
      </div>
    `).join("");const n=document.getElementById("tools-upgrade-grid");n.innerHTML="",Fy(n),Object.values(Vc).forEach(s=>{const r=F.toolLevels[s.id]||1,o=r>=s.maxLevel,a=Math.round(s.baseCost*Math.pow(s.costScale,r-1)),c=s.id==="sousChef"&&(F.hotelLevel<(s.minHotelLevel||3)||be.role==="guest"),l=!o&&!c&&F.coins>=a,h=s.tiers[Math.min(r-1,s.tiers.length-1)],d=o?"MAXED":s.tiers[Math.min(r,s.tiers.length-1)];let u='<div class="lvl-dots">';for(let m=1;m<=s.maxLevel;m++)u+=`<div class="lvl-dot ${m<=r?"on":""}"></div>`;u+="</div>";const f=document.createElement("div");f.className="upgrade-card",f.innerHTML=`
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3>${s.icon} ${s.name}</h3>
          <span style="font-size:0.76rem;color:#fbbf24;font-weight:800;">Lv.${r}/${s.maxLevel}</span>
        </div>
        <div style="font-size:0.78rem;color:#38bdf8;font-weight:700;margin-top:3px;">Current: ${h}</div>
        ${u}
        <p style="font-size:0.75rem;color:#cbd5e1;margin-top:7px;line-height:1.35;">${s.desc}</p>
      </div>
      <button class="buy-btn" ${l?"":"disabled"}>
        ${c?be.role==="guest"?"🔒 Host മാത്രം hire ചെയ്യാം":"🔒 Hotel Level 3-ൽ തുറക്കും":o?"✨ MAX LEVEL":`${s.id==="sousChef"?"👨‍🍳 Hire":"⬆️"} ${d} (₹${a.toLocaleString()})`}
      </button>
    `,f.querySelector("button").onclick=()=>{o||F.coins<a||s.id==="sousChef"&&(F.hotelLevel<(s.minHotelLevel||3)||be.role==="guest")||(F.coins-=a,F.toolLevels[s.id]=r+1,xe.playUpgrade(),br(Be,F.hotelLevel,F.toolLevels.decorAmbiance,F.toolLevels),Fl(),Tt(A.x,1.5,A.z,3718648,16,2),Ps(),wn(),ks())},n.appendChild(f)})}function Fy(i){const e=document.createElement("section");e.className="upgrade-card",e.id="staff-hire-panel",e.style.gridColumn="1 / -1",e.innerHTML=`<h3>👨‍🍳🍽️ ആളുകളെ ജോലിക്ക് എടുക്കാം</h3><p>Single-player ✅ · AI bot helpers · Level 1 മുതൽ · ഒറ്റത്തവണ ചെലവ് · ശമ്പളം ഇല്ല · Pantry stock വേണം</p><p>Cook stock ഉപയോഗിച്ച് ഭക്ഷണം തയ്യാറാക്കും; waiter pass / counter-ലെ ready dishes എടുത്ത് serve ചെയ്യും. Ready dish ഉള്ളപ്പോൾ pass marker-ൽ E / Use അമർത്തി നിങ്ങൾക്കും എടുക്കാം.</p><div id="staff-hire-buttons" style="display:flex;flex-wrap:wrap;gap:10px"></div><p>👨‍🍳 ${on.counts.cook}/2 cooks · 🍽️ ${on.counts.waiter}/2 waiters</p>`;for(const t of["cook","waiter"]){const n=document.createElement("button");n.className="buy-btn",n.id=`hire-human-${t}`,n.disabled=be.role==="guest"||on.counts[t]>=ol||F.coins<fr[t],n.textContent=be.role==="guest"?"🔒 Host മാത്രം hire ചെയ്യാം":`${t==="cook"?"👨‍🍳 Cook":"🍽️ Waiter"} hire ₹${fr[t]} (${on.counts[t]}/2)`,n.onclick=()=>{const s=on.hire(t,be.role!=="guest");s.ok?(Ps(),wn(),xe.playUpgrade(),ks()):xr(s.reason)},e.querySelector("#staff-hire-buttons").appendChild(n)}i.appendChild(e)}function Rf(){const i=document.getElementById("recipes-grid");i.innerHTML="",Vn.forEach(e=>{const t=F.unlockedRecipes.has(e.id),n=F.hotelLevel>=e.minHotelLevel,s=!t&&n&&F.coins>=e.unlockCost,r=document.createElement("div");r.className="recipe-card",r.style.borderColor=t?"rgba(74, 222, 128, 0.5)":"rgba(148, 163, 184, 0.25)",r.innerHTML=`
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3>${e.emoji} ${e.name}</h3>
          <span style="color:#4ade80;font-weight:800;font-size:0.88rem;">₹${e.price}</span>
        </div>
        <div style="font-size:0.7rem;color:#fbbf24;font-weight:700;margin-top:2px;">
          ${e.category} • Min Hotel Lv.${e.minHotelLevel}
        </div>
        <div style="font-size:0.76rem;color:#e2e8f0;margin-top:8px;background:rgba(0,0,0,0.28);padding:7px 9px;border-radius:8px;">
          <b>Recipe:</b> ${e.guide}
        </div>
      </div>
      ${t?'<button class="buy-btn" disabled style="background:#14532d;color:#86efac;">✅ Active on Hotel Menu</button>':n?`<button class="buy-btn" ${s?"":"disabled"}>🔓 Unlock Dish (₹${e.unlockCost})</button>`:`<button class="buy-btn" disabled>🔒 Needs Hotel Tier ${e.minHotelLevel}</button>`}
    `,!t&&n&&(r.querySelector("button").onclick=()=>{F.coins<e.unlockCost||(F.coins-=e.unlockCost,F.unlockedRecipes.add(e.id),xe.playUpgrade(),Ps(),wn(),Rf())}),i.appendChild(r)})}function Ei(){const i=document.getElementById("orders-list"),e=Rt.filter(t=>t.phase==="waiting");i.innerHTML=e.map(t=>{const n=Math.max(0,Math.min(100,t.patience/t.maxPatience*100)),s=n>55?"#22c55e":n>25?"#f59e0b":"#ef4444",r=En[F.hotelLevel-1].tipMultiplier*(t.isVIP?1.75:1),o=Math.round(t.recipe.price*r);return`
        <div class="order-ticket ${t.isVIP?"vip":""}" data-cid="${t.id}">
          <div class="ticket-top">
            <span>${t.isVIP?"👑 ":""}${t.recipe.emoji} ${t.recipe.name}</span>
            <span class="ticket-price">~₹${o}</span>
          </div>
          <div class="ticket-guide">${t.table.floor===2?"⬆️ 2nd Floor":"1F"} Table #${t.table.id+1} • ${t.recipe.guide}</div>
          <div class="patience-bar">
            <div class="patience-fill" style="width:${n}%;background:${s};"></div>
          </div>
        </div>
      `}).join(""),i.querySelectorAll(".order-ticket").forEach(t=>{t.onclick=()=>Zo()})}const Tr=document.getElementById("world-labels"),ja=new Map,rr=new Map,By=new L;function Cr(i,e,t){const n=By.set(i,e,t);return n.project(mt),n.z>1||n.z<-1||Math.abs(n.x)>1.1||Math.abs(n.y)>1.1?null:{sx:(n.x*.5+.5)*window.innerWidth,sy:(-n.y*.5+.5)*window.innerHeight}}function Qe(i,e,t,n,s="#4ade80"){const r=Cr(i,e,t);if(!r)return;const o=document.createElement("div");o.className="floating-fx",o.style.left=`${r.sx}px`,o.style.top=`${r.sy}px`,o.style.color=s,o.textContent=n,Tr.appendChild(o),setTimeout(()=>o.remove(),1250)}function or(i,e){i._lastHTML!==e&&(i.innerHTML=e,i._lastHTML=e)}function Gy(){const i=F.started&&Math.abs(A.x)<11.5&&A.z>-8&&A.z<8.6;for(const t of[...ja.values(),...rr.values()])i||(t.style.display="none");for(const t of Be.stations){let n=ja.get(t.id);if(n||(n=document.createElement("div"),n.className="world-tag",Tr.appendChild(n),ja.set(t.id,n)),!i||Math.hypot(A.x-t.x,A.z-t.z)>9||(A.y||0)>2){n.style.display="none";continue}const s=Cr(t.x,1.75,t.z);if(!s){n.style.display="none";continue}if(n.style.display="block",n.style.left=`${s.sx}px`,n.style.top=`${s.sy}px`,t.processTimer>0){const r=Math.round(Math.min(100,(t.processDuration-t.processTimer)/t.processDuration*100));n.className="world-tag cooking",or(n,`
        <div>${t.icon} Cooking...</div>
        <div class="mini-prog"><div class="mini-prog-fill" style="width:${r}%"></div></div>
      `)}else if(t.heldItem)n.className="world-tag",or(n,`✅ ${bf(t.heldItem)}`);else{n.className="world-tag";const r=t.toolKey?` <span style="color:#fbbf24;">Lv.${F.toolLevels[t.toolKey]}</span>`:"";or(n,`${t.icon} ${t.title.split("#")[0].trim()}${r}`)}}const e=new Set(Rt.map(t=>t.id));for(const[t,n]of rr.entries())e.has(t)||(n.remove(),rr.delete(t));for(const t of Rt){let n=rr.get(t.id);if(n||(n=document.createElement("div"),n.className="world-tag order-bubble",Tr.appendChild(n),rr.set(t.id,n)),!i||Math.hypot(A.x-t.mesh.position.x,A.z-t.mesh.position.z)>10||Math.abs((A.y||0)-(t.mesh.position.y||0))>2||t.phase!=="waiting"&&t.phase!=="eating"){n.style.display="none";continue}const s=Cr(t.mesh.position.x,t.mesh.position.y+2.15,t.mesh.position.z);if(!s){n.style.display="none";continue}if(n.style.display="block",n.style.left=`${s.sx}px`,n.style.top=`${s.sy}px`,t.phase==="waiting"){const r=Math.round(Math.max(0,Math.min(100,t.patience/t.maxPatience*100))),o=r>55?"#22c55e":r>25?"#f59e0b":"#ef4444";or(n,`
        <div>${t.isVIP?"👑 ":""}${t.recipe.emoji} ${t.recipe.name}</div>
        <div class="mini-prog" style="width:100%;background:#e2e8f0;">
          <div class="mini-prog-fill" style="width:${r}%;background:${o};"></div>
        </div>
      `)}else or(n,"😋 Delicious! ⭐")}Hy()}const po=new Map;function Hy(){const i=[];ce.enabled&&i.push({key:"local_p2",name:"🟢 Chef 2 (You)",x:ce.x,y:ce.y||0,z:ce.z});for(const[t,n]of Qt.entries())i.push({key:t,name:`👨‍🍳 ${n.name}`,x:n.mesh.position.x,y:n.mesh.position.y||0,z:n.mesh.position.z});const e=new Set(i.map(t=>t.key));for(const[t,n]of po.entries())e.has(t)||(n.remove(),po.delete(t));for(const t of i){let n=po.get(t.key);n||(n=document.createElement("div"),n.className="world-tag",n.style.borderColor="#c4b5fd",n.style.background="rgba(30, 27, 75, 0.9)",Tr.appendChild(n),po.set(t.key,n));const s=Cr(t.x,t.y+2.05,t.z);if(!s){n.style.display="none";continue}n.style.display="block",n.style.left=`${s.sx}px`,n.style.top=`${s.sy}px`,n.textContent=t.name}Wy()}const zo=new Map;let tl=0;function Vy(i,e){let t=zo.get(i);if(t)t.text=e,t.expiresAt=performance.now()+4500;else{const n=document.createElement("div");n.className="world-tag chef-speech",Tr.appendChild(n),t={text:e,expiresAt:performance.now()+4500,el:n},zo.set(i,t)}t.el.textContent=`💬 ${e}`}function Wy(){const i=performance.now();for(const[e,t]of zo.entries()){if(i>t.expiresAt){t.el.remove(),zo.delete(e);continue}let n=A.x,s=A.y||0,r=A.z;if(e!=="self"&&e!==be.myId){const a=Qt.get(e);if(!a){t.el.style.display="none";continue}n=a.mesh.position.x,s=a.mesh.position.y||0,r=a.mesh.position.z}const o=Cr(n,s+2.55,r);if(!o){t.el.style.display="none";continue}t.el.style.display="block",t.el.style.left=`${o.sx}px`,t.el.style.top=`${o.sy}px`}}function Pf({senderId:i,name:e,text:t,color:n="#fde68a",isSelf:s=!1}){const r=document.getElementById("chat-messages");if(!r)return;const o=document.createElement("div");o.className="chat-msg";const a=document.createElement("span");a.className="chat-author",a.style.color=s?"#fde68a":n,a.textContent=`${e}:`;const c=document.createElement("span");for(c.textContent=t,o.appendChild(a),o.appendChild(c),r.appendChild(o);r.children.length>50;)r.removeChild(r.firstChild);r.scrollTop=r.scrollHeight,Vy(s?"self":i,t);const l=document.getElementById("chat-dock");if(!s&&l&&l.classList.contains("minimized")){tl+=1;const h=document.getElementById("chat-unread-dot");h&&(h.textContent=tl.toString(),h.style.display="inline-block")}}function If(i){const e=(i||"").trim();if(!e)return;const t=document.getElementById("mp-chef-name");t&&t.value.trim()&&(be.myName=t.value.trim());const n=be.sendChatMessage(e,"#38bdf8");n&&(Pf(n),xe.playPickup())}function Lf(){var t;wi();const i=document.getElementById("chat-dock"),e=document.getElementById("chat-unread-dot");i&&i.classList.remove("minimized"),tl=0,e&&(e.style.display="none"),(t=document.getElementById("chat-input"))==null||t.focus()}be.onChatMessage=i=>{Pf({...i,isSelf:!1}),xe.playBell()};be.onBonkEvent=i=>{if(i.targetId===be.myId||!i.targetId)A.knockVx=i.kx||0,A.knockVz=i.kz||5,A.dizzyTimer=2.6,xe.playBonk(),Tt(A.x,1.5,A.z,16766720,16,2.3),Qe(A.x,2.25,A.z,`💥 ${i.attackerName||"Friend"} നിങ്ങളെ ചട്ടുകം കൊണ്ട് തല്ലി!!`,"#ef4444");else{const e=Qt.get(i.targetId);e&&(e.dizzyTimer=2.5,xe.playBonk(),Tt(e.mesh.position.x,1.5,e.mesh.position.z,16766720,12,2))}};be.onRosterChange=(i,e)=>{for(const n of["btn-mp-host","btn-mp-join","btn-mp-tab-host","btn-mp-tab-join"]){const s=document.getElementById(n);s&&(s.disabled=e)}const t=document.getElementById("mp-roster");t&&t.replaceChildren(...i.map(n=>{const s=document.createElement("li"),r=n.id===be.myId?"നിങ്ങൾ":n.role==="host"?"Host":n.role==="local"?"Keyboard":"Guest";return s.textContent=`🟢 ${n.name} · ${r}`,s}))};be.onStatusChange=(i,e)=>{const t=document.getElementById("mp-status-text");if(t&&(t.textContent=i),!Ze.everMounted){const s=[...new Set([be.myId,...Qt.keys()])].sort(),r=Math.max(0,s.indexOf(be.myId));Ze.mesh.position.x=4+r*1.5}const n=document.getElementById("hud-mp-count");n&&(n.textContent=`${e}P`)};be.onToast=i=>{Qe(A.x,2.25,A.z,i,"#c4b5fd")};be.onRemoteChefUpdate=(i,e)=>{let t=Qt.get(i);if(!t){const r=[3718648,11032055,16096779,15485081],o=e.color||r[Qt.size%r.length],a=Lr({isBot:!1,primaryColor:16777215,accentColor:o});a.position.set(e.x||0,e.y||0,e.z||-2),et.add(a),t={id:i,name:e.name||"Friend Chef",mesh:a,targetX:e.x||0,targetY:e.y||0,targetZ:e.z||-2,targetRotY:e.rotY||0,held:null,lastHeldJson:"null"},Qt.set(i,t),xe.playBell(),be.notifyStatus(be.role==="host"?`Hosting ${be.roomCode||"Room"}`:`Connected to ${be.roomCode||"Host"}`)}t.bikeMesh||(t.bikeMesh=Au(),et.add(t.bikeMesh));const n=e.bike;t.bikeMesh.visible=!0,n&&Number.isFinite(n.x)&&Number.isFinite(n.z)?(t.bikeMesh.position.set(xt.clamp(n.x,-220,220),0,xt.clamp(n.z,9.2,21.4)),t.bikeMesh.rotation.y=Number.isFinite(n.heading)?n.heading:0,t.bikeMesh.userData.handlebar&&(t.bikeMesh.userData.handlebar.rotation.y=xt.clamp(n.steer||0,-.5,.5))):e.riding&&(t.bikeMesh.position.set(e.x||0,0,e.z||10),t.bikeMesh.rotation.y=e.rotY||0),t.riding=!!e.riding,t.name=e.name||t.name,t.targetX=e.x,t.targetY=typeof e.y=="number"?e.y:0,t.targetZ=e.z,t.targetRotY=e.rotY;const s=JSON.stringify(e.held||null);s!==t.lastHeldJson&&(t.lastHeldJson=s,t.held=e.held||null,St(t))};be.onRemoteChefLeave=i=>{const e=Qt.get(i);e&&(et.remove(e.mesh),e.bikeMesh&&et.remove(e.bikeMesh),Qt.delete(i))};be.onGuestAction=(i,e)=>{if(e){if(e.kind==="supply"){Yy(i,e);return}if(e.kind==="station"){const t=Be.stations.find(n=>n.id===e.stationId);if(t){const n={id:i,x:t.x,z:t.z,held:e.held||null,mesh:{userData:{carryAnchor:new We,handL:{position:{set(){}}},handR:{position:{set(){}}}}}};zl(t,n)}}else if(e.kind==="serve_table"){const t=Be.tables.find(n=>n.id===e.tableId);if(t&&t.customer&&t.customer.phase==="waiting"){const n={held:{kind:"plate",components:[],dishId:e.dishId},mesh:{userData:{carryAnchor:new We,handL:{position:{set(){}}},handR:{position:{set(){}}}}}};Jo(t,n)}}}};be.onWorldSync=i=>{if(!i)return;i.supplies&&(bt.apply(i.supplies),Zi(),Mf.decorate()),Number.isFinite(i.shiftMinute)&&(Pt.data.minute=i.shiftMinute),Array.isArray(i.reviews)&&(Pt.data.reviews=i.reviews.slice(-30)),i.daily&&typeof i.daily.date=="string"&&(Pt.data.daily=i.daily);let e=!1;if(i.hotelLevel&&i.hotelLevel!==F.hotelLevel&&(F.hotelLevel=i.hotelLevel,e=!0),typeof i.coins=="number"&&(F.coins=i.coins),typeof i.totalServed=="number"&&(F.totalServed=i.totalServed),Array.isArray(i.unlockedRecipes)&&(F.unlockedRecipes=new Set(i.unlockedRecipes)),i.toolLevels&&JSON.stringify(i.toolLevels)!==JSON.stringify(F.toolLevels)&&(Object.assign(F.toolLevels,i.toolLevels),e=!0),e&&(br(Be,F.hotelLevel,F.toolLevels.decorAmbiance,F.toolLevels),Fl()),Array.isArray(i.stations))for(const t of i.stations){const n=Be.stations.find(s=>s.id===t.id);n&&(n.processTimer>0&&t.processTimer<=0&&t.heldItem&&t.preparedBy===be.myId&&Pt.event("processed"),n.preparedBy=t.preparedBy,n.processOutput=t.processOutput||null,n.processTimer=t.processTimer,n.processDuration=t.processDuration,JSON.stringify(n.heldItem)!==JSON.stringify(t.heldItem)&&(n.heldItem=t.heldItem,sn(n)))}if(Array.isArray(i.tables))for(const t of i.tables){const n=Be.tables.find(s=>s.id===t.id);if(n){if(!t.cust&&n.servedMesh&&(n.dishAnchor.remove(n.servedMesh),n.servedMesh=null),t.cust)if(!n.customer||n.customer.id!==t.cust.id){if(n.customer){et.remove(n.customer.mesh);const c=Rt.indexOf(n.customer);c!==-1&&Rt.splice(c,1)}const s=Vn.find(c=>c.id===t.cust.recipeId)||Vn[0],r=Cu({isVIP:t.cust.isVIP}),o=n.y||0;r.position.set(n.x,o+.08,n.z+1.1),r.rotation.y=Math.PI,et.add(r);const a={id:t.cust.id,mesh:r,x:n.x,y:o,z:n.z+1.1,rotY:Math.PI,table:n,recipe:s,isVIP:t.cust.isVIP,phase:t.cust.phase,patience:t.cust.patience,maxPatience:t.cust.maxPatience,eatTimer:2};n.customer=a,Rt.push(a)}else n.customer.phase=t.cust.phase,n.customer.patience=t.cust.patience;else if(n.customer){et.remove(n.customer.mesh);const s=Rt.indexOf(n.customer);s!==-1&&Rt.splice(s,1),n.customer=null}}}on.apply(i.staff),wn(),Ei()};function Df(){return{staff:on.snapshot(),supplies:bt.snapshot(),shiftMinute:Pt.data.minute,reviews:Pt.data.reviews,daily:Pt.data.daily,coins:F.coins,totalServed:F.totalServed,hotelLevel:F.hotelLevel,unlockedRecipes:Array.from(F.unlockedRecipes),toolLevels:F.toolLevels,stations:Be.stations.map(i=>({id:i.id,heldItem:i.heldItem,processTimer:i.processTimer,processDuration:i.processDuration,processOutput:i.processOutput,preparedBy:i.preparedBy})),tables:Be.tables.map(i=>({id:i.id,cust:i.customer?{id:i.customer.id,recipeId:i.customer.recipe.id,isVIP:i.customer.isVIP,phase:i.customer.phase,patience:i.customer.patience,maxPatience:i.customer.maxPatience}:null}))}}document.getElementById("btn-start-game").onclick=()=>{F.started=!0,jo.setStarted(!0),xe.init(),xe.playUpgrade(),document.getElementById("welcome-modal").style.display="none",Nr(3,!0),Xs()};document.getElementById("btn-close-pantry").onclick=qo;document.getElementById("btn-open-upgrades").onclick=()=>{wi(),ks(),document.getElementById("modal-upgrades").style.display="flex"};document.getElementById("hud-hotel-badge").onclick=()=>{wi(),ks(),document.getElementById("modal-upgrades").style.display="flex"};document.getElementById("btn-open-menu").onclick=()=>{wi(),Rf(),document.getElementById("modal-menu").style.display="flex"};be.notifyStatus("Multiplayer Ready");const Vi=new Map,ar=new Set;let Xy=0,wd=-1;const Kt=document.createElement("section");Kt.id="supply-panel";Kt.hidden=!0;Kt.innerHTML='<div class="supply-toolbar"><button id="hotel-service">🏨 Hotel</button><button id="grocery-open">📦 Stock / കട</button></div><div id="grocery-modal" hidden><div class="grocery-header"><h3>PALACHARAK KADA · പലചരക്ക് കട</h3><button id="grocery-close" aria-label="Close store">✕</button></div><p id="supply-location"></p><button id="supply-refill">📦 Hotel pantry-ൽ Refill</button><div id="supply-items"></div><p id="supply-message" role="status"></p></div>';document.body.appendChild(Kt);const Us=Kt.querySelector("#grocery-modal");function xr(i){Kt.querySelector("#supply-message").textContent=i,Qe(A.x,2.2,A.z,i,"#fde68a")}function $y(i){return(i.y||0)<1&&Be.stations.some(e=>e.type==="pantry"&&Math.hypot(i.x-e.x,i.z-e.z)<3.2)}function jy(){for(const i of Rt)["leaving","leaving_street","walking_to_top_stairs","descending_stairs"].includes(i.phase)||(i.table.customer===i&&(i.table.customer=null),i.table.servedMesh&&(i.table.dishAnchor.remove(i.table.servedMesh),i.table.servedMesh=null),i.phase=(i.y||0)>.5?"walking_to_top_stairs":"leaving",i.mesh.rotation.x=0);for(const i of Gn)i.state="idle",i.targetTable=null,i.timer=2,i.held=null,St(i);Ei()}function kf(i,e,t){if(i.op==="toggle")return t?(bt.open=!bt.open,bt.open||jy(),bt.save(),{ok:!0,text:bt.open?"🟢 Hotel OPEN":"🔴 Hotel CLOSED — എല്ലാവരും പുറത്തേക്ക് പോകുന്നു"}):{ok:!1,text:"🏨 Open/Close host മാത്രം"};if(i.op==="take")return bt.take(i.itemId)?{ok:!0}:{ok:!1,text:"📦 Stock തീർന്നു! PALACHARAK KADA-യിൽ നിന്ന് വാങ്ങി refill ചെയ്യൂ"};if(i.op==="buy"){if((e.y||0)>1||Math.hypot(e.x-Tn.x,e.z-Tn.z)>4||e.riding)return{ok:!1,text:"🏪 കടയ്ക്ക് മുന്നിൽ bike നിർത്തി ഇറങ്ങൂ (റോഡിൽ വലത്തേക്ക് 90m)"};const n=bt.buy(i.itemId,F);return Ps(),{ok:!n,text:n||`📦 +${Wc} വാങ്ങി — hotel pantry-ൽ refill ചെയ്യൂ`}}if(i.op==="refill"){if(!$y(e))return{ok:!1,text:"📦 Hotel pantry-യുടെ അടുത്തെത്തൂ"};const n=bt.refill();return{ok:!0,refilled:n,text:n?`✅ ${n} ingredients refill ചെയ്തു`:"📦 ബാഗ് കാലിയാണ് — കടയിൽ നിന്ന് വാങ്ങൂ"}}return{ok:!1,text:"Invalid supply action"}}function ji(i,e){if(be.role==="guest"){if(Vi.size){xr("⏳ മുമ്പത്തെ request പൂർത്തിയാകട്ടെ");return}const n=`${be.myId}:${++Xy}`,s=setTimeout(()=>{Vi.delete(n),xr("കണക്ഷൻ മറുപടി കിട്ടിയില്ല — stock പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ")},8e3);Vi.set(n,{callback:e,timer:s,op:i.op}),be.sendPacket({type:"guest_action",action:{kind:"supply",...i,requestId:n}});return}const t=kf(i,{...A,riding:Ze.active},!0);t.text&&xr(t.text),t.ok&&(i.op==="take"&&Pt.event("pickup"),i.op==="buy"&&Pt.event("shop_buy"),i.op==="refill"&&t.refilled>0&&Pt.event("shop_refill"),e==null||e()),Zi(),wn()}function Yy(i,e){const t=Qt.get(i);if(!t||typeof e.requestId!="string")return;const n=i+":"+e.requestId;if(ar.has(n))return;ar.add(n),ar.size>512&&ar.delete(ar.values().next().value);const s=kf(e,{x:t.targetX,z:t.targetZ,y:t.targetY,riding:t.riding},!1);be.sendPacket({type:"supply_result",targetId:i,requestId:e.requestId,result:s,supplies:bt.snapshot(),coins:F.coins}),Zi(),wn()}be.onSupplyResult=i=>{var t;if(i.targetId!==be.myId)return;const e=Vi.get(i.requestId);e&&(clearTimeout(e.timer),Vi.delete(i.requestId),bt.apply(i.supplies),F.coins=i.coins,i.result.text&&xr(i.result.text),i.result.ok&&(e.op==="take"&&Pt.event("pickup"),e.op==="buy"&&Pt.event("shop_buy"),e.op==="refill"&&i.result.refilled>0&&Pt.event("shop_refill"),(t=e.callback)==null||t.call(e)),Zi(),wn())};function Fo(){return F.started&&!Ze.active&&(A.y||0)<1&&Math.hypot(A.x-Tn.x,A.z-Tn.z)<=4}function Zi(){const i=Fo();Kt.querySelector("#grocery-open").hidden=!i,i||(Us.hidden=!0);const e=Kt.querySelector("#hotel-service");e.textContent=bt.open?"🟢 OPEN · Close":"🔴 CLOSED · Open",e.disabled=be.role==="guest";const t=Object.values(bt.cargo).reduce((s,r)=>s+r,0);if(Kt.querySelector("#supply-location").textContent=`ബാഗ് ${t}/42 · പണം ₹${F.coins} · കട: hotel-ന്റെ വലത്ത് x=90m. 6 എണ്ണം വീതമുള്ള പാക്കുകൾ.`,Us.hidden)return;Kt.querySelector("#supply-items").replaceChildren(...Object.entries(Nt).map(([s,r])=>{const o=document.createElement("div");o.className="supply-row";const a=document.createElement("span");a.textContent=`${r.emoji} ${r.name} · Stock ${bt.stock[s]} · Bag ${bt.cargo[s]}`;const c=document.createElement("button");return c.textContent=`+6 · ₹${Uo[s]}`,c.disabled=Math.hypot(A.x-Tn.x,A.z-Tn.z)>4||Ze.active||F.coins<Uo[s]||t+6>42,c.onclick=()=>ji({op:"buy",itemId:s}),o.append(a,c),o}))}Kt.querySelector("#hotel-service").onclick=()=>ji({op:"toggle"});Kt.querySelector("#grocery-open").onclick=()=>{Fo()&&(wi(),Us.hidden=!1,Zi())};Kt.querySelector("#grocery-close").onclick=()=>{Us.hidden=!0,Xs()};Kt.querySelector("#supply-refill").onclick=()=>ji({op:"refill"});Zi();document.getElementById("btn-open-mp").onclick=()=>{wi(),document.getElementById("modal-mp").style.display="flex"};document.getElementById("btn-mp-host").onclick=()=>{const i=document.getElementById("mp-chef-name").value.trim()||"Host Chef",e=be.hostOnlineRoom(i,15087942);document.getElementById("mp-room-display").style.display="flex",document.getElementById("mp-room-code-val").textContent=e,xe.playUpgrade()};document.getElementById("btn-copy-code").onclick=()=>{var e;const i=`${window.location.origin}${window.location.pathname}?room=${be.roomCode}`;(e=navigator.clipboard)==null||e.writeText(i),Qe(A.x,2.2,A.z,`📋 Copied Invite Link (${be.roomCode})!`,"#4ade80")};document.getElementById("btn-mp-join").onclick=()=>{const i=document.getElementById("mp-chef-name").value.trim()||"Guest Chef",e=document.getElementById("mp-join-code").value.trim().toUpperCase();e&&(be.joinOnlineRoom(e,i,3718648),xe.playBell())};document.getElementById("btn-mp-local2p").onclick=i=>{ce.enabled=!ce.enabled,ce.mesh.visible=ce.enabled,Sn.mesh.visible=ce.enabled,ce.enabled||(Sn.active=!1,Sn.speed=0),be.toggleLocalKeyboardCoop(ce.enabled),i.currentTarget.textContent=ce.enabled?"✅ 2-Player Keyboard Active (Click to Disable)":"➕ Enable 2-Player Keyboard Multiplayer",ce.enabled&&(xe.playUpgrade(),Tt(ce.x,1.2,ce.z,2278750,14,1.8),Qe(ce.x,2,ce.z,"🟢 Chef 2 Joined! (Arrows + Enter)","#4ade80"))};document.getElementById("btn-mp-tab-host").onclick=()=>{const i=document.getElementById("mp-chef-name").value.trim()||"Tab Host";be.enableSameBrowserTabSync(i,15087942,!0),xe.playUpgrade()};document.getElementById("btn-mp-tab-guest").onclick=()=>{const i=document.getElementById("mp-chef-name").value.trim()||"Tab Guest";be.enableSameBrowserTabSync(i,3718648,!1),xe.playBell()};document.getElementById("btn-mp-disconnect").onclick=()=>{be.disconnectAll();for(const i of Qt.values())et.remove(i.mesh);Qt.clear(),document.getElementById("mp-room-display").style.display="none"};const Ya=new URLSearchParams(window.location.search).get("room");Ya&&(document.getElementById("mp-join-code").value=Ya.toUpperCase(),setTimeout(()=>{F.started=!0,jo.setStarted(!0),document.getElementById("welcome-modal").style.display="none",be.joinOnlineRoom(Ya.toUpperCase(),"Friend Chef",3718648)},500));var Pd;window.innerWidth<=860&&((Pd=document.getElementById("chat-dock"))==null||Pd.classList.add("minimized"));const Ad=document.getElementById("btn-quick-cook");Ad&&(Ad.onclick=()=>{xe.init(),Zo()});var Id;(Id=document.getElementById("mob-btn-interact"))==null||Id.addEventListener("pointerdown",i=>{i.stopPropagation(),xe.init(),Ds(A)});var Ld;(Ld=document.getElementById("mob-btn-bonk"))==null||Ld.addEventListener("pointerdown",i=>{i.stopPropagation(),xe.init(),Hi(A)});var Dd;(Dd=document.getElementById("btn-desktop-bonk"))==null||Dd.addEventListener("click",()=>{xe.init(),Hi(A)});var kd;(kd=document.getElementById("mob-btn-smart"))==null||kd.addEventListener("pointerdown",i=>{i.stopPropagation(),xe.init(),Zo()});var Ud;(Ud=document.getElementById("mob-btn-dash"))==null||Ud.addEventListener("pointerdown",i=>{i.stopPropagation(),xe.init(),A.dashCooldown<=0&&(A.dashTimer=.28,A.dashCooldown=1,Tt(A.x,.3,A.z,3718648,7,1.3))});function Nr(i,e=!1){Ze.active&&(i=i===3?3:1),F.cameraMode=i;const t=i===3;A.mesh.visible=!t,Ws.visible=t,zn.visible=!Ze.active;const n=document.getElementById("fpv-crosshair");n&&(n.style.display=t?"flex":"none");const s=document.getElementById("btn-fpv");if(s&&s.classList.toggle("active",t),t?(F.fpvYaw=A.rotY,F.fpvPitch=-.08,Xs()):wi(),!e){const r=["Balanced 3D View","Close Action Follow","Grand Hotel Overview","👀 First-Person Chef POV!"];Qe(A.x,(A.y||0)+2.1,A.z,`🎥 ${r[i]}`,"#fde68a")}}var Nd;(Nd=document.getElementById("btn-fpv"))==null||Nd.classList.toggle("active",F.cameraMode===3);function Uf(){F.started&&Ci.record("camera"),Nr(F.cameraMode===3?0:3)}function Nf(){F.started&&Ci.record("camera"),Nr((F.cameraMode+1)%4)}var Od;(Od=document.getElementById("btn-fpv"))==null||Od.addEventListener("click",Uf);document.getElementById("btn-camera").onclick=Nf;document.getElementById("btn-toggle-chat").onclick=()=>{const i=document.getElementById("chat-dock");i.classList.contains("minimized")?Lf():i.classList.add("minimized")};document.getElementById("btn-minimize-chat").onclick=()=>{document.getElementById("chat-dock").classList.add("minimized")};document.getElementById("chat-form").onsubmit=i=>{i.preventDefault();const e=document.getElementById("chat-input");If(e.value),e.value="",e.blur()};document.querySelectorAll(".quick-chat-chip").forEach(i=>{i.onclick=()=>{If(i.dataset.msg)}});document.getElementById("btn-mute").onclick=i=>{const e=xe.toggleMute();jo.setMuted(e),xe.muted&&ny(),i.currentTarget.textContent=e?"🔇":"🔊"};document.querySelectorAll(".modal-close").forEach(i=>{i.onclick=()=>{document.getElementById(i.dataset.close).style.display="none",Xs()}});document.querySelectorAll(".utab").forEach(i=>{i.onclick=()=>{document.querySelectorAll(".utab").forEach(e=>e.classList.remove("active")),document.querySelectorAll(".utab-content").forEach(e=>e.classList.remove("active")),i.classList.add("active"),document.getElementById(i.dataset.tab).classList.add("active")}});window.addEventListener("resize",()=>{Ct.setPixelRatio(wu(window.innerWidth,window.innerHeight,window.devicePixelRatio,kr())),mt.aspect=window.innerWidth/window.innerHeight,mt.updateProjectionMatrix(),Ct.setSize(window.innerWidth,window.innerHeight)});let mo=0;function qy(i){if(mo=Math.max(0,mo-i),!F.started||xe.muted||mo>0||(A.y||0)>1||A.z<11||A.z>19.6)return;const e=Be.vehicles.filter(s=>["auto","bus"].includes(s.kind)).map(s=>({v:s,d:Math.hypot(A.x-s.mesh.position.x,A.z-s.laneZ)})).filter(({v:s,d:r})=>r<22&&performance.now()-(s.lastHornAt||-1e4)>5500).sort((s,r)=>s.d-r.d)[0];if(!e)return;const{v:t,d:n}=e;xe.playTrafficHorn(t.kind,n,(t.mesh.position.x-A.x)/18)&&(t.lastHornAt=performance.now(),mo=1.4)}let Rd=performance.now(),qa=0,Ka=0,Ja=0;function Za(i,e,t){var r;const n=((r=En[F.hotelLevel-1])==null?void 0:r.floors)>=2;if(Rs.bounds(i,e,t,n))return;const s=i.y||0;if(n){const o=i.x>=8.05&&i.x<=10.35,a=i.z>=.65&&i.z<=6.1&&i.z<=7.8;if(o&&a&&t<=7.8){i.x=xt.clamp(i.x,-9.9,10.2);const c=xt.clamp((5.8-i.z)/(5.8-.8),0,1);i.y=c*ht;return}if(s>ht*.55){i.x=xt.clamp(i.x,-9.9,10.2),i.z=xt.clamp(i.z,.75,7.55),i.z<.9&&i.x<8.05&&(i.z=.9),i.x>8&&i.z>1.35&&(e<=8?i.x=8:i.z=1.35),i.y=ht;return}}i.y=0,Math.abs(i.z-8.2)<.45&&Math.abs(i.x)>2.35&&Math.abs(i.x)<11.35&&(i.z=t<=8.2?7.74:8.66),i.z<=8.2?Math.abs(e)<=10.5?(i.x=xt.clamp(i.x,-10.2,10.2),i.z=Math.max(-6.5,i.z),Math.abs(i.z- -.4)<.48&&(i.x<-3.4||i.x>5.4&&(!n||i.x<8.1))&&(i.z=t<-.4?-.88:.08)):(i.x=xt.clamp(i.x,-220,220),i.z=xt.clamp(i.z,-8,22),Math.abs(i.x)<11.45&&i.z<8.5&&(i.x=e<0?-11.45:11.45)):(i.x=xt.clamp(i.x,-220,220),i.z=xt.clamp(i.z,7.6,22))}wn();function Of(i){var o,a,c,l;requestAnimationFrame(Of);const e=Math.min(.05,(i-Rd)/1e3);if(Rd=i,Rs.traffic(Be.vehicles,e)||Jv(Be,e),F.started){const h=A.x,d=A.z;let u=Dt.active?Dt.dx:0,f=Dt.active?Dt.dy:0;(Bt.KeyW||!ce.enabled&&Bt.ArrowUp)&&(f-=1),(Bt.KeyS||!ce.enabled&&Bt.ArrowDown)&&(f+=1),(Bt.KeyA||!ce.enabled&&Bt.ArrowLeft)&&(u-=1),(Bt.KeyD||!ce.enabled&&Bt.ArrowRight)&&(u+=1),A.dashCooldown>0&&(A.dashCooldown-=e),A.dashTimer>0&&(A.dashTimer-=e),(Math.abs(A.knockVx)>.05||Math.abs(A.knockVz)>.05)&&(A.x+=A.knockVx*e,A.z+=A.knockVz*e,A.knockVx*=Math.pow(.04,e),A.knockVz*=Math.pow(.04,e));const m=5.4+(F.toolLevels.chefSpeed-1)*.65,_=A.dizzyTimer>0?.68:1,g=(A.dashTimer>0?m*1.95:m)*_;let p=0;if(Ze.active)Ze.update(e,-f,u,A,Be.vehicles);else if(Math.hypot(u,f)>.06){A.targetPos=null;const y=Math.min(1,Math.hypot(u,f)),w=u/(Math.hypot(u,f)||1),C=f/(Math.hypot(u,f)||1);if(F.cameraMode===3){const E=Math.sin(F.fpvYaw),v=Math.cos(F.fpvYaw),I=-Math.cos(F.fpvYaw),z=Math.sin(F.fpvYaw),B=E*-C+I*w,Y=v*-C+z*w;A.x+=B*g*y*e,A.z+=Y*g*y*e,A.rotY=F.fpvYaw}else A.x+=w*g*y*e,A.z+=C*g*y*e,A.rotY=Math.atan2(w,C);p=Math.abs(Math.sin(i*.015))*.07,Za(A,h,d)}else if(A.targetPos){const y=typeof A.targetPos.y=="number"?A.targetPos.y:A.y||0;if(jt(A,A.targetPos.x,y,A.targetPos.z,g,e)){const C=A.targetPos;C.nextStep?A.targetPos=C.nextStep:(A.targetPos=null,C.station?zl(C.station,A):C.table&&Tf(C.table,A))}}else Za(A,h,d);Kt.hidden=!F.started,Kt.querySelector("#grocery-open").hidden=!Fo(),Fo()||(Us.hidden=!0),$i.hidden=!Ze.active,$i.textContent=F.cameraMode===3?"🎥 Bike Follow":"👀 Bike POV",oi.textContent=Ze.active?`🛑 ${Math.round(Math.abs(Ze.speed)*3.6)} km/h · ഇറങ്ങുക`:"🏍️ Bike [B]",oi.hidden=!Ze.active&&(A.z<8||Math.hypot(A.x-Ze.mesh.position.x,A.z-Ze.mesh.position.z)>5),Ze.active?(A.mesh.visible=F.cameraMode!==3,Ws.visible=F.cameraMode===3,zn.visible=!1,vi.visible=!1,F.cameraMode===3&&(F.fpvYaw=Ze.heading,F.fpvPitch=-.2)):(zn.visible=!0,vi.visible=!0),A.mesh.position.set(A.x,(A.y||0)+p,A.z),A.mesh.rotation.y=A.rotY;const b=A.mesh.userData.panGroup,S=A.mesh.userData.dizzyGroup;if(A.swingTimer>0){A.swingTimer=Math.max(0,A.swingTimer-e);const y=1-A.swingTimer/.36;b&&(b.visible=!0,b.rotation.y=Math.sin(y*Math.PI)*-1.8,b.rotation.x=Math.sin(y*Math.PI)*.65),zn.rotation.z=Math.sin(y*Math.PI)*1.35,zn.position.z=-.55-Math.sin(y*Math.PI)*.25}else b&&(b.visible=!1),zn.rotation.z=0,zn.position.z=-.55;if(A.dizzyTimer>0?(A.dizzyTimer=Math.max(0,A.dizzyTimer-e),S&&(S.visible=!0,S.rotation.y+=e*6.5)):S&&(S.visible=!1),ce.enabled){const y=ce.x,w=ce.z;(Math.abs(ce.knockVx)>.05||Math.abs(ce.knockVz)>.05)&&(ce.x+=ce.knockVx*e,ce.z+=ce.knockVz*e,ce.knockVx*=Math.pow(.04,e),ce.knockVz*=Math.pow(.04,e));let C=0,E=0;Bt.ArrowUp&&(E-=1),Bt.ArrowDown&&(E+=1),Bt.ArrowLeft&&(C-=1),Bt.ArrowRight&&(C+=1);let v=0;if(Sn.active)Sn.update(e,-E,C,ce,Be.vehicles);else if(C!==0||E!==0){const B=Math.hypot(C,E);ce.x+=C/B*m*e,ce.z+=E/B*m*e,ce.rotY=Math.atan2(C,E),v=Math.abs(Math.sin(i*.015+1.2))*.07}Sn.active||Za(ce,y,w),ce.mesh.position.set(ce.x,(ce.y||0)+v,ce.z),ce.mesh.rotation.y=ce.rotY;const I=ce.mesh.userData.panGroup,z=ce.mesh.userData.dizzyGroup;ce.swingTimer>0?(ce.swingTimer=Math.max(0,ce.swingTimer-e),I&&(I.visible=!0,I.rotation.y=Math.sin((1-ce.swingTimer/.36)*Math.PI)*-1.8)):I&&(I.visible=!1),ce.dizzyTimer>0?(ce.dizzyTimer=Math.max(0,ce.dizzyTimer-e),z&&(z.visible=!0,z.rotation.y+=e*6.5)):z&&(z.visible=!1)}for(const y of Qt.values()){y.mesh.position.x+=(y.targetX-y.mesh.position.x)*.25,y.mesh.position.y+=((y.targetY||0)-y.mesh.position.y)*.25,y.mesh.position.z+=(y.targetZ-y.mesh.position.z)*.25,y.mesh.rotation.y=y.targetRotY;const w=(o=y.mesh.userData)==null?void 0:o.dizzyGroup;y.dizzyTimer>0?(y.dizzyTimer=Math.max(0,y.dizzyTimer-e),w&&(w.visible=!0,w.rotation.y+=e*6.5)):w&&(w.visible=!1)}be.role!=="offline"&&(Ka+=e,Ka>=.065&&(Ka=0,be.sendPacket({type:"chef_pose",bike:{x:+Ze.mesh.position.x.toFixed(2),z:+Ze.mesh.position.z.toFixed(2),heading:Ze.heading,steer:((a=Ze.mesh.userData.handlebar)==null?void 0:a.rotation.y)||0},riding:Ze.active,name:be.myName,color:be.myColor,x:+A.x.toFixed(2),y:+(A.y||0).toFixed(2),z:+A.z.toFixed(2),rotY:+A.rotY.toFixed(2),held:A.held})),be.role==="host"&&(Ja+=e,Ja>=.28&&(Ja=0,be.sendPacket({type:"world_sync",snapshot:Df()})))),bi.material.opacity>0&&(bi.material.opacity=Math.max(0,bi.material.opacity-e*1.5));const x=Af();Be.stations.forEach(y=>{y.highlightRing.material.opacity=(x==null?void 0:x.ref)===y?.85:0}),Be.tables.forEach(y=>{y.highlightRing.material.opacity=(x==null?void 0:x.ref)===y?.85:0});const P=document.getElementById("prompt-title");if(Ze.active)P.textContent="🏍️ W/S മുന്നോട്ട് / ബ്രേക്ക് · A/D തിരിക്കുക · നിർത്തിയ ശേഷം B ഇറങ്ങുക";else if((x==null?void 0:x.kind)==="station"){const y=x.ref;P.textContent=`${y.icon} ${y.title} — Left-Click or Press [E / Space]`}else if((x==null?void 0:x.kind)==="table"){const y=x.ref,w=y.floor===2?"⬆️ 2nd Floor ":"";P.textContent=y.customer?`🍽️ ${w}Table #${y.id+1}: Wants ${y.customer.recipe.emoji} ${y.customer.recipe.name} — Left-Click / [E]`:`🪑 ${w}Table #${y.id+1} (Ready for Guests)`}else(A.y||0)>1.8?P.textContent="⬆️ 2nd Floor VIP Balcony • Walk right to Stairs to return to Kitchen!":A.z>8.3?P.textContent="🌴 കോഴിക്കോട് സിറ്റി റോഡ് (Kozhikode Street) • സൂക്ഷിച്ചു റോഡ് മുറിച്ചുകടക്കുക! വാതിലിലൂടെ അകത്തേക്ക് കയറാം":P.textContent="WASD Move • Mouse Look • Left-Click Cook/Serve • Right-Click/[F] 🍳 തല്ല് • [Q] Smart Prep";if(!Ze.active&&A.z>11.4&&A.z<19.2&&(A.y||0)<.5&&A.dizzyTimer<=0)for(const y of Be.vehicles){const w=y.kind==="bus"?2.4:1.5;if(Math.abs(A.x-y.mesh.position.x)<w&&Math.abs(A.z-y.laneZ)<1.15){A.knockVx=y.dir*6.5,A.knockVz=A.z<15.3?-5.5:5.5,A.dizzyTimer=1.4,xe.playBonk(),Tt(A.x,1.2,A.z,16436245,12,2),Qe(A.x,2.1,A.z,y.kind==="bus"?"🚌 പയ്യെ പോ ഷെഫേ! KSRTC വരുന്നു!!":"🛺 പീം പീം!! ഓട്ടോ വരുന്നേ മാറി നിൽക്ക്!","#fde047");break}}for(const y of Be.stations)y.processTimer>0?(y.processTimer-=e,y.activeGlow&&y.activeGlow.material&&"opacity"in y.activeGlow.material&&(y.activeGlow.material.opacity=.45+Math.sin(i*.02)*.25),Math.random()<.16&&Tt(y.x,1.18,y.z,y.type==="chop"?14870768:16760331,1,.9),y.processTimer<=0&&(y.processTimer=0,y.heldItem=y.processOutput,y.processOutput=null,y.preparedBy===be.myId&&Pt.event("processed"),sn(y),xe.playDing(),Tt(y.x,1.3,y.z,4906624,10,1.5),Qe(y.x,1.65,y.z,"✨ Ready!","#4ade80"))):y.activeGlow&&y.activeGlow.material&&y.type==="grill"&&(y.activeGlow.material.opacity=.05);if(be.role!=="guest"){Wa-=e;const y=En[F.hotelLevel-1].tables;bt.open&&Wa<=0&&Rt.length<y&&(Oy(),Wa=Math.max(2.4,6.8-F.hotelLevel*.45));for(let w=Rt.length-1;w>=0;w--){const C=Rt[w],E=C.table.y||0;if(typeof C.y!="number"&&(C.y=0),C.phase==="entering_door")jt(C,0,0,7.2,3.4,e)&&(C.phase=C.table.floor===2?"walking_to_stairs":"walking_in");else if(C.phase==="walking_to_stairs")jt(C,9.35,0,5.8,3.4,e)&&(C.phase="climbing_stairs");else if(C.phase==="climbing_stairs")jt(C,9.35,ht,1.15,3.3,e)&&(C.phase="walking_in");else if(C.phase==="walking_in"){const v=C.table.x,I=C.table.z+1.1;jt(C,v,E,I,3.3,e)&&(C.y=E,C.mesh.position.set(v,E+.08,I),C.mesh.rotation.y=Math.PI,C.phase="waiting",Ei())}else C.phase==="waiting"?(C.patience-=e,C.mesh.position.y=E+.08+Math.sin(i*.004+w)*.03,C.patience<=0&&(C.phase=C.table.floor===2?"walking_to_top_stairs":"leaving",C.table.customer=null,F.combo=1,xe.playFail(),Qe(C.table.x,E+1.8,C.table.z,"💢 Guest Left!","#ef4444"),wn(),Ei())):C.phase==="eating"?(C.eatTimer-=e,C.mesh.rotation.x=Math.sin(i*.018)*.08,C.eatTimer<=0&&(C.mesh.rotation.x=0,C.table.servedMesh&&(C.table.dishAnchor.remove(C.table.servedMesh),C.table.servedMesh=null),C.table.customer=null,C.phase=C.table.floor===2?"walking_to_top_stairs":"leaving")):C.phase==="walking_to_top_stairs"?jt(C,9.35,ht,1.15,3.6,e)&&(C.phase="descending_stairs"):C.phase==="descending_stairs"?jt(C,9.35,0,5.8,3.6,e)&&(C.phase="leaving"):C.phase==="leaving"?jt(C,0,0,7.6,3.8,e)&&(C.phase="leaving_street"):C.phase==="leaving_street"&&jt(C,C.id.charCodeAt(0)%2===0?-16:16,0,10.2,3.8,e)&&(et.remove(C.mesh),Rt.splice(w,1))}F.comboTimer>0&&(F.comboTimer-=e,F.comboTimer<=0&&(F.combo=1,wn())),on.update(e,!0),zy(e)}for(const y of Rt){const w=(c=y.mesh.userData)==null?void 0:c.dizzyGroup;y.dizzyTimer>0?(y.dizzyTimer=Math.max(0,y.dizzyTimer-e),w&&(w.visible=!0,w.rotation.y+=e*7)):w&&(w.visible=!1),y.bonkBounce>0?(y.bonkBounce=Math.max(0,y.bonkBounce-e*1.4),y.mesh.scale.set(1+Math.sin(y.bonkBounce*18)*.2,1-Math.sin(y.bonkBounce*18)*.22,1)):y.mesh.scale.set(1,1,1)}for(const y of Gn){const w=(l=y.mesh.userData)==null?void 0:l.dizzyGroup;y.dizzyTimer>0?(y.dizzyTimer=Math.max(0,y.dizzyTimer-e),w&&(w.visible=!0,w.rotation.y+=e*7)):w&&(w.visible=!1)}qa+=e,qa>.35&&(qa=0,Ei())}A.riding=Ze.active,Ci.update(A,F.started,kr()),Pt.update(e,A,F,Rt,be.role,Xo),qy(e),xe.updateBikeEngine(F.started&&Ze.active,Ze.speed),Math.floor(i/1e3)!==wd&&(wd=Math.floor(i/1e3),Zi(),Mf.decorate());const t=Rs.particles(ur,e);for(let h=ur.length-1;h>=0;h--){const d=ur[h];t||(d.life-=e,d.mesh.position.x+=d.vx*e,d.mesh.position.y+=d.vy*e,d.mesh.position.z+=d.vz*e),d.mesh.material.opacity=Math.max(0,d.life),d.life<=0&&(et.remove(d.mesh),ur.splice(h,1))}const n=window.innerHeight>window.innerWidth,s=n?4.2:0,r=A.y||0;if(F.cameraMode===3){const h=Math.hypot(Dt.dx,Dt.dy)>.1||Bt.KeyW||Bt.KeyS||Bt.KeyA||Bt.KeyD?Math.sin(i*.016)*.045:0,d=Ze.active?1.62:r+1.48+h;mt.position.set(A.x,d,A.z);const u=6,f=A.x+Math.sin(F.fpvYaw)*Math.cos(F.fpvPitch)*u,m=d+Math.sin(F.fpvPitch)*u,_=A.z+Math.cos(F.fpvYaw)*Math.cos(F.fpvPitch)*u;mt.lookAt(f,m,_),mt.fov!==68&&(mt.fov=68,mt.updateProjectionMatrix())}else{const h=n?54:44;mt.fov!==h&&(mt.fov=h,mt.updateProjectionMatrix());let d=A.x*(n?.62:.38),u=14.8+r*.75+s,f=13.8+s*.85+A.z*(n?.52:.32),m=A.x*(n?.55:.25),_=.4+r*.85,g=A.z*(n?.5:.25)+.3;A.z>8.2&&(d=A.x,f=A.z+9,m=A.x,g=A.z),F.cameraMode===1?(d=A.x,u=9+r+s*.45,f=A.z+8.6+s*.45,m=A.x,_=r+.6,g=A.z-.5):F.cameraMode===2&&(d=0,u=22.5+s*1.2,f=21.5+s*1.1,m=0,_=1.2,g=2),mt.position.x+=(d-mt.position.x)*.1,mt.position.y+=(u-mt.position.y)*.1,mt.position.z+=(f-mt.position.z)*.1,mt.lookAt(m,_,g)}Uy.update(mt,A,F.started),Ly.update(e,Pt.data.minute,mt,A,[A,...ce.enabled?[ce]:[],...Rt,...Gn,...on.actors,...Qt.values()],[Ze,...ce.enabled?[Sn]:[]]),uo(A.mesh,e),ce.enabled&&uo(ce.mesh,e);for(const h of on.actors)uo(h.mesh,e);Ur.visible=F.started&&on.ready.length>0;for(const h of Qt.values())uo(h.mesh,e);Ct.render(et,mt),Gy()}const ai=document.createElement("button");ai.id="mobile-more";ai.textContent="☰";ai.type="button";ai.setAttribute("aria-label","More game controls");ai.setAttribute("aria-expanded","false");document.getElementById("top-hud").appendChild(ai);const Qo=document.createElement("button");Qo.className="hud-btn";Qo.textContent="🌤️ Shift";Qo.onclick=()=>document.getElementById("shift-toggle").click();document.querySelector(".hud-right").appendChild(Qo);ai.onclick=()=>{const i=document.body.classList.toggle("mobile-more-open");ai.setAttribute("aria-expanded",String(i))};document.querySelector(".hud-right").addEventListener("click",()=>{document.body.classList.remove("mobile-more-open"),ai.setAttribute("aria-expanded","false")});document.addEventListener("visibilitychange",()=>{document.hidden&&xe.updateBikeEngine(!1)});window.addEventListener("pagehide",()=>xe.updateBikeEngine(!1));requestAnimationFrame(Of);new URLSearchParams(location.search).has("profile")&&(window.__hotelDebug={renderer:Ct,scene:et,world:Be,state:F,player:A,camera:mt,accelerator:Rs,batchStats:ky,realismStats:Dy,backgroundMusic:jo,humanStaff:on,renderUpgradesModal:ks,buildWorldSnapshot:Df});
