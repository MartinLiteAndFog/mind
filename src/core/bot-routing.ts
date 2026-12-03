import type { AgentProfile, BotMember } from './model.ts';

export const SOURCE_CONNECTORS = ['web', 'gmail', 'drive', 'calendar'] as const;
export type SourceConnector = typeof SOURCE_CONNECTORS[number];
export const sourceConnectors = (p?: AgentProfile): SourceConnector[] =>
  p?.sourceConnectors === undefined ? [...SOURCE_CONNECTORS] : SOURCE_CONNECTORS.filter(k => p.sourceConnectors!.includes(k));

export const needsGoogle = (text: string) => /\b(gmail|mail|e-mail|drive|docs|sheets|calendar|kalender|google)\b/i.test(text);
export function routeAuto(text: string, effort = 'low', connectors: SourceConnector[] = [...SOURCE_CONNECTORS]): BotMember {
  const coding = /\b(code|codex|implement|implementation|refactor|typescript|python|javascript|bug|debug|repository|repo|backtest|programmier\w*|implementier\w*|quellcode)\b/i.test(text);
  const external = /\b(gmail|mail|e-mail|drive|calendar|kalender|google|recherch\w*|web|internet)\b/i.test(text);
  // Codex has a separate connector environment. Prefer Claude when source selections are explicit.
  if (coding && !external && connectors.length === SOURCE_CONNECTORS.length) return { runtime: 'codex', model: '' };
  if (effort === 'high' || effort === 'xhigh' || effort === 'max') return { runtime: 'claude', model: 'opus' };
  const brief = text.length < 150 && /^(was|wer|wann|wo|wie|what|who|when|where|how)\b/i.test(text) && !external && !coding;
  return { runtime: 'claude', model: effort === 'low' && brief ? 'haiku' : 'sonnet' };
}

/** Only fall back when we can preserve the requested connector setup. */
export function autoFallback(member: BotMember, text: string, connectors: SourceConnector[], claudeReady: boolean): BotMember {
  if (member.runtime === 'claude' && !claudeReady && !needsGoogle(text) && connectors.length === SOURCE_CONNECTORS.length) return { runtime: 'codex', model: '' };
  return member;
}
