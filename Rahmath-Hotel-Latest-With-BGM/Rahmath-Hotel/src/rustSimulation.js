// Optional accelerated kernels; all gameplay has a tested JS fallback.
export async function loadRustSimulation() {
  let api, data;
  try {
    const res=await fetch(`${import.meta.env.BASE_URL}wasm/hotel_simulation.wasm`);
    if(!res.ok) throw new Error(`WASM ${res.status}`);
    ({instance:{exports:api}}=await WebAssembly.instantiate(await res.arrayBuffer(),{}));
    data=new Float64Array(api.memory.buffer,api.buffer_ptr(),16384);
  } catch(error) { console.warn('Rust simulation unavailable; using JavaScript.',error.message); }
  return {
    status:api?'Rust/WASM active':'JavaScript fallback',
    bounds(actor,px,pz,upper){if(!api)return false;api.resolve_bounds(actor.x,actor.y||0,actor.z,px,pz,+upper);actor.x=data[0];actor.y=data[1];actor.z=data[2];return true;},
    steer(actor,tx,ty,tz,speed,dt){if(!api)return null;const done=api.steer(actor.x,actor.y||0,actor.z,tx,ty,tz,speed,dt);actor.x=data[0];actor.y=data[1];actor.z=data[2];if(!done&&data[4])actor.rotY=data[3];return !!done;},
    traffic(vehicles,dt){if(!api||vehicles.length>5461)return false;for(let i=0;i<vehicles.length;i++){const v=vehicles[i],k=i*3;data[k]=v.x;data[k+1]=v.dir;data[k+2]=v.speed;}api.traffic(vehicles.length,dt);for(let i=0;i<vehicles.length;i++){vehicles[i].x=data[i*3];vehicles[i].mesh.position.x=data[i*3];}return true;},
    particles(items,dt){if(!api||items.length>2340)return false;for(let i=0;i<items.length;i++){const p=items[i],k=i*7;data[k]=p.life;data[k+1]=p.mesh.position.x;data[k+2]=p.mesh.position.y;data[k+3]=p.mesh.position.z;data[k+4]=p.vx;data[k+5]=p.vy;data[k+6]=p.vz;}api.particles(items.length,dt);for(let i=0;i<items.length;i++){const p=items[i],k=i*7;p.life=data[k];p.mesh.position.set(data[k+1],data[k+2],data[k+3]);}return true;}
  };
}
