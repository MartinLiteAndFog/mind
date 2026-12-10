import * as THREE from 'three';
import {whenCityReady} from '../dev-apply.js';
import {apply} from './index.js';
whenCityReady('skyline',async city=>{
 await window.__cityFlight.ensure();
 if(!window.__cityFlight.stats.ready)throw Error('Manhattan not ready');
 // A roof-level viewpoint, not a fictional claim of an actual rooftop venue.
 if(!new URLSearchParams(location.search).has('rooftop'))return apply(city);
 const api=apply(city),r=city.renderer,c=new THREE.PerspectiveCamera(54,innerWidth/innerHeight,.1,22000);
 const origin=new THREE.Vector3(1,163,30.4);let yaw=-.48,pitch=-.08,drag=null;
 const geo=(lat,lon)=>{const e=(lon+73.9878889)*111320*Math.cos(40.7408889*Math.PI/180),n=(lat-40.7408889)*111320,A=29*Math.PI/180;return new THREE.Vector3(.85*(e*Math.cos(A)-n*Math.sin(A)),160,.85*(-e*Math.sin(A)-n*Math.cos(A)))};
 const north=geo(40.74844,-73.98566).sub(origin);yaw=Math.atan2(north.x,north.z);
 function pose(){c.position.copy(origin);c.lookAt(origin.clone().add(new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch))));c.updateMatrixWorld(true)}pose();
 const prev=r.render;r.render=function(s,cam){if(s===city.scene&&cam===city.camera&&!r.getRenderTarget()){c.aspect=r.domElement.clientWidth/Math.max(1,r.domElement.clientHeight);c.updateProjectionMatrix();return prev.call(this,s,c)}return prev.call(this,s,cam)};
 const canvas=r.domElement;canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);e.stopImmediatePropagation()},true);canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.004;pitch=THREE.MathUtils.clamp(pitch-(e.clientY-drag[1])*.003,-.6,.65);drag=[e.clientX,e.clientY];pose();e.stopImmediatePropagation()},true);canvas.addEventListener('pointerup',()=>drag=null,true);canvas.addEventListener('pointercancel',()=>drag=null,true);
 const style=document.createElement('style');style.textContent='#panel,#dock,#labels,#detail,#hint,#nickPeg,#manhattanBack,#madisonFlight,#lens,header,#personHover,.houseLabel{display:none!important}';document.head.append(style);
 const hud=document.createElement('div');hud.style.cssText='position:fixed;top:16px;left:16px;z-index:90;background:#0a1322db;color:#fff;border:1px solid #ffffff30;padding:12px 16px;border-radius:10px;font:13px system-ui';hud.innerHTML='<strong>One Madison · Rooftop view</strong><div style="margin:6px 0 10px;color:#c0cddd">Drag to look around · Manhattan at night</div>';for(const [name,fn] of [['Midtown',()=>{yaw=Math.atan2(north.x,north.z);pose()}],['Downtown',()=>{yaw=Math.atan2(north.x,north.z)+Math.PI;pose()}],['Return to city',()=>location.assign('/city.html?hour=22')]]){const b=document.createElement('button');b.textContent=name;b.style.marginRight='6px';b.onclick=fn;hud.append(b)}document.body.append(hud);
 window.__cityTime.set(22);return {...api,camera:c,pointAt(a,b){yaw=a;pitch=b;pose()}};
});
