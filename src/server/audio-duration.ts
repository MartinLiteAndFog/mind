import { spawnSync } from 'node:child_process';
import { mkdtempSync,writeFileSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
/** Read measured duration locally. Missing/unsupported duration stays unknown. */
export function audioDuration(audio:Buffer):number|undefined {
  let dir:string|undefined;
  try {dir=mkdtempSync(join(tmpdir(),'mind-duration-'));const file=join(dir,'audio');writeFileSync(file,audio,{mode:0o600});const r=spawnSync('/opt/homebrew/bin/ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',file],{encoding:'utf8',timeout:3000});const n=Number(r.stdout?.trim());return Number.isFinite(n)&&n>0?n:undefined;}catch{return undefined;}finally{if(dir)rmSync(dir,{recursive:true,force:true});}
}
