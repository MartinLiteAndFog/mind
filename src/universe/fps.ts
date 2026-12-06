// Frame-rate counter in the top right corner, only with fps=1 in the address (after ? or after #).
// It counts the browser's animation frames; the universe draws one picture per frame, so this is its frame rate.
import './lang.ts';
import { tr } from '../core/i18n.ts';
const wanted = (s: string) => s.replace(/^[?#]/, '').split('&').includes('fps=1');

if (wanted(location.search) || wanted(location.hash)) {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;top:8px;right:8px;z-index:9999;padding:4px 8px;border-radius:6px;'
    + 'background:rgba(0,0,0,.55);color:#cfe;font:12px/1.3 ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre';
  box.textContent = tr('… Bilder/s', '… fps');
  document.body.appendChild(box);
  const gaps: number[] = [];                                  // frame gaps of the last second, in ms
  let last = performance.now(), shown = last;
  const tick = (now: number) => {
    gaps.push(now - last); last = now;
    let sum = gaps.reduce((a, b) => a + b, 0);
    while (sum > 1000 && gaps.length > 1) sum -= gaps.shift()!;
    if (now - shown > 250) {                                   // four updates per second
      shown = now;
      const fps = (gaps.length * 1000) / sum, worst = Math.max(...gaps);
      box.textContent = tr(`${fps.toFixed(0)} Bilder/s\nlängste Pause ${worst.toFixed(0)} ms`, `${fps.toFixed(0)} fps\nlongest gap ${worst.toFixed(0)} ms`);
      box.style.color = fps >= 55 ? '#cfe' : fps >= 30 ? '#fd8' : '#f99';
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
