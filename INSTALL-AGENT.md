# Installing Mind – instructions for the AI agent

You are an AI coding agent (Claude Code, Codex or similar) running on the user's Mac. The user wants Mind installed and set up.
Mind is a local mind map: the user sits at the centre, their areas of life and work are branches, and any node can become a bot
that works on it with the user's own Claude or ChatGPT subscription.

Follow these steps exactly. **Do not build, modify or "improve" the code** – the package is prebuilt and tested. Talk to the user
**in the user's own language** (German if they write German), in short, friendly sentences; they may be using voice input, so ask one question at a time and keep answers brief.

## 1. Check the basics (say what you check, in one line)

- macOS is required. If this is not a Mac, stop and tell the user.
- Ask nothing yet – just run the installer.

## 2. Run the installer

```bash
curl -fsSL https://raw.githubusercontent.com/MartinLiteAndFog/mind/main/install.sh | bash
```

It installs Node.js if needed (privately, no admin rights), downloads the prebuilt app to `~/Mind/app`, keeps data in
`~/Mind/data`, installs Claude Code if missing, creates `Mind.app` on the Desktop, sets up autostart and opens Mind.
If it prints that Claude Code is not logged in, ask the user to run `claude auth login` in Terminal (they choose their claude.ai
account; Mind never uses API keys). Report any error message verbatim and stop – do not patch files.

## 3. Setup interview

All setup goes through Mind's own tool `~/Mind/bin/mind` (it acts as the owner). Below, `mind` means `~/Mind/bin/mind`.
Mind starts **empty**: only the user at the centre. You fill it together. Keep it light – about ten minutes. Ask one question at a
time, apply each answer right away, and tell the user to watch the Mind window: every answer appears on the map at once.

**A. Basics**

1. **Name** – "What's your name?" → `mind owner "<name>"`
2. **Language** – "Should Mind speak English or German?" → `mind lang en` or `mind lang de`

**B. Your map**

3. **Work** – "What are you working on right now? Name two to four areas or projects." For each:
   `mind add-child "<area>" --node owner` (the reply contains the new node id). These land on the first plane, *Work*.
4. **Life** – "And outside work – what matters to you? For example health, family, home, finances, a hobby." For each:
   `mind add-child "<area>" --node owner`, then `mind set-plane 2 --node <node-id>` (second plane, *Life*).
5. **One level deeper** – pick the area the user talked about most: "What are the two or three things going on in <area> right
   now?" → `mind add-child "<topic>" --node <area-id>`. For anything they call urgent or unclear:
   `mind add-open "<open point>" --node <node-id>`.
6. **What is this about** – for each main area write one sentence from what the user said:
   `mind set-summary "<one sentence>" --node <node-id>`. Never invent facts; if you do not know, leave it out.

**C. People**

7. **Friends** – "Name five or six people who matter to you – friends, family, close colleagues. For each: what do they do, and
   what are they up to right now?" For each person:
   `mind add-contact "<name>" --skill "<profession or what they are good at>" --degree <1-5> --now "<what they do right now>"`
   (degree: 1 close, 2 friends, 3 extended circle, 4 acquaintances, 5 business; default 2). They appear on the third plane,
   *Connections*. If two of them know each other, say that Mind can show such paths later; do not ask for more details now.

**D. Bots**

8. **Ground rules** – run `mind rules`, tell the user "These are the ground rules for all bots:" and summarise them in at most
   six very short bullet points (in the user's language – the stored rules start in English; if the user chose German,
   translate them once and store them with `mind set-rules`). Ask: "Keep them, or change something?" If they change something, write the full new rule list
   with `mind set-rules "<rule 1>\n<rule 2>\n…"`.
9. **First bots** – "Which one or two areas should get a bot that works on its own?" Recommend starting with one or two, not more.
   For each, ask which subscription to use (Claude: `claude:sonnet` is a good default, `claude:opus` or `claude:fable` are
   stronger, `claude:haiku` is fastest; ChatGPT: `codex`) → `mind set-model <node-id> claude:sonnet`
10. **Work folders** – "Should a bot work in a folder on your Mac, e.g. a code project or a documents folder?" →
    `mind reich <node-id> --dirs "~/path/one,~/path/two"`. A bot may do anything inside its own branch and its work folders and
    nothing outside (enforced by a sandbox).
11. **Private areas** – "Is any area private, so other bots must not see it?" → `mind reich <node-id> --private on`

**E. Connectors**

12. **Web** – tell the user: bots can search and read the web out of the box.
13. **Mail, calendar, documents** – "Should your bots be able to read your email, calendar or Google Drive?" Mind's Claude bots
    use the connectors of the user's own claude.ai account. If yes: ask them to open https://claude.ai/settings/connectors, connect
    Gmail, Google Calendar and/or Google Drive there, and tell you when done. You cannot do this for them – it is their login.
    Tell them: bots read through these connectors; emails are only drafted and never sent without an OK (ground rules).
    If they prefer to skip it now: fine, it can be added any time.
14. **Subscription check** – run `claude auth status`. If it is not logged in, ask the user to run `claude auth login` in
    Terminal. Without it no Claude bot can work.

Finish with `mind setup-done`, then `mind tree` and read the tree back to the user in one or two sentences.

## 4. Tour (do it together, about five minutes)

Mind lives from how it is used, so walk the user through it. One step at a time; wait until they say they did it.

1. **The map** – "You are at the centre, your areas are branches. Scroll to zoom, drag to move."
2. **Planes** – "Bottom left is the plane button. Click it: Work, Life, Connections – and an overview with everything."
3. **Talk to a bot** – "Go back to Work and click the area that has a bot. Write or dictate a first task, something small and
   real – for example: 'Collect what you need to know about this area and ask me the three most important questions.'"
4. **On OK** – "Every answer ends with 'On OK I will: …'. That is the bot's next step. Press OK and it continues; say something
   else and it changes course."
5. **Cockpit** – "Open the cockpit: everything that needs you is there – questions, blockers, waiting OKs. If you only look at
   one place per day, look here."
6. **People** – "On Connections, click one of your friends. The card shows what they are doing, what they need, who knows them,
   and one-click email / WhatsApp / call. Tell Mind when something changes."
7. **Rules** – "Top right, 'Rules': the ground rules for all bots and the regular update prompt. Change them whenever a bot does
   something you do not want – that is how Mind learns your way of working."

Close with three habits: (1) put new things into Mind the moment they come up, as a node or an open point; (2) give OKs in the
cockpit once or twice a day; (3) when a bot is wrong, correct its instruction, not just the answer.

## 5. Hand over

Tell the user:
- Mind is on the Desktop (`Mind.app`) and starts automatically after login.
- Their data stays on this Mac in `~/Mind/data`.
- To update: run the install command again – the code is replaced, the data stays.

Do not change anything else on the system. If something fails, show the exact error and the log `~/Mind/mind.log`.
