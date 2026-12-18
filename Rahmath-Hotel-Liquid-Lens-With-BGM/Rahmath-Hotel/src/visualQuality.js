import * as THREE from 'three';
import { batchStaticMeshes } from './staticBatching.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function renderPixelRatio(width,height,dpr,touch){
  return Math.max(.75,Math.min(touch?2:2.5,Math.max(touch?1:1.35,dpr||1),Math.sqrt(3200000/Math.max(1,width*height))));
}
export function enhanceSurfaces(renderer,scene,world){
  const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();
  const environment=pmrem.fromScene(room,.035);scene.environment=environment.texture;
  room.dispose();pmrem.dispose();
  function texture(road){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
    const ctx=canvas.getContext('2d');ctx.fillStyle=road?'#657071':'#e6dfcf';ctx.fillRect(0,0,512,512);
    let seed=91;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<18000;i++){const n=Math.floor((road?65:160)+rand()*(road?85:75));ctx.fillStyle=`rgba(${n},${n},${n},${road?.4:.13})`;ctx.fillRect(rand()*512,rand()*512,1+rand()*2,1+rand()*2);}
    if(!road){ctx.strokeStyle='#8b867966';ctx.lineWidth=3;ctx.strokeRect(0,0,512,512);ctx.strokeStyle='#ffffff44';ctx.lineWidth=2;ctx.strokeRect(4,4,504,504);}
    const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return map;
  }
  const stone=texture(false),asphalt=texture(true);
  const floorMaterials=new Map();
  const decorate=()=>{
    let changed=false;
    world.floorGroup.traverse(m=>{if(!m.isMesh||m.userData.surfaceDetailed)return;const source=m.material;if(!floorMaterials.has(source.uuid)){const detail=source.clone();detail.map=stone;detail.bumpMap=stone;detail.bumpScale=.012;detail.roughness=.62;floorMaterials.set(source.uuid,detail);}m.material=floorMaterials.get(source.uuid);m.userData.surfaceDetailed=true;changed=true;});
    if(changed) batchStaticMeshes(world.floorGroup,{cellSize:48});
  };
  world.cityGroup.traverse(m=>{
    if(!m.isMesh||!m.material?.color||m.userData.surfaceDetailed)return;
    const c=m.material.color.getHex();if(![0x242b30,0x1f2937].includes(c))return;
    const p=m.geometry.parameters;if(!(p.width>20))return;
    const map=asphalt.clone();map.repeat.set(p.width/4,(p.depth||p.height||8)/4);map.needsUpdate=true;
    m.material=m.material.clone();m.material.map=map;m.material.roughness=.95;m.material.needsUpdate=true;m.userData.surfaceDetailed=true;
  });
  decorate();return {decorate};
}
