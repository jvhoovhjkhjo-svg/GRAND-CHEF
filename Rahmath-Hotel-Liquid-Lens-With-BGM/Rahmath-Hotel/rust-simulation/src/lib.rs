// Browser-independent simulation. f64 matches JavaScript Number; no imported runtime.
static mut BUFFER: [f64; 16384] = [0.0; 16384];
#[no_mangle] pub extern "C" fn buffer_ptr() -> *mut f64 { &raw mut BUFFER as *mut f64 }
#[no_mangle] pub extern "C" fn resolve_bounds(mut x:f64, mut y:f64, mut z:f64, px:f64, pz:f64, upstairs:i32) {
 if upstairs!=0 {
  if (8.05..=10.35).contains(&x) && (0.65..=6.1).contains(&z) && pz<=7.8 {x=x.clamp(-9.9,10.2);y=((5.8-z)/5.0).clamp(0.0,1.0)*3.6;store(x,y,z);return}
  if y>3.6*0.55 {x=x.clamp(-9.9,10.2);z=z.clamp(0.75,7.55);if z<0.9 && x<8.05 {z=0.9} if x>8.0 && z>1.35 {if px<=8.0 {x=8.0}else{z=1.35}}store(x,3.6,z);return}
 }
 y=0.0;
 if (z-8.2).abs()<0.45 && x.abs()>2.35 && x.abs()<11.35 {z=if pz<=8.2 {7.74}else{8.66}}
 if z<=8.2 {
  if px.abs()<=10.5 {x=x.clamp(-10.2,10.2);z=z.max(-6.5);if (z+0.4).abs()<0.48 && (x < -3.4 || (x>5.4 && (upstairs==0 || x<8.1))) {z=if pz < -0.4 {-0.88}else{0.08}}}
  else {x=x.clamp(-220.0,220.0);z=z.clamp(-8.0,22.0);if x.abs()<11.45 && z<8.5{x=if px<0.0 {-11.45}else{11.45}}}
 }else{x=x.clamp(-220.0,220.0);z=z.clamp(7.6,22.0)}
 store(x,y,z);
}
fn store(x:f64,y:f64,z:f64){unsafe{BUFFER[0]=x;BUFFER[1]=y;BUFFER[2]=z;}}
#[no_mangle] pub extern "C" fn steer(x:f64,y:f64,z:f64,tx:f64,ty:f64,tz:f64,speed:f64,dt:f64)->i32 {
 let dx=tx-x;let dy=ty-y;let dz=tz-z;let dist=(dx*dx+dy*dy+dz*dz).sqrt();
 if dist<0.25 {store(tx,ty,tz);return 1}
 let step=(speed*dt).min(dist)/dist;store(x+dx*step,y+dy*step,z+dz*step);
 unsafe{BUFFER[3]=dx.atan2(dz); BUFFER[4]=if (dx*dx+dz*dz).sqrt()>0.02 {1.0}else{0.0};}0
}
// Packed x, direction, speed. A single WASM call updates the full traffic fleet.
#[no_mangle] pub extern "C" fn traffic(n:u32,dt:f64){unsafe{for i in 0..(n as usize).min(16384/3){let k=i*3;let dir=BUFFER[k+1];BUFFER[k]+=dir*BUFFER[k+2]*dt;if dir>0.0 && BUFFER[k]>58.0 {BUFFER[k]=-58.0}if dir<0.0 && BUFFER[k]< -58.0 {BUFFER[k]=58.0}}}}
// Packed life,x,y,z,vx,vy,vz; rendering stays in Three.js.
#[no_mangle] pub extern "C" fn particles(n:u32,dt:f64){unsafe{for i in 0..(n as usize).min(16384/7){let k=i*7;BUFFER[k]-=dt;for j in 1..=3{BUFFER[k+j]+=BUFFER[k+j+3]*dt;}}}}
#[cfg(test)] mod tests {use super::*;#[test]fn entrance_and_stairs(){resolve_bounds(5.0,0.0,8.2,5.0,8.0,0);unsafe{assert_eq!(BUFFER[2],7.74)}resolve_bounds(9.0,0.0,3.3,9.0,3.4,1);unsafe{assert!((BUFFER[1]-1.8).abs()<1e-9)}}}
