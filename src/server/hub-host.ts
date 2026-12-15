// What the hub needs from the bot engine, handed in at start-up instead of imported.
// This keeps the sharing module (hub.ts) free of an import of bots.ts. Until setHubHost has run,
// every call fails closed: the hub does nothing it cannot do safely.
import type { GraphState, BotMessage } from "../core/model.ts";

export interface HubHost {
  mutate<T>(fn: (s: GraphState) => T): T;
  startRun(
    a: {
      nodeId: string;
      text: string;
      from: string;
      edgeId: string | null;
      depth: number;
      via: BotMessage["via"];
      about?: string | null;
      viaConnector?: boolean;
      partnerShare?: string | null;
    },
    wait: boolean,
  ): Promise<{ reply?: string; error?: string }>;
  listNodeFiles(id: string): { path: string; size: number; at: string }[];
  hiddenFor(s: GraphState, actor: string | null, id: string): boolean;
  addMessage(m: Omit<BotMessage, "id" | "at">): unknown;
  dgCommand(body: {
    cmd: string;
    args: string[];
    node: string | null;
    actor: string;
    thread: string;
    depth: number;
    mandate?: string | null;
    by?: string | null;
  }): Promise<{ code: number; text: string }>;
  readNodeFile(id: string, rel: string): { ok: boolean; text: string };
  nodeFilePath(id: string, rel: string): string | null;
}

let current: HubHost | null = null;

export function setHubHost(host: HubHost | null): void {
  current = host;
}

export function host(): HubHost {
  if (!current) throw new Error("hub host not set");
  return current;
}
