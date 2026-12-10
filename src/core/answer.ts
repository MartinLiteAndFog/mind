/** What a matter for the owner needs: a decision gets its answer on the button, work for the owner's own hands keeps "done".
 *  Bots may state both (`kind`, `answer` on the blocker); older matters are read from the wording of question and recommendation. */
export interface Answer { /** the owner only says yes or no */ decision: boolean; /** the recommendation states no explicit yes/no – show it in full beside the button */ plain: boolean; /** the recommended answer as it reads on a button */ short: string; /** the opposite answer */ other: string }
export function answerOf(bl: { kind?: 'entscheidung' | 'handarbeit'; answer?: string } | null | undefined, q: string, rec: string, isBot: boolean, yes: string, no: string): Answer {
  const yn = rec.replace(/^Ich empfehle[:,]?\s*/i, '').match(/^(Ja|Nein|Yes|No)\b[,:;.\s–-]*([^.;:(]*)/i);
  const asksYes = /^(Darf|Dürfen|Soll|Sollen|Sollte|Möchtest|Willst|May|Should|Shall|Do you want)\b/i.test(q.trim());
  const decision = isBot && (bl?.kind ? bl.kind === 'entscheidung' : asksYes), tail = yn ? yn[2].trim().replace(/,.*$/, '') : '';
  const short = (bl?.kind !== 'handarbeit' ? bl?.answer?.trim() : '') || (yn ? yn[1][0].toUpperCase() + yn[1].slice(1).toLowerCase() + (tail && tail.split(/\s+/).length <= 4 ? ', ' + tail : '') : /^(Ich empfehle[,:]?\s*)?(nicht|kein|davon ab|not\b|against)/i.test(rec) ? no : yes);
  return { decision, plain: !yn, short, other: /^(nein|no)\b/i.test(short) ? yes : no };
}
