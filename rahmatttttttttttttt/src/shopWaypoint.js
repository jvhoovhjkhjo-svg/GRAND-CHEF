import * as THREE from 'three';
import { SHOP } from './supplies.js';

// Permanent, screen-clamped shop indicator, independent of tutorial completion.
export class ShopWaypoint {
  constructor() {
    this.element=document.createElement('div');this.element.id='shop-waypoint';
    this.element.setAttribute('aria-label','PALACHARAK KADA direction and distance');
    this.arrow=document.createElement('span');this.arrow.className='shop-direction';
    this.label=document.createElement('span');this.element.append(this.arrow,this.label);
    document.body.appendChild(this.element);
    this.position=new THREE.Vector3(SHOP.x,3.7,22.3);
    this.projected=new THREE.Vector3();this.local=new THREE.Vector3();
  }
  update(camera,player,started) {
    this.element.hidden=!started;if(!started)return;
    camera.updateMatrixWorld();
    this.projected.copy(this.position).project(camera);
    this.local.copy(this.position).applyMatrix4(camera.matrixWorldInverse);
    const behind=this.local.z>0;
    let x=this.projected.x, y=-this.projected.y;
    if(behind){x=-x;y=-y;}
    if(!Number.isFinite(x)||!Number.isFinite(y)){x=0;y=-1;}
    const w=window.innerWidth,h=window.innerHeight;
    const halfWidth=Math.min(90,w*.23),top=115,bottom=Math.max(top,h-150);
    let px=w/2+x*w/2,py=h/2+y*h/2;
    const outside=behind||px<halfWidth||px>w-halfWidth||py<top||py>bottom;
    if(outside){
      if(Math.abs(x)+Math.abs(y)<.001)y=-1;
      const dx=x*w/2,dy=y*h/2;
      const scale=Math.min((w/2-halfWidth)/Math.max(Math.abs(dx),.001),(h/2-35)/Math.max(Math.abs(dy),.001));
      px=w/2+dx*scale;py=h/2+dy*scale;
    }
    px=THREE.MathUtils.clamp(px,halfWidth,w-halfWidth);py=THREE.MathUtils.clamp(py,top,bottom);
    const distance=Math.round(Math.hypot(player.x-SHOP.x,player.z-SHOP.z));
    this.label.textContent=`PALACHARAK KADA · ${distance}m`;
    this.arrow.textContent=distance<4?'🏪':outside?'➤':'◆';
    this.arrow.style.transform=outside&&distance>=4?`rotate(${Math.atan2(y,x)}rad)`:'none';
    this.element.style.left=`${px}px`;this.element.style.top=`${py}px`;
    this.element.classList.toggle('nearby',distance<4);
  }
}
