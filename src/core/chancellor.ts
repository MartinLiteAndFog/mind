// The planner's stable node id also owns its threads, calendar permission and voice.
export const CHANCELLOR_ID = 'planer';
export const CHANCELLOR_NAMES = ['Kanzler', 'Planer', 'Optio', 'Adjutant'] as const;
const names = CHANCELLOR_NAMES.join('|');
const address = new RegExp(
  '^(?:(?:hey|hallo|ok(?:ay)?|lieber|herr)[,\\s]+|(?:sag(?:e)?|frag(?:e)?|ruf)\\s+(?:bitte\\s+)?(?:dem|den)\\s+)?(?:' + names + ')(?=$|[\\s,.:;!?–—-])', 'iu',
);
const directed = new RegExp('\\b(?:sag(?:e)?|frag(?:e)?|ruf)\\s+(?:bitte\\s+)?(?:dem|den)\\s+(?:' + names + ')\\b', 'iu');
export function addressesChancellor(words: string): boolean {
  return address.test(words.trim()) || directed.test(words);
}
