import type { IncomingMessage, ServerResponse } from 'node:http';
import { synth, synthMac, publicTts, saveTts, readTts } from '../tts.ts';
import { transcribe } from '../claude-chat.ts';
import { body, send, t } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
    if (url.pathname === '/api/stt' && req.method === 'POST') {
      try { const r = await transcribe(await body(req), String(req.headers['content-type'] ?? 'audio/webm')); return send(res, 'error' in r ? 502 : 200, r); }
      catch (e) { return send(res, 502, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/tts/settings' && req.method === 'GET') return send(res, 200, await publicTts());
    if (url.pathname === '/api/tts/settings' && req.method === 'PUT') return send(res, 200, await saveTts(JSON.parse((await body(req)).toString('utf8'))));
    if (url.pathname === '/api/tts' && req.method === 'POST') {
      const { text, fast, nodeId, voice, provider } = JSON.parse((await body(req)).toString('utf8'));
      t('', ''); // sets the language for the voice instruction
      // `voice` previews a voice before it is saved; otherwise the speaking bot's own voice, if it has one.
      if (provider === 'system') {
        try {
          const wav = await synthMac(String(text ?? ''));
          res.statusCode = 200; res.setHeader('Content-Type', 'audio/wav'); res.end(wav); return true;
        } catch { return send(res, 502, {error:'Mac-Stimme konnte nicht erzeugt werden.'}); }
      }
      const selectedVoice = typeof voice === 'string' && voice ? voice : undefined;
      const botVoice = readTts().botVoices?.[String(nodeId ?? '')];
      const override = provider === 'openai' || provider === 'elevenlabs' ? {provider, voice:selectedVoice} : undefined;
      const r = await synth(String(text ?? ''), !!fast, override ? botVoice : selectedVoice ?? botVoice, override);
      if (!r) return send(res, 204, '', 'text/plain');
      if ('error' in r) return send(res, 502, r);
      res.statusCode = 200; res.setHeader('Content-Type', 'audio/mpeg'); res.end(r.mp3); return true;
    }
  return false;
}
