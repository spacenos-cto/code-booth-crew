# Code Booth: Kiro Crew app

The [Code Booth](https://github.com/spacenos-cto/code-booth) loop as a Kiro Crew app: a keypad-first page, a **booth-operator** agent and a **speak-the-rule** skill.

**Speak the rule. The rule decides.**
1. **Key 8:** type or dictate your "done" rule.
2. **Key 1:** lock it. The operator writes a locked test it is never allowed to edit.
3. **Key 3:** build. The task is done only when the locked rules pass and the screen-free check finds no ghosts (controls with no name or no keyboard reach).

Every reply is 20 words or fewer. The page speaks its own prompts (Web Speech) and works keyboard-only.

## Install

```bash
kirocrew app install https://github.com/spacenos-cto/code-booth-crew.git --ref main
```

Or in the Crew dashboard: **Apps → Discover → install from a local folder**, then pick this folder (the one with `app.json`).

## Layout

```
app.json                      manifest
agents/booth-operator.json    the operator agent (@kirocrew-core tools)
skills/speak-the-rule/        the rule → locked test → screen-free workflow
ui/src/App.tsx                keypad page (React; React and the SDK come from the Crew host)
ui/dist/index.mjs             built UI (committed, as Crew requires)
validate.mjs                  checks app.json against the documented manifest rules
```

Rebuild the UI with `cd ui && npm install && npm run build`. Check the manifest with `node validate.mjs`.

**Status (honest):** the manifest passes the documented rules and the UI builds. It has not yet been run inside a Crew install (Crew is built from source).

Part of Code Booth for Kiroween 2026. MIT licence.
