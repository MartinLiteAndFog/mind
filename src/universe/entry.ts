import { prepareSpace } from './renderer.ts';
import { applyStateLang, keepPrefetched } from './lang.ts';

async function start() {
  // language first (state.lang, as in the map): everything the universe builds at start-up is then in it
  try {
    const r = await fetch('/api/state');
    if (r.ok) { const s = await r.json(); applyStateLang(s); keepPrefetched(s); }
  } catch { /* server away: the last known language stays */ }
  const url = new URL(location.href),
    q = url.searchParams;
  let world = q.get('welt');
  try {
    world ??= localStorage.getItem('mind-universe-world');
  } catch {}
  const ordinary = [...q.keys()].every((key) => ['welt', 'renderer', 'vergleich', 'stars', 'density', 'cull', 'grade', 'gas', 'cloud', 'utm_source'].includes(key));
  const classic = q.get('renderer') === 'webgl';
  // Space uses WebGL by default; the matching WebGPU renderer remains an explicit comparison option.
  if (ordinary && q.get('renderer') === 'webgpu' && (world === 'weltall' || !world)) {
    try {
      await prepareSpace(document.querySelector('canvas')!);
    } catch (error) {
      console.error('WebGPU-Start:', error);
      q.set('renderer', 'webgl');
      location.replace(url);
      return;
    }
  }
  await import('./main.ts');
}
void start();
