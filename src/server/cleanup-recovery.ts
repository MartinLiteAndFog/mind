import { randomUUID } from 'node:crypto';
import { mkdirSync, openSync, writeFileSync, fsyncSync, closeSync, renameSync, readFileSync, existsSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { DATA_DIR, readState, writeState } from './store.ts';

const dir = join(DATA_DIR, 'cleanup', 'recovery');
const pointer = join(dir, 'undo.json');
type Receipt = { checkpointId: string; expectedRevision: number };
function publish(name: string, data: Buffer) {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const temp = join(dir, randomUUID()+'.tmp');
  const fd = openSync(temp, 'wx', 0o600);
  try { writeFileSync(fd,data); fsyncSync(fd); } finally { closeSync(fd); }
  renameSync(temp, join(dir,name));
  const parent = openSync(dir,'r');
  try { fsyncSync(parent); } finally { closeSync(parent); }
}
export function captureCleanupState() {
  const state = readState();
  if (!state || !Number.isSafeInteger(state.revision)) throw Error('Mind state unavailable');
  const checkpointId = randomUUID();
  publish(checkpointId+'.json.gz',gzipSync(JSON.stringify(state)));
  return {checkpointId, revision:state.revision};
}
export function armUndo(checkpointId:string, expectedRevision:number) {
  publish('undo.json',Buffer.from(JSON.stringify({checkpointId,expectedRevision})));
}
function receipt(): Receipt | null {
  return existsSync(pointer) ? JSON.parse(readFileSync(pointer,'utf8')) : null;
}
export function cleanupUndoStatus() {
  const r = receipt();
  return r && r.expectedRevision === readState()?.revision ? {available:true,checkpointId:r.checkpointId} : {available:false};
}
export function restoreCleanup(id:unknown) {
  const r = receipt();
  if (!r || r.checkpointId !== id || r.expectedRevision !== readState()?.revision) return {ok:false};
  const prior = JSON.parse(gunzipSync(readFileSync(join(dir,r.checkpointId+'.json.gz'))).toString('utf8'));
  captureCleanupState();
  return writeState(prior,r.expectedRevision);
}
