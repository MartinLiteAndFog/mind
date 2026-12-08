import { tr } from '../core/i18n.ts';
import { onSceneGain } from './audio-ducking.ts';
import { musicLocation,onMusicLocation,setPlaylistPlaying } from './music-location.ts';
import { nextIndex, type RepeatMode } from './playlist-order.ts';
import './playlist.css';

type Track = {file:string; title:string; length?:string};
type Catalog = {tracks:Track[]; available:Track[]};
const opener = document.querySelector<HTMLButtonElement>('[data-mind-playlist]')!;
const dialog = document.createElement('dialog');
dialog.className='mind-playlist';
dialog.setAttribute('aria-labelledby','mind-playlist-title');
dialog.innerHTML=`<header><div><div class="eyebrow">ODEON · SOUND</div><h2 id="mind-playlist-title">Playlist</h2></div><button type="button" class="dismiss">×</button></header>
<section class="player"><div class="now"><div class="album" aria-hidden="true">♫</div><div class="track-info"><small class="now-label"></small><strong class="now-title"></strong><small class="track-position"></small></div></div>
<div class="seek-row"><span class="elapsed">0:00</span><input class="seek" type="range" min="0" max="1000" value="0" step="1"><span class="duration">–:––</span></div>
<div class="controls"><button type="button" class="repeat"></button><button type="button" class="previous"></button><button type="button" class="toggle"></button><button type="button" class="next"></button><button type="button" class="mute"></button></div>
<div class="repeat-label"></div><audio preload="metadata"></audio></section>
<div class="list-heading"><span></span><small></small></div><ol></ol><p class="empty"></p>
<footer><button type="button" class="import"></button><input type="file" multiple hidden accept="audio/*,.m4a,.flac,.opus,.webm"><select hidden></select></footer><p role="status"></p>`;
document.body.append(dialog);
const list=dialog.querySelector('ol')!;
const available=dialog.querySelector('select')!;
const input=dialog.querySelector<HTMLInputElement>('input[type=file]')!;
const player=dialog.querySelector<HTMLAudioElement>('audio')!;
const transport=dialog.querySelector<HTMLElement>('.player')!;
const status=dialog.querySelector<HTMLElement>('[role=status]')!;
const importer=dialog.querySelector<HTMLButtonElement>('.import')!;
const close=dialog.querySelector<HTMLButtonElement>('.dismiss')!;
let catalog:Catalog={tracks:[],available:[]};
let current='';
let busy=false;
let request=0;
const allowed=()=>musicLocation().enabled;
const q=<T extends HTMLElement=HTMLElement>(selector:string)=>dialog.querySelector<T>(selector)!;
const seek=q<HTMLInputElement>('.seek'), toggle=q<HTMLButtonElement>('.toggle'), prev=q<HTMLButtonElement>('.previous'), next=q<HTMLButtonElement>('.next'), repeat=q<HTMLButtonElement>('.repeat'), mute=q<HTMLButtonElement>('.mute');
const icons={
  play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M9 5v14m6-14v14" stroke-width="3.5"/>',
  prev:'<path d="M5 5v14m14-14L8 12l11 7z" fill="currentColor"/>',
  next:'<path d="M19 5v14M5 5l11 7-11 7z" fill="currentColor"/>',
  repeat:'<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
  volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  muted:'<path d="M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5"/>'
};
function icon(b:HTMLButtonElement,key:keyof typeof icons,label:string){
  b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
  b.title=label;b.setAttribute('aria-label',label);
}
let mode:RepeatMode='all';
try {const saved=localStorage.getItem('odeon.playlist.repeat');if(saved==='off'||saved==='one'||saved==='all')mode=saved;}catch{}
let switching=false, playRequest=0;
player.loop=false;
onSceneGain(g=>{player.volume=g;});
function formatTime(n:number){return Number.isFinite(n)&&n>=0?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'–:––';}
function progress(){
  const valid=Number.isFinite(player.duration)&&player.duration>0;
  seek.disabled=!current||!valid;
  seek.value=String(valid?Math.round(1000*player.currentTime/player.duration):0);
  q('.elapsed').textContent=formatTime(player.currentTime);
  q('.duration').textContent=formatTime(valid?player.duration:NaN);
  seek.style.setProperty('--progress',Number(seek.value)/10+'%');
}
function renderTransport(){
  const i=catalog.tracks.findIndex(t=>t.file===current), track=catalog.tracks[i];
  const playing=!!current&&!player.paused&&!player.ended;
  q('.now-label').textContent=playing?tr('LÄUFT GERADE','NOW PLAYING'):tr('PLAYLIST','PLAYLIST');
  q('.now-title').textContent=track?.title??tr('Bereit zum Abspielen','Ready to play');
  q('.track-position').textContent=track?`${i+1} / ${catalog.tracks.length}`:tr(`${catalog.tracks.length} Titel`,`${catalog.tracks.length} tracks`);
  icon(toggle,playing?'pause':'play',playing?tr('Pause','Pause'):tr('Abspielen','Play'));
  icon(prev,'prev',tr('Vorheriger Titel','Previous track'));
  icon(next,'next',tr('Nächster Titel','Next track'));
  icon(repeat,'repeat',tr('Wiederholung ändern','Change repeat mode'));
  repeat.dataset.mode=mode;repeat.setAttribute('aria-pressed',String(mode!=='off'));
  const label=mode==='all'?tr('Playlist wiederholen','Repeat playlist'):mode==='one'?tr('Einzeltitel wiederholen','Repeat one'):tr('Einmal durchspielen','Play once');
  q('.repeat-label').textContent=label;repeat.title=label;repeat.setAttribute('aria-label',label);
  icon(mute,player.muted?'muted':'volume',player.muted?tr('Ton einschalten','Unmute'):tr('Stummschalten','Mute'));
  mute.setAttribute('aria-pressed',String(player.muted));
  toggle.disabled=!allowed()||!catalog.tracks.length;
  prev.disabled=!allowed()||nextIndex(catalog.tracks.length,i,-1,mode)<0;
  next.disabled=!allowed()||nextIndex(catalog.tracks.length,i,1,mode)<0;
  seek.setAttribute('aria-label',tr('Wiedergabeposition','Playback position'));
  progress();
}
player.onplay=()=>{if(!allowed()){player.pause();return;}setPlaylistPlaying(true);renderTransport();};
player.onpause=()=>{if(!switching)setPlaylistPlaying(false);renderTransport();};
player.onemptied=()=>{if(!switching)setPlaylistPlaying(false);progress();};
player.onerror=()=>{switching=false;setPlaylistPlaying(false);status.textContent=tr('Diese Aufnahme lässt sich nicht abspielen.','This recording could not be played.');renderTransport();};
for(const event of ['timeupdate','durationchange','loadedmetadata','seeking'])player.addEventListener(event,progress);
seek.oninput=()=>{if(Number.isFinite(player.duration))player.currentTime=Number(seek.value)*player.duration/1000;progress();};
repeat.onclick=()=>{mode=mode==='all'?'off':mode==='off'?'one':'all';try{localStorage.setItem('odeon.playlist.repeat',mode);}catch{}renderTransport();};
mute.onclick=()=>{player.muted=!player.muted;renderTransport();};
toggle.onclick=()=>{if(!player.paused&&!player.ended)player.pause();else {const track=catalog.tracks.find(t=>t.file===current)??catalog.tracks[0];if(track)void play(track,player.ended);}};
prev.onclick=()=>advance(-1,false);
next.onclick=()=>advance(1,false);
function stop() {
  ++playRequest;switching=false;setPlaylistPlaying(false);current='';player.pause();player.removeAttribute('src');player.load();renderTransport();
}
function makeButton(label:string,tip:string,click:()=>void) {
  const b=document.createElement('button');b.type='button';b.textContent=label;b.title=tip;b.setAttribute('aria-label',tip);b.onclick=click;return b;
}
async function play(track:Track,restart=false) {
  if(!allowed())return;
  const id=++playRequest;
  switching=true;setPlaylistPlaying(true);
  if(current!==track.file) {
    current=track.file;
    player.src='/api/playlist/media?'+new URLSearchParams({file:current});
  }else if(restart){player.currentTime=0;}
  render();
  try {await player.play();if(id===playRequest)status.textContent='';}
  catch {if(id===playRequest){setPlaylistPlaying(false);status.textContent=tr('Wiedergabe fehlgeschlagen.','Playback failed.');}}
  finally {if(id===playRequest){switching=false;renderTransport();}}
}
function advance(direction:1|-1,automatic:boolean){
  if(!allowed()){setPlaylistPlaying(false);renderTransport();return;}
  const i=catalog.tracks.findIndex(t=>t.file===current);
  const target=nextIndex(catalog.tracks.length,i,direction,mode,automatic);
  if(target>=0)void play(catalog.tracks[target],true);
  else {setPlaylistPlaying(false);renderTransport();}
}
player.onended=()=>advance(1,true);
function render() {
  list.replaceChildren();
  catalog.tracks.forEach((track,i)=>{
    const row=document.createElement('li');
    const song=makeButton(track.title,tr('Abspielen','Play')+' · '+track.title,()=>void play(track));
    song.className='song';song.disabled=!allowed();if(current===track.file){song.setAttribute('aria-current','true');row.classList.add('current');}
    const index=document.createElement('span');index.className='track-number';index.textContent=String(i+1).padStart(2,'0');
    const time=document.createElement('small');time.textContent=track.length??'';
    const up=makeButton('↑',tr('Nach oben','Move up')+' · '+track.title,()=>void change('up',track.file));
    const down=makeButton('↓',tr('Nach unten','Move down')+' · '+track.title,()=>void change('down',track.file));
    const remove=makeButton('−',tr('Aus Playlist entfernen','Remove from playlist')+' · '+track.title,()=>void change('remove',track.file));
    up.disabled=busy||!i;down.disabled=busy||i===catalog.tracks.length-1;remove.disabled=busy;
    row.append(index,song,time,up,down,remove);list.append(row);
  });
  const empty=dialog.querySelector<HTMLElement>('.empty')!;
  empty.textContent=catalog.tracks.length?'':tr('Die Playlist ist leer.','The playlist is empty.');
  available.replaceChildren(new Option(tr('Aus Aufnahmen hinzufügen …','Add from recordings …'),''));
  catalog.available.forEach(t=>available.add(new Option(t.title,t.file)));
  available.hidden=!catalog.available.length;available.disabled=busy;
  available.setAttribute('aria-label',tr('Aufnahme hinzufügen','Add recording'));
  importer.disabled=busy;
  importer.textContent=tr('+ Audiodateien hinzufügen','+ Add audio files');
  close.setAttribute('aria-label',tr('Playlist schließen','Close playlist'));
  q('.list-heading span').textContent=tr('TITEL','TRACKS');q('.list-heading small').textContent=String(catalog.tracks.length);
  renderTransport();
}
async function api(url:string,init?:RequestInit) {
  const res=await fetch(url,{cache:'no-store',...init});
  const data=await res.json();
  if(!res.ok)throw new Error(data.error||tr('Playlist nicht verfügbar.','Playlist unavailable.'));
  return data;
}
async function refresh() {
  const id=++request;
  const data:Catalog=await api('/api/playlist');
  if(id!==request)return;
  catalog=data;
  if(current&&!catalog.tracks.some(t=>t.file===current))stop();
  render();
}
async function edit(task:()=>Promise<void>) {
  if(busy)return;
  busy=true;status.textContent='';render();
  try {await task();await refresh();}
  catch(e){try{await refresh();}catch{}status.textContent=(e as Error).message;}
  finally{busy=false;render();}
}
function change(action:string,file:string) {
  return edit(async()=>{await api('/api/playlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,file})});});
}
available.onchange=()=>{if(available.value)void change('add',available.value);};
importer.onclick=()=>input.click();
input.onchange=()=>{
  const files=Array.from(input.files??[]);input.value='';
  void edit(async()=>{for(const file of files)await api('/api/playlist?'+new URLSearchParams({upload:file.name}),{method:'POST',body:file});});
};
close.onclick=()=>dialog.close();
dialog.addEventListener('keydown',e=>e.stopPropagation());
dialog.addEventListener('close',()=>opener.focus());
opener.onclick=()=>{
  dialog.showModal();render();status.textContent='';
  void refresh().catch(e=>{status.textContent=e.message;});
};

// No automatic recorded playlist. Return to the original procedural
// soundscape when paused. Explicit playlist playback is independent of location.
onMusicLocation(()=>{
  if(!allowed()&&!player.paused){++playRequest;switching=false;player.pause();setPlaylistPlaying(false);}
  render();
});
