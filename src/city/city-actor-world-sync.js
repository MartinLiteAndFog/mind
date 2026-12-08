// Update only the source transforms consumed by the instancing pass.
// Normal renderer scene.updateMatrixWorld remains authoritative for rendering.
export function createActorWorldSync(batches){
 const roots=[...new Set(batches.flatMap(b=>b.entries.map(e=>e.root)))];
 return function sync(){for(const root of roots)if(root.visible)root.updateWorldMatrix(true,true);};
}
