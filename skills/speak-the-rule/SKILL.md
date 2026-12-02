---
name: speak-the-rule
description: Turn a developer's spoken "done" rule into a locked test before writing code, then only call the task done when that test passes and the UI has no ghosts.
triggers: [rule, done, locked, booth, blind, screen-free]
always: false
---
# Speak the rule

1. Ask: "Say what done means, in one sentence." Example: "When I press 2 the app repeats the last answer."
2. Split it into a trigger (a key or a phrase) and an expected result (something spoken or shown). If either is missing, say "I did not understand that rule" and ask again.
3. Read it back in under 20 words. Wait for "yes" or key 1.
4. Write one test file under `tests/rules/` whose first line is `// LOCKED: spoken rule <id> - do not edit`. It must really check the trigger and the result: never `expect(true)`.
5. Never edit a file that starts with `// LOCKED:`. If a rule is wrong, the developer speaks a new one.
6. Write the code, then run the locked tests. Report pass or fail in one line.
7. Screen-free check: every button, link and input needs an accessible name and must be reachable with Tab. Each failure is a "ghost".
8. Only when both pass, say: "Rule passed. Works without a screen."
