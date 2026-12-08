import {Box3,Frustum,Matrix4} from 'three';
// Extra conservative culling for static, unshadowed Manhattan tiles.
// Bounds are cached for each immutable geometry. Existing sphere culling and
// foreground exclusion remain authoritative. No geometry or material changes.
export function createTileCuller(){
 const frustum=new Frustum(),clip=new Matrix4(),worldBox=new Box3();
 const bounds=new WeakMap();
 function visible(mesh){
  let box=bounds.get(mesh.geometry);
  if(!box){mesh.geometry.computeBoundingBox();box=mesh.geometry.boundingBox;bounds.set(mesh.geometry,box)}
  return frustum.intersectsBox(worldBox.copy(box).applyMatrix4(mesh.matrixWorld));
 }
 return {prepare(camera){camera.updateMatrixWorld(true);clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(clip)},visible};
}
