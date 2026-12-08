// One soundtrack at the black hole. Hysteresis keeps it stable during orbiting.
export type MusicLocation = { visiting:boolean; enabled:boolean };
let state:MusicLocation={visiting:false,enabled:true};
const listeners=new Set<(state:MusicLocation)=>void>();
export const musicLocation=()=>state;
export function updateMusicLocation(eligible:boolean,distance:number,targetDistance:number,enabled:boolean){
  const visiting=eligible && distance<=(state.visiting?28:23) && targetDistance<=(state.visiting?5:3);
  if(visiting===state.visiting&&enabled===state.enabled)return;
  state={visiting,enabled};
  for(const listener of listeners)listener(state);
}
export function onMusicLocation(listener:(state:MusicLocation)=>void){
  listeners.add(listener);listener(state);
  return ()=>listeners.delete(listener);
}

// The playlist is a manual override, never a replacement for the soundscape.
let playlistPlaying=false;
export const isPlaylistPlaying=()=>playlistPlaying;
export function setPlaylistPlaying(value:boolean){playlistPlaying=value;}
