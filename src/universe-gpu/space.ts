import { AdditiveBlending, CustomBlending, OneFactor, AddEquation, BackSide, PerspectiveCamera, Texture, Vector2, AmbientLight, DirectionalLight, MeshStandardMaterial, Color, DoubleSide, InstancedMesh, Mesh, MeshBasicMaterial, MeshBasicNodeMaterial, Object3D, PlaneGeometry, Scene, SphereGeometry, TextureLoader } from 'three/webgpu';
import { texture, uv, vec2, vec3, smoothstep, positionGeometry, uniform, float, atan, asin, dot, fract, sin, floor, pow, mix } from 'three/tsl';
// @ts-expect-error generated TSL module has no declaration yet
import { worldBackground, uTime as skyTime } from './space-background.js';
import { galaxyMotion } from '../universe/weltall/galaxy.ts';
import { BACKDROPS } from '../universe/weltall/backdrops.ts';
import { planetLook } from '../universe/weltall/planets/assign.ts';
import type { Body, Universe } from '../universe/model.ts';

export function spaceScene(scene: Scene, u: Universe) {
  const motion = galaxyMotion(u, BACKDROPS), disc = motion.disc!;
  scene.background = new Color(0x03050e);
  const loader = new TextureLoader(), backgrounds = new Map<string,Texture>();
  const skyMaterial = new MeshBasicNodeMaterial({side:BackSide,depthWrite:false});
  const direction = positionGeometry.normalize();
  const base = worldBackground(direction, vec2(0), float(0));
  const image = texture(loader.load(disc.image)), amount = uniform(0), span = uniform(new Vector2(1,1));
  const skyUv = vec2(atan(direction.z,direction.x).div(2*Math.PI),asin(direction.y).div(Math.PI).mul(1.03)).div(span).add(.5);
  const edges = skyUv.sub(.5).abs();
  const margin = float(.5).sub(edges.x.max(edges.y));
  skyMaterial.colorNode = mix(base,image.sample(skyUv).rgb.add(base.mul(.18)),smoothstep(0,.035,margin).mul(amount));
  const background = new Mesh(new SphereGeometry(1,40,28),skyMaterial);
  background.frustumCulled=false; background.renderOrder=-10; scene.add(background);
  const credit = document.querySelector<HTMLElement>('#credit')!;
  const galaxyCredit = 'Milchstraße · NASA/JPL-Caltech';
  credit.textContent = galaxyCredit;
  function focus(body?: Body) {
    const backdrop = body && [...body.path].reverse().map(p=>BACKDROPS.find(r=>r.node===p.id)).find(Boolean);
    amount.value = backdrop ? .88 : 0;
    credit.textContent = backdrop?.credit ?? galaxyCredit;
    if (backdrop) {
      const url = backdrop.images[0].url;
      if (!backgrounds.has(url)) backgrounds.set(url,loader.load(url));
      image.value = backgrounds.get(url)!; span.value.set(...(backdrop.span ?? [1,1] as const));
    }
  }
  const plane = new PlaneGeometry(2*disc.half,2*disc.half);
  plane.rotateX(-Math.PI/2);
  plane.translate((1-2*disc.centre[0])*disc.half,0,(1-2*disc.centre[1])*disc.half);
  const surface = new MeshBasicNodeMaterial({side:DoubleSide,transparent:true,opacity:1,depthTest:false,depthWrite:false,blending:CustomBlending,blendEquation:AddEquation,blendSrc:OneFactor,blendDst:OneFactor});
  const edge = uv().sub(vec2(disc.centre[0],1-disc.centre[1])).length().mul(2);
  surface.colorNode = texture(loader.load(disc.image)).rgb.sub(.035).max(0).mul(1.04).mul(smoothstep(.84,.99,edge).oneMinus());
  const galaxy = new Mesh(plane,surface);
  scene.add(galaxy);
  const marker = new Object3D(), count = disc.stars.length/4;
  const sparks = new InstancedMesh(new SphereGeometry(1,5,3),new MeshBasicMaterial({color:0xbfc6df}),count);
  for (let i=0;i<count;i++) {
    marker.position.fromArray(disc.stars,i*4);
    marker.scale.setScalar(disc.half*.0008*(.4+disc.stars[i*4+3]));
    marker.updateMatrix(); sparks.setMatrixAt(i,marker.matrix);
  }
  scene.add(sparks);
  const sun = new DirectionalLight(0xffeed9,2.4); sun.position.set(-2,3,2);
  scene.add(sun,new AmbientLight(0xa6c2ff,.8));
  const stars = new InstancedMesh(new SphereGeometry(1,24,16),new MeshStandardMaterial({roughness:.82}),u.bodies.length);
  const palette = {sun:0xffe6aa,star:0xc2dcff,station:0x9fe5e0,moon:0xbbc5e1,planet:0x92b9ff,person:0xe9cec1,dust:0x9295ad};
  const regionIds = BACKDROPS.map(r=>r.node);
  for (const b of u.bodies) {
    const look = planetLook(b,regionIds);
    const color = look ? new Color(...look.colors[0]) : new Color(palette[b.kind]);
    stars.setColorAt(b.i,b.node.blocker ? color.setHex(0xff543e) : color);
  }
  stars.frustumCulled = false; scene.add(stars);
  const p = new Float32Array(u.bodies.length*3), v = new Float32Array(p.length), obj = new Object3D();
  return {motion, focus, step(dt:number,t:number,camera:PerspectiveCamera) {
    skyTime.value=t; background.position.copy(camera.position); background.scale.setScalar(camera.far*.75);
    motion.step(dt,t,p,v); sparks.rotation.y = galaxy.rotation.y = -disc.spin*t;
    for (const b of u.bodies) { obj.position.fromArray(p,b.i*3); obj.scale.setScalar(motion.size[b.i]); obj.updateMatrix(); stars.setMatrixAt(b.i,obj.matrix); }
    stars.instanceMatrix.needsUpdate = true; return p;
  }};
}
