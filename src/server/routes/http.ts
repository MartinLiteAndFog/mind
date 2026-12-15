import type { IncomingMessage, ServerResponse } from 'node:http';
import { tr } from '../../core/i18n.ts';
import { normalize } from '../../core/io.ts';
import { readState } from '../store.ts';

/** Port des Servers: onListening (api.ts) setzt ihn über setServerPort, routes/kern.ts liest ihn. */
export let serverPort = 5180;
export function setServerPort(port: number) { serverPort = port; }

/** Reads the state so the current language is set (normalize does that), then picks the text. */
export function t(de: string, en: string): string {
  try { const s = readState(); if (s) normalize(s); } catch { /* keep the current language */ }
  return tr(de, en);
}

export function body(req: IncomingMessage): Promise<Buffer> {
  return new Promise((res, rej) => {
    const chunks: Buffer[] = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => res(Buffer.concat(chunks)));
    req.on('error', rej);
  });
}

export function send(res: ServerResponse, code: number, data: unknown, type = 'application/json'): true {
  res.statusCode = code;
  res.setHeader('Content-Type', type);
  res.end(type === 'application/json' ? JSON.stringify(data) : (data as string | Buffer));
  return true; // damit `return send(...)` in den Routen "beantwortet" meldet
}
