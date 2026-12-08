import '../lang.ts';
import { getLang, tr } from '../../core/i18n.ts';
import { BLACK_HOLE_GLSL } from './black-hole.ts';
// The world "Weltall": the Milky Way as a turning disc with the Mind bodies in its arms (galaxy.ts), the Carina
// Nebula around the strategies, and how sky, bodies and region clouds look.
import type { World } from '../worlds.ts';
import { galaxyMotion } from './galaxy.ts';
import { BACKDROPS, FAR_SKY } from './backdrops.ts';
import { PLANETS } from './planets/index.ts';
import { PLANET_COMMON } from './planets/common.ts';
import { SHOW, planetLook, planetShows } from './planets/assign.ts';

// Bots are planets with a type each (planets/): the show case compiles only the type it shows
const compiled = SHOW ? [SHOW.type] : PLANETS;
const PLANET_GLSL = PLANET_COMMON + compiled.map((t) => t.glsl).join('\n') + `
    vec4 planetSurface(vec2 p, float d, vec3 n, float cover) {
      ${compiled.map((t) => `if (abs(vLook.x - ${PLANETS.indexOf(t)}.0) < 0.5) return planet_${t.id}(p, d, n, cover);`).join('\n      ')}
      return vec4(-1.0);
    }`;

const SECTORS_BRIGHT = ['#ffb45e', '#ffd75e', '#ff8fa3', '#8fb8ff', '#9be37a', '#5ee6c8', '#ffe9a8', '#c9a2ff', '#7fd4ff', '#ff9d6e', '#c3c9d6'];

