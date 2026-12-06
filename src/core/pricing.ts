// List prices for model usage, used to price raw token counts. Prices are never stored in the log:
// the log keeps tokens, the price is applied when reading, so a corrected price list re-prices history.
// Source: https://platform.claude.com/docs/en/about-claude/pricing (read 2026-12-05). USD per million tokens.

export const PRICES_CHECKED = '2026-12-05';
export const PRICE_SOURCE = 'https://platform.claude.com/docs/en/about-claude/pricing';

/** Tokens of one model inside one run, split the way the provider bills them. */
export interface TokenSplit {
  in: number;          // uncached input
  out: number;         // output (incl. thinking)
  cacheRead: number;
  cw5m: number;        // cache writes, 5-minute TTL
  cw1h: number;        // cache writes, 1-hour TTL
  cwUnknown: number;   // cache writes whose TTL the source did not report (old records, result summaries)
  webSearches: number; // server-side web searches ($10 / 1,000 on the Claude API)
}
export const emptySplit = (): TokenSplit => ({ in: 0, out: 0, cacheRead: 0, cw5m: 0, cw1h: 0, cwUnknown: 0, webSearches: 0 });
export function addSplit(a: TokenSplit, b: Partial<TokenSplit>): TokenSplit {
  for (const k of Object.keys(a) as (keyof TokenSplit)[]) a[k] += Number(b[k] ?? 0) || 0;
  return a;
}

interface Rate { in: number; cw5m: number; cw1h: number; read: number; out: number }
interface ModelPrice { label: string; std: Rate; long?: Rate; longAbove?: number }
const r = (i: number, w5: number, w1: number, rd: number, o: number): Rate => ({ in: i, cw5m: w5, cw1h: w1, read: rd, out: o });

/** Anthropic first-party API, global routing, standard speed. */
export const ANTHROPIC_PRICES: Record<string, ModelPrice> = {
  'claude-fable-5-2': { label: 'Fable 5.2', std: r(8, 10, 16, 0.20, 40) },
  'claude-mythos-5-2': { label: 'Mythos 5.2', std: r(8, 10, 16, 0.20, 40) },
  'claude-fable-5-1': { label: 'Fable 5.1', std: r(10, 12.5, 20, 0.25, 50) },
  'claude-fable-5': { label: 'Fable 5', std: r(10, 12.5, 20, 1, 50) },
  'claude-opus-5-5': { label: 'Opus 5.5', std: r(4, 5, 8, 0.20, 20) },
  'claude-opus-5': { label: 'Opus 5', std: r(5, 6.25, 10, 0.50, 25) },
  'claude-sonnet-5-5': { label: 'Sonnet 5.5', std: r(2, 2.5, 4, 0.10, 10) },
  'claude-sonnet-5': { label: 'Sonnet 5', std: r(2, 2.5, 4, 0.20, 10) },
  // priced per request: a prompt (input + cache reads + cache writes) above 100,000 tokens pays the long rate
  'claude-haiku-5-5': { label: 'Haiku 5.5', std: r(0.10, 0.125, 0.20, 0.01, 0.50), long: r(0.50, 0.625, 1, 0.05, 2.50), longAbove: 100_000 },
  'claude-haiku-4-5': { label: 'Haiku 4.5', std: r(1, 1.25, 2, 0.10, 5) },
};
export const WEB_SEARCH_USD = 10 / 1000;

