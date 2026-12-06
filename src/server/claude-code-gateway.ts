import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { AddressInfo } from 'node:net';

export type UsageSink = (model: string, usage: Record<string, unknown>) => void;

/**
 * Reads the usage of one Messages response as it streams past: `message_start` carries model, input and cache
 * counts, `message_delta` the final output count (and on newer API versions the final input/cache counts too).
 * Fields are merged by maximum, so a repeated or partial count is never added twice.
 */
export function usageTap(contentType: string, onUsage: UsageSink) {
  let model = ''; const usage: Record<string, any> = {}; let buf = ''; let json = '';
  const sse = /event-stream/.test(contentType);
  const merge = (u: any) => {
    if (!u || typeof u !== 'object') return;
    for (const [k, v] of Object.entries(u)) {
      if (typeof v === 'number') usage[k] = Math.max(usage[k] ?? 0, v);
      else if (v && typeof v === 'object') { const o = (usage[k] ??= {}); for (const [k2, v2] of Object.entries(v)) if (typeof v2 === 'number') o[k2] = Math.max(o[k2] ?? 0, v2); }
    }
  };
  const onEvent = (data: string) => {
    let j: any; try { j = JSON.parse(data); } catch { return; }
    if (j.type === 'message_start') { model = String(j.message?.model ?? model); merge(j.message?.usage); }
    else if (j.type === 'message_delta') merge(j.usage);
  };
  return new Transform({
    transform(chunk, _enc, cb) {
      const t = chunk.toString('utf8');
      if (sse) { buf += t; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (line.startsWith('data:')) onEvent(line.slice(5).trim()); } }
      else if (json.length < 32 * 1024 * 1024) json += t;
      cb(null, chunk);
    },
    flush(cb) {
      if (!sse) { try { const j = JSON.parse(json); model = String(j.model ?? ''); merge(j.usage); } catch { /* not JSON */ } }
      if (model && Object.keys(usage).length) { try { onUsage(model, usage); } catch { /* metering never breaks a run */ } }
      cb();
    },
  });
}

// The bot's shell inherits only a disposable local token. The Anthropic key stays in Mind.
// Every successful Messages response is metered here – this is what Anthropic bills for an API-key run.
export async function claudeCodeGateway(apiKey: string, onUsage: UsageSink = () => {}) {
  const token = randomBytes(32).toString('hex');
  let requests = 0;
  let forwarded = 0;
  const abort = new AbortController();
  const server = createServer(async (req, res) => {
    const fail = (status: number, message: string) => {
      res.writeHead(status, {'content-type':'application/json'});
      res.end(JSON.stringify({type:'error', error:{type:'invalid_request_error', message}}));
    };
    const target = new URL(req.url ?? '/', 'http://localhost').pathname;
    const prefix = '/' + token;
    if (!target.startsWith(prefix + '/')) return fail(401, 'Local Claude Code session required.');
    const path = target.slice(prefix.length);
    if (req.method !== 'POST' || !['/v1/messages','/v1/messages/count_tokens'].includes(path))
      return fail(404, 'Only Claude Messages are available.');
    if (++requests > 150) return fail(429,'Local run request limit reached.');
    const chunks: Buffer[] = [];
    let bytes = 0;
    try {
      for await (const chunk of req) {
        bytes += chunk.length;
        if (bytes > 16 * 1024 * 1024) return fail(413,'Request is too large.');
        chunks.push(chunk);
      }
      const headers = new Headers({'x-api-key':apiKey,'content-type':'application/json','anthropic-version':'2023-06-01'});
      const beta=req.headers['anthropic-beta'];
      if (typeof beta==='string') headers.set('anthropic-beta',beta);
      const upstream = await fetch('https://api.anthropic.com'+path, {
        method:'POST', headers, body:Buffer.concat(chunks), signal:abort.signal, redirect:'error',
      });
      if (path === '/v1/messages') forwarded++;
      const type = upstream.headers.get('content-type') ?? 'application/json';
      res.writeHead(upstream.status, {'content-type':type});
      // count_tokens is free; error responses carry no billable usage
      const meter = path === '/v1/messages' && upstream.ok;
      if (upstream.body) {
        const body = Readable.fromWeb(upstream.body as Parameters<typeof Readable.fromWeb>[0]);
        if (meter) await pipeline(body, usageTap(type, onUsage), res); else await pipeline(body, res);
      } else res.end();
    } catch {
      if (!res.headersSent) fail(502,'Anthropic API connection failed.');
      else res.destroy();
    }
  });
  await new Promise<void>((ok,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',ok);});
  return {
    env:{ANTHROPIC_BASE_URL:`http://127.0.0.1:${(server.address() as AddressInfo).port}/${token}`},
    get forwarded(){return forwarded;},
    close(){ abort.abort(); server.closeAllConnections(); server.close(); },
  };
}
