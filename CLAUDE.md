# Mind (decision-graph) – Hinweise für Claude Code

Siehe auch AGENTS.md.

## Oberfläche (UI/UX)

Jede Arbeit an der Oberfläche – Karte, Knoten- und Bot-Kachel, Stadt, Cockpit, Dialoge, Eingabefelder, Meldungen – läuft über das Plugin **UI/UX Behaves** (`ui-ux-behaves`, in `.claude/settings.json` eingetragen):

- Vor dem Bauen: Skill `ui-ux` und den passenden Unter-Skill laden (`ui-ux-dialog`, `ui-ux-form`, `ui-ux-active`, `ui-ux-passive`, `ui-ux-tabs`, `ui-ux-table`, `ui-ux-date`, `ui-ux-chart`).
- Jeder Container hat die Zustände `loading`, `empty`, `ready`, `error`, bei Risiko `warning`.
- Ziel WCAG 2.2 AA: jedes Bedienelement hat Name, Rolle und Zustand, ist per Tastatur erreichbar; Fokus wird nach Dialogen und Fehlern bewusst gesetzt. Klickbare `span`/`div` bekommen `role="button"` und `tabindex="0"` oder werden echte Buttons.
- Knöpfe: Verb + Nomen, nie „OK“. Meldungen sagen, was passiert ist, was jetzt zu tun ist und was erhalten bleibt.
- Nach einer Änderung: `/ui-ux-behaves:review` auf den geänderten Bildschirm; Befunde mit Behave-Schlüssel beheben oder begründet offen lassen.
- Das Gesamtdesign (Farben, Typo, Abstände) ist offen und wird separat festgelegt; die Behaves gelten unabhängig davon.