export const weltall: World = {
  id: 'weltall', name: tr('Weltall', 'Space'), aliases: getLang() === 'en' ? ['Weltall', 'Weltraum', 'All', 'Space', 'Universe', 'Cosmos', 'Stars'] : ['Weltraum', 'All', 'Space', 'Kosmos', 'Sterne'],
  kinds: { sun: tr('Schwarzes Loch', 'Black hole'), star: tr('Stern', 'Star'), planet: 'Planet', moon: tr('Mond', 'Moon'), dust: tr('Staub', 'Dust'), person: tr('Lichtpunkt', 'Point of light'), station: 'Station' },
  palette: {
    bg: ['#03040b', '#4a2390', '#11688f'], sun: '#ffd27a',
    regions: ['#ff9a4d', '#6ec3ff', '#c58bff', '#7dffb0', '#ff6fa8', '#ffe36e', '#5ee6e0', '#b0b8ff'], life: ['#ffb3d1', '#b6ffa1', '#ffe0a3'],
    sectors: SECTORS_BRIGHT, dust: '#8d8f99', station: '#cfd8e6', blocker: '#ff3b30', active: '#3dff7a', select: '#ffffff',
  },
  // branches with a backdrop (backdrops.ts) are constellations on real stars of their picture
  motion: (u) => galaxyMotion(u, BACKDROPS),
  credit: tr('Milchstraße: NASA/JPL-Caltech (künstlerische Darstellung)', 'Milky Way: NASA/JPL-Caltech (artist\'s concept)'),
  look: (b) => planetLook(b, weltall.backdrops?.map((x) => x.node)), shows: () => planetShows(weltall.backdrops?.map((b) => b.node)),
  backdrops: BACKDROPS, far: FAR_SKY,
  background: /* glsl */ `
    float starLayer(vec3 rd, float scale, float density) {
      float b = hash31(floor(ROT3 * rd * scale + scale * 0.37) + 3.0);
      return specks(rd, scale, density) * (0.3 + b * b * 1.5) * (0.75 + 0.25 * sin(uTime * (1.0 + b * 3.0) + b * 40.0));
    }
    vec3 galaxyAir(vec3 rd) {
      // Intersect a thick, colored disk in galaxy space. Broad, blurred color only; no duplicate sharp photograph.
      float h=max(1.0,uArtHalf), a=uArtAngle, cs=cos(a), sn=sin(a);
      vec3 ro=uCam/h; ro.xz=mat2(cs,-sn,sn,cs)*ro.xz;
      vec3 ray=rd;ray.xz=mat2(cs,-sn,sn,cs)*ray.xz;
      float t0=0.0,t1=2.2;
      if(abs(ray.y)>0.0001){float lo=(-0.11-ro.y)/ray.y,hi=(0.11-ro.y)/ray.y;t0=max(0.0,min(lo,hi));t1=min(2.2,max(lo,hi));}
      else if(abs(ro.y)>0.11)return vec3(0.0);
      if(t1<=t0)return vec3(0.0);
      vec3 light=vec3(0.0);
      for(int i=0;i<4;i++){
        vec3 p=ro+ray*mix(t0,t1,(float(i)+0.5)/4.0);
        vec2 st=vec2(p.x*0.5+uArtCentre.x,1.0-(p.z*0.5+uArtCentre.y));
        if(length(p.xz)<0.98 && min(min(st.x,st.y),min(1.0-st.x,1.0-st.y))>0.0){
          vec3 c=max(textureLod(uArtMap,st,5.0).rgb-0.075,vec3(0.0));
          float gold=1.0-smoothstep(0.07,0.32,length(p.xz));
          c=mix(c*vec3(0.66,0.57,0.90),c.r*vec3(1.0,0.51,0.15),gold*0.70);
          light+=c*max(0.0,1.0-abs(p.y)/0.11);
        }
      }
      return light*min(0.12,(t1-t0)*0.20);
    }
    vec3 worldBackground(vec3 rd, vec2 uv, float warp) {
      vec3 col = uBgA;
      float n = fbm3(rd * 1.7 + vec3(0.0, uTime * 0.004, 0.0)), n2 = fbm3(rd * 3.1 + 11.0);
      float band = exp(-pow(dot(rd, normalize(vec3(0.25, 1.0, 0.15))) * 2.6, 2.0));
      // the galaxy itself lies in the scene (galaxy.ts), so the sky around it stays dark: only a hint of far glow
      col += uBgB * pow(n, 2.6) * 0.35 * (0.5 + 0.3 * band);
      col += uBgC * pow(n2, 3.0) * 0.25 * (0.4 + 0.3 * band);
      float st = starLayer(rd, 70.0, 0.22) + starLayer(rd, 140.0, 0.2) * 0.7 + starLayer(rd, 260.0, 0.25) * 0.45 ;
      vec3 tint = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.88, 0.72), hash31(floor(rd * 70.0)));
      col += st * tint * (1.0 - warp * mix(0.75, 0.25, uStarStyle));
      if (warp > 0.001) {
        float a = atan(uv.y, uv.x) / 6.28318 + 0.5, r = length(uv), N = 240.0;
        float ai = floor(a * N), h = hash11(ai + 3.0), h2 = hash11(ai * 1.7 + 9.0);
        float ang = abs(fract(a * N) - 0.5) * 2.0;
        float seg = fract(log(r + 0.02) * (0.8 + h2) - uTime * (1.4 + h * 1.6) + h * 9.0);
        float len = mix(0.04, 0.6, warp);
        float streak = smoothstep(0.0, 0.02, seg) * (1.0 - smoothstep(0.0, len, seg)) * (1.0 - smoothstep(0.2, 1.0, ang)) * step(0.45, h2 + warp * 0.3);
        col += streak * warp * smoothstep(0.03, 0.4, r) * mix(vec3(0.6, 0.75, 1.0), vec3(1.0), h) * mix(1.7, 0.28, uStarStyle);
        col += uBgC * warp * 0.3 * exp(-r * 2.5);
      }
      if(uArtGrade>0.5&&uArtGas>0.001)col+=galaxyAir(rd)*uArtGas;
      return col;
    }`,
  body: PLANET_GLSL + BLACK_HOLE_GLSL + /* glsl */ `
    vec3 spin(vec3 n, float a) { float c = cos(a), s = sin(a); return vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s); }
    vec4 photographicStar(vec2 p, float d) {
      float t = 0.90 + 0.10 * sin(uTime * (1.3 + vSeed * 2.0) + vSeed * 93.0);
      vec3 tint = mix(vColor, vec3(1.0), 0.38);
      float core = exp(-d*d*3.3), halo = exp(-d*d*0.7)*0.10;
      vec2 ap = abs(p);
      float spokes = (exp(-ap.x*12.0-ap.y*0.9)+exp(-ap.y*12.0-ap.x*0.9))*0.56;
      float edge = 1.0 - smoothstep(uGlow*0.68,uGlow,d);
      float glow = (core+halo+spokes)*edge;
      if (vStarTrail > 0.001) {
        vec2 q = p / uGlow;
        float head = vStarTrail;
        float f = smoothstep(-1.0,-0.75,q.x)*(1.0-smoothstep(head,1.0,q.x));
        float streak = exp(-q.y*q.y*48.0)*f*mix(0.12,1.0,smoothstep(-1.0,head,q.x));
        float h = exp(-pow((q.x-head)/max(1.0-vStarTrail,0.06),2.0)*42.0-q.y*q.y*42.0);
        glow = mix(glow,max(h,streak),smoothstep(0.0,0.45,vStarTrail));
        core = 0.0;
      }
      return vec4(tint * glow * t, core * 0.85);
    }
    vec4 worldBody(vec2 p, float d, vec3 n, float cover) {
      if(vKind < 0.5 && vLook.x < -1.5) {
        float nearView=smoothstep(4.0,12.0,vLook.z);
        // From far away only a tiny, restrained nucleus is visible.
        float core=1.0-smoothstep(0.48,1.15,d);
        vec4 compact=vec4(vec3(0.78,0.66,0.48)*core*0.52,core*0.82);
        if(nearView<=0.001)return compact;
        vec4 fullHole=blackHole(p,d);
        return mix(compact,fullHole,nearView);
      }
      float out1 = max(d - 1.0, 0.0), edge = 1.0 - smoothstep(uGlow * 0.6, uGlow, d);
      vec3 col; float a = cover;
      if (vKind > 0.5 && vKind < 3.5 && vLook.x > -0.5) { vec4 pl = planetSurface(p, d, n, cover); if (pl.a > -0.5) return pl; }   // body with a planet type (planets/)
      if (uStarStyle > 0.5 && ((vKind > 4.5 && vKind < 5.5) || (vKind < 1.5 && vLook.x < -0.5 && vPx < 14.0))) return photographicStar(p,d);
      if (vKind < 1.5) {                                   // centre and main branches: burning stars
        float t = uTime * 0.12;
        float g = fbm3(n * 3.0 + vec3(vSeed * 30.0, t, -t));
        vec3 hot = mix(vColor, vec3(1.0, 0.97, 0.9), 0.55);
        col = (mix(vColor * 0.75, hot, g) * (0.55 + 0.75 * pow(max(n.z, 0.0), 0.45)) + hot * pow(g, 4.0) * 0.6) * cover;
        float rays = 0.8 + 0.2 * noise2(normalize(p + 1e-4) * 3.0 + vec2(vSeed * 9.0, uTime * 0.25));
        col += vColor * (exp(-out1 * 3.2) * 0.75 + exp(-out1 * 1.1) * 0.22) * rays * (1.0 - cover) * edge;
      } else if (vKind > 4.5 && vKind < 5.5) {             // contacts: small lights
        col = mix(vColor, vec3(1.0), 0.4) * (0.55 + 0.45 * n.z) * cover;
        col += vColor * exp(-out1 * 3.6) * 0.5 * (1.0 - cover) * edge;
      } else {                                             // bots, folders, network: lit by the centre
        vec3 q = spin(n, uTime * 0.08 + vSeed * 6.0);
        float lit = 0.07 + 0.93 * pow(max(dot(n, vL), 0.0), 0.8);
        if (vKind > 3.5 && vKind < 4.5) {                  // folder: irregular rock
          float rr = 1.0 - 0.25 * noise2(normalize(p + 1e-4) * 1.6 + vSeed * 40.0);
          a = cover * (1.0 - smoothstep(rr - 0.12, rr, d));
          col = mix(vec3(0.62, 0.6, 0.58), vColor, 0.45) * (0.6 + 0.7 * noise3(q * 4.0 + vSeed * 9.0)) * (0.12 + 0.88 * lit) * a;
        } else {
          float bands = fbm3(vec3(q.x * 1.5, (q.y + 0.2 * fbm3(q * 2.0 + vSeed * 17.0)) * (vKind > 5.5 ? 2.0 : 5.0), q.z * 1.5) + vSeed * 23.0);
          vec3 surf = mix(vColor * 0.5, vColor * 1.15 + 0.08, bands);
          if (vKind > 2.5 && vKind < 3.5) surf = mix(surf, vec3(dot(surf, vec3(0.33))), 0.45);
          col = (surf * lit + vColor * pow(1.0 - n.z, 3.0) * lit * 0.7) * cover;
          float side = 0.5 + 0.5 * dot(normalize(p + 1e-4), normalize(vL.xy + 1e-4));
          col += vColor * exp(-out1 * 9.0) * 0.4 * side * (1.0 - cover) * edge;
          if (vKind > 5.5) {                               // network station: a ring around it
            float e = length(p * vec2(1.0 / 2.2, 1.0 / 0.55));
            float ringL = (1.0 - smoothstep(0.0, 0.07, abs(e - 1.0))) * (p.y < 0.0 || d > 1.0 ? 1.0 : 0.0);
            col += vColor * ringL * 0.8; a = max(a, ringL * 0.6);
          }
        }
      }
      return vec4(col, a);
    }`,
  haze: /* glsl */ `
    vec4 worldHaze(vec2 p, float d) {
      if (d >= 1.0) return vec4(0.0); // Outside the cloud the old formula was exactly zero.
      float m = pow(max(0.0, 1.0 - d), 1.5);
      float n = fbm2(p * 2.5 + vSeed * 50.0 + uTime * 0.01), n2 = fbm2(p * 5.0 - vSeed * 20.0);
      vec3 col = vColor * m * (pow(n, 1.6) * 1.2 + 0.06) + mix(vColor, vec3(1.0), 0.6) * m * pow(n2, 3.0) * 0.35;
      return vec4(col * 0.42, 0.0);
    }`,
  orbit: { color: '#9fb4ff', alpha: 0.3, dash: 0, width: 1.1 },
  labels: { font: '"Avenir Next", "Helvetica Neue", system-ui, sans-serif', color: '#e9eeff', shadow: '0 0 6px #000, 0 0 2px #000', transform: 'uppercase', spacing: '0.12em' },
  ui: { accent: '#9fc0ff', panel: 'rgba(8, 10, 24, 0.72)', text: '#e9eeff', page: '#03040b' },
};