/** CLI aliases and dated ids → the priced model id. Returns null if the model is not on the list. */
export function normalizeModel(model: string): string | null {
  const m = String(model ?? '').trim().toLowerCase().replace(/^anthropic\//, '').replace(/\[.*\]$/, '');
  if (!m) return null;
  if (ANTHROPIC_PRICES[m]) return m;
  const alias: Record<string, string> = { sonnet: 'claude-sonnet-5-5', opus: 'claude-opus-5-5', haiku: 'claude-haiku-5-5', fable: 'claude-fable-5-2' };
  if (alias[m]) return alias[m];
  const dated = m.replace(/-\d{8}$/, '');
  return ANTHROPIC_PRICES[dated] ? dated : null;
}

/** A price is a range when the source did not say which cache TTL or Haiku tier applied. null = not priceable. */
export interface Priced { low: number; high: number; exact: boolean; reason?: string }

function rate(rt: Rate, t: TokenSplit): { low: number; high: number } {
  const base = t.in * rt.in + t.out * rt.out + t.cacheRead * rt.read + t.cw5m * rt.cw5m + t.cw1h * rt.cw1h;
  return { low: (base + t.cwUnknown * rt.cw5m) / 1e6, high: (base + t.cwUnknown * rt.cw1h) / 1e6 };
}

/**
 * Prices the tokens of one model. `long` holds the part of a Haiku 5.5 run whose requests were above 100k tokens;
 * `tierKnown` = false means the split by request was not available, so the range spans both tiers.
 */
export function priceTokens(model: string, t: TokenSplit, opts: { long?: TokenSplit; tierKnown?: boolean } = {}): Priced | null {
  const id = normalizeModel(model);
  if (!id) return null;
  const p = ANTHROPIC_PRICES[id];
  const web = t.webSearches * WEB_SEARCH_USD + (opts.long?.webSearches ?? 0) * WEB_SEARCH_USD;
  let low: number, high: number;
  if (p.long && opts.tierKnown === false) {
    const all = addSplit(addSplit(emptySplit(), t), opts.long ?? {});
    low = rate(p.std, all).low; high = rate(p.long, all).high;
  } else {
    const a = rate(p.std, t); const b = opts.long && p.long ? rate(p.long, opts.long) : { low: 0, high: 0 };
    low = a.low + b.low; high = a.high + b.high;
  }
  const exact = t.cwUnknown === 0 && (opts.long?.cwUnknown ?? 0) === 0 && !(p.long && opts.tierKnown === false);
  return { low: low + web, high: high + web, exact, reason: exact ? undefined : 'Cache-Laufzeit oder Haiku-Stufe nicht gemeldet – Spanne' };
}

/** Prompt size of one request, as Anthropic counts it for the Haiku 5.5 tier. */
export const promptTokens = (u: { in: number; cacheRead: number; cw5m: number; cw1h: number; cwUnknown: number }) =>
  u.in + u.cacheRead + u.cw5m + u.cw1h + u.cwUnknown;
export const isLongPrompt = (model: string, u: Parameters<typeof promptTokens>[0]) => {
  const id = normalizeModel(model); const p = id ? ANTHROPIC_PRICES[id] : null;
  return !!p?.longAbove && promptTokens(u) > p.longAbove;
};

/** Anthropic usage object (Messages API / Claude Code stream) → split. */
export function splitFromAnthropicUsage(u: any): TokenSplit {
  const cc = u?.cache_creation ?? {};
  const total = Number(u?.cache_creation_input_tokens ?? 0) || 0;
  const w5 = Number(cc.ephemeral_5m_input_tokens ?? 0) || 0, w1 = Number(cc.ephemeral_1h_input_tokens ?? 0) || 0;
  return {
    in: Number(u?.input_tokens ?? 0) || 0, out: Number(u?.output_tokens ?? 0) || 0, cacheRead: Number(u?.cache_read_input_tokens ?? 0) || 0,
    cw5m: w5, cw1h: w1, cwUnknown: Math.max(0, total - w5 - w1),
    webSearches: Number(u?.server_tool_use?.web_search_requests ?? 0) || 0,
  };
}

// OpenAI standard rates (2026-12-05): https://developers.openai.com/api/docs/pricing
// Codex reports aggregate turn usage, not the individual request sizes: for long-context models give a range.
const OPENAI_TEXT: Record<string, { input:number; cached:number; output:number; long?:boolean }> = {
  'gpt-6.2-astra': {input:8,cached:.4,output:40,long:true},
  'gpt-6.2-sol': {input:2,cached:.1,output:10,long:true},
  'gpt-6-astra': {input:10,cached:1,output:50,long:true},
  'gpt-6.1-sol': {input:2,cached:.1,output:10,long:true},
  'gpt-5.3-codex': {input:1.75,cached:.175,output:14},
};
export function priceOpenAI(model:string,t:TokenSplit,opts:{seconds?:number;chars?:number}={}):Priced|null {
  const id=model.toLowerCase().replace(/^openai\//,'').replace(/-\d{4}-\d{2}-\d{2}$/,'');
  const p=OPENAI_TEXT[id];
  if(p){const low=(t.in*p.input+t.cacheRead*p.cached+t.out*p.output)/1e6;const high=p.long?low*2:low;return {low,high,exact:!p.long,reason:p.long?'Standard-Kurz/Langkontext-Spanne; Anfragegrößen im Codex-Turn unbekannt':undefined};}
  // Published per-minute approximation, not an invoice. No duration -> unknown.
  const perMinute=id==='gpt-4o-mini-tts'?.015:id==='gpt-4o-transcribe'?.006:id==='gpt-4o-mini-transcribe'?.003:id==='whisper-1'?.006:undefined;
  if(perMinute!==undefined&&opts.seconds!==undefined&&opts.seconds>0){const value=opts.seconds/60*perMinute;return {low:value,high:value,exact:false,reason:'Schätzung nach Audiodauer'};}
  return null;
}
// https://elevenlabs.io/pricing/api — list-value, subscription credits / actual overage separate.
export function priceElevenLabs(model:string,chars?:number):Priced|null {
  if(chars===undefined||chars<=0)return null;
  const perK=/turbo|flash|conversational/i.test(model)?.04:/^eleven_v[34]$|multilingual_v2/i.test(model)?.08:undefined;
  if(perK===undefined)return null;const usd=chars/1000*perK;return {low:usd,high:usd,exact:true,reason:'Listenpreis; tatsächlicher Tarif/Mehrverbrauch separat'};
}
