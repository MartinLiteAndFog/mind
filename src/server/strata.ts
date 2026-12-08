// Local-only OpenAI-compatible Strata transport; never fall back to a paid provider.
import type { LocalTool } from './local-tools.ts';

type ToolCall = { id: string; type: 'function'; function: { name: string; arguments: string } };
type Fetcher = typeof fetch;
function base(): string {
  const u = new URL(process.env.STRATA_BASE_URL || 'http://127.0.0.1:8080/v1');
  if (u.protocol !== 'http:' || !['127.0.0.1', '[::1]'].includes(u.hostname) ||
      u.username || u.password || u.search || u.hash || !/^\/v1\/?$/.test(u.pathname)) {
    throw new Error('Strata must use a loopback /v1 endpoint.');
  }
  return u.href.replace(/\/$/, '');
}
function headers(): Record<string,string> {
  const key = process.env.STRATA_API_KEY;
  return { 'content-type': 'application/json', ...(key ? { authorization: 'Bearer '+key } : {}) };
}
async function request(path: string, init: RequestInit, f: Fetcher): Promise<any> {
  const r = await f(base()+path, { ...init, headers: headers(), redirect: 'error' });
  if (!r.ok) throw new Error('Strata HTTP '+r.status);
  return r.json();
}
export async function resolveStrataModel(f: Fetcher = fetch): Promise<string> {
  let data;
  try { data = await request('/models', { signal: AbortSignal.timeout(5000) }, f); }
  catch { throw new Error('Strata nicht erreichbar – lokalen Server starten (Port 8080).'); }
  const ids: string[] = Array.isArray(data.data) ? data.data.flatMap((x: any) => typeof x?.id === 'string' ? [x.id] : []) : [];
  const wanted = process.env.STRATA_MODEL;
  if (wanted && ids.includes(wanted)) return wanted;
  if (!wanted && ids.length === 1) return ids[0];
  throw new Error('Strata: genau ein Modell laden oder STRATA_MODEL konfigurieren.');
}
export async function strataTurn(model: string, messages: Record<string, unknown>[], tools: LocalTool[], signal: AbortSignal, f: Fetcher = fetch) {
  const data = await request('/chat/completions', { method: 'POST', signal, body: JSON.stringify({
    model, messages, stream: false, ...(tools.length ? { tools: tools.map(t=>({type:'function',function:t})), tool_choice:'auto' } : {})
  }) }, f);
  const m = data.choices?.[0]?.message;
  if (!m || (m.content != null && typeof m.content !== 'string')) throw new Error('Invalid Strata response.');
  const raw = m.tool_calls ?? [];
  if (!Array.isArray(raw) || raw.length > 16) throw new Error('Invalid Strata tool calls.');
  const seen = new Set<string>();
  const calls: ToolCall[] = raw.map((c:any)=>{
    if (typeof c?.id !== 'string' || !c.id || seen.has(c.id) || c.type !== 'function' ||
        typeof c.function?.name !== 'string' || typeof c.function?.arguments !== 'string') throw new Error('Invalid Strata tool call.');
    seen.add(c.id); return {id:c.id,type:'function',function:{name:c.function.name,arguments:c.function.arguments}};
  });
  return {text: (m.content ?? '').replace(/<think>[\s\S]*?<\/think>/g,'').trim() as string, calls};
}
