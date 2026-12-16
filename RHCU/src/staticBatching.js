import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Lossless static batching: no decimation, texture/resolution changes or shadow removal.
// Spatial buckets retain useful culling. Dynamic/transparent/hidden objects stay untouched.
export function batchStaticMeshes(root,{exclude=new Set(),cellSize=24}={}) {
  root.updateWorldMatrix(true,true);
  const buckets=new Map(),inverse=root.matrixWorld.clone().invert(),point=new THREE.Vector3();
  const walk=o=>{
    if(exclude.has(o)||!o.visible||o.isInstancedMesh||o.isSkinnedMesh)return;
    if(o.isMesh&&!Array.isArray(o.material)&&!o.material.transparent&&o.children.length===0&&o.geometry?.attributes.normal&&o.geometry?.attributes.uv){
      o.getWorldPosition(point);const signature=Object.entries(o.geometry.attributes).map(([k,v])=>`${k}:${v.itemSize}:${v.normalized}`).sort().join('|');
      const key=`${o.material.uuid}:${o.castShadow}:${o.receiveShadow}:${Math.floor(point.x/cellSize)}:${Math.floor(point.z/cellSize)}:${signature}`;
      if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(o);
    }
    for(const child of o.children)walk(child);
  };walk(root);
  let before=0,after=0;
  for(const list of buckets.values()){
    if(list.length<2)continue;
    const geometries=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.clearGroups();g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse,o.matrixWorld));return g;});
    const merged=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());if(!merged)continue;
    merged.computeBoundingBox();merged.computeBoundingSphere();const mesh=new THREE.Mesh(merged,list[0].material);
    mesh.name='static-batch';mesh.userData.surfaceDetailed=list.every(o=>o.userData.surfaceDetailed);mesh.castShadow=list[0].castShadow;mesh.receiveShadow=list[0].receiveShadow;mesh.matrixAutoUpdate=false;
    for(const o of list)o.removeFromParent();root.add(mesh);before+=list.length;after++;
  }
  return {before,after,saved:before-after};
}
