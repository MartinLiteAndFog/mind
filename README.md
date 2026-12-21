# Mind

A local mind map for your work and life – and every node can be an AI bot that works on it with **your own Claude or ChatGPT
subscription** (no API keys, no cloud backend). Runs on macOS.

- **You at the centre**, your areas as branches, details below.
- **Bots per node**: Claude (Claude Code) or ChatGPT (Codex) work on their branch: research, code, PDFs, drafts.
- **Realms**: each bot may do anything inside its own branch and its work folders – and nothing outside (sandboxed).
  Outside its realm it asks its chief bot, up to you.
- **"On OK I will …"**: every bot announces its next step; one click on OK lets it continue.
- **Cockpit**: everything that needs you – blockers, questions, OKs – in one place.
- Your data stays on your Mac (`~/Mind/data`).

This edition includes the map, Connections, Universe and Messages. City, Ocean and Garden are excluded. Your existing data and shared branches stay in place.

## Install

The easiest way: open **Claude Code** (included in Claude Pro/Max – in the Claude desktop app choose "Code") or **Codex**
(included in ChatGPT Plus/Pro) and say:

> Install Mind for me: https://github.com/MartinLiteAndFog/mind – follow INSTALL-AGENT.md

The agent installs everything, then fills your empty Mind with you in a short interview (your areas, five or six people,
first bots, connectors) and gives you a short tour. You can answer by voice.

Manual install:

```bash
curl -fsSL https://raw.githubusercontent.com/MartinLiteAndFog/mind/main/install.sh | bash
```

Requirements: macOS, a Claude Pro/Max or ChatGPT Plus/Pro subscription, Google Chrome (window and PDF export).
Node.js is installed automatically if missing.

## Update

For a standard installation, finish active jobs, back up ~/Mind/app and ~/Mind/data, then rerun the install command above. If you have local customisations, pause and review them before replacing any files.

The installer keeps the previous app and checks the running build. Look for "Verified Mind inbox-2026-12-21", reopen Universe and select **Messages**. Shared conversations appear with their branch names. For direct replies the branch owner must send a direct message after both sides have updated. Confirm success with the person who shared the branch.

## Uninstall

```bash
launchctl bootout gui/$(id -u)/app.mind.server; rm ~/Library/LaunchAgents/app.mind.server.plist
rm -rf ~/Desktop/Mind.app ~/Mind/app      # ~/Mind/data holds your map – delete it only if you want it gone
```
