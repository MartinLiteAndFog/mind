import {tr} from '../core/i18n.ts';
import type {GraphNode} from '../core/model.ts';
export function emailCard(n:GraphNode):HTMLElement|null{
  const c=n.connectionContact;const addresses=[...new Set([c?.email,...(c?.emails??[])].filter((x):x is string=>typeof x==='string'&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(x)))];
  if(!addresses.length)return null;
  const box=document.createElement('div');box.className='mind-email-card';box.style.cssText='display:flex;flex-direction:column;gap:4px;padding:8px 0;font-size:12px;overflow-wrap:anywhere';
  const heading=document.createElement('b');heading.textContent=tr('E-Mail-Adressen','Email addresses');box.append(heading);
  for(const a of addresses){const link=document.createElement('a');link.textContent=a;link.href='mailto:'+a;link.style.color='var(--accent)';box.append(link);}
  return box;
}
