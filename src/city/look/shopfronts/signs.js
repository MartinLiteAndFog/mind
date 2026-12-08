import * as THREE from 'three';
// Schriftzüge und Schildbänder der vorhandenen Modelle: eigene Materialkopien (Original bleibt gemerkt),
// Leuchtbuchstaben bzw. Leuchtkasten nachts. Texte und Farben bleiben exakt die des Modells.
export function prepareSigns(shops){
 const swaps=[],letters=[],boxes=[];
 const seen=new Set();
 for(const shop of shops){
  const chain=shop.type==='food'||shop.type==='bakery';
  for(const l of shop.signs){
   const o=l.o;if(seen.has(o))continue;seen.add(o);
   const m=o.material.clone();m.name=o.material.name+' · lit letters';
   const c=m.color.clone();const lum=c.r*.2126+c.g*.7152+c.b*.0722;
   // Weiße Buchstaben leuchten warmweiß, farbige in ihrer Farbe; dunkle (Schattenschrift) werden hinterleuchtet.
   m.emissive=lum<.08?new THREE.Color(0xffe2b8):c.clone().lerp(new THREE.Color(0xfff1dc),lum>.7?.35:0);
   m.emissiveIntensity=0;m.roughness=Math.min(m.roughness,.38);m.metalness=Math.max(m.metalness,.15);
   swaps.push([o,o.material]);o.material=m;letters.push({m,k:(lum<.08?.6:chain?2.4:1.7)});
  }
  for(const f of shop.fascias){
   const o=f.o;if(seen.has(o))continue;seen.add(o);
   const m=o.material.clone();m.name=o.material.name+' · sign band';
   m.roughness=.42;m.metalness=.25;m.emissive=m.color.clone();m.emissiveIntensity=0;
   swaps.push([o,o.material]);o.material=m;boxes.push({m,k:chain?.55:.25});
  }
 }
 return {
  count:{letters:letters.length,bands:boxes.length},
  update(night){for(const {m,k} of letters)m.emissiveIntensity=k*night;for(const {m,k} of boxes)m.emissiveIntensity=k*night},
  restore(){for(const [o,m] of swaps){o.material.dispose();o.material=m}}
 };
}
