// Läden- und Fassaden-Erkennung brauchen von three nur Vector3 und Matrix3; die Klassen kommen aus der laufenden Stadt
// (kein zweites three im Bundle).
export const Vector3=window.__mindCity.scene.position.constructor;
export const Matrix3=window.__mindCity.scene.normalMatrix.constructor;
// Für die Etagenansicht: Klassen aus der laufenden Stadt entnehmen (kein zweites three im Bundle)
let _Mesh,_Geo,_Attr,_Mat,_Basic,_Group;
{const sc=window.__mindCity.scene;sc.traverse(o=>{if(!o.isMesh||!o.geometry)return;
 if(!_Mesh){_Mesh=o.constructor;_Geo=o.geometry.constructor;_Attr=o.geometry.attributes.position?.constructor;_Group=o.parent?.constructor}
 const m=Array.isArray(o.material)?o.material[0]:o.material;if(m?.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial&&!_Mat)_Mat=m.constructor;if(m?.isMeshBasicMaterial&&!_Basic)_Basic=m.constructor})}
export {_Mesh as Mesh,_Geo as BufferGeometry,_Attr as Float32BufferAttribute,_Mat as MeshStandardMaterial,_Basic as MeshBasicMaterial,_Group as Group};
