---
name: locin-localization-audit
description: Audit a JavaScript or TypeScript UI for hardcoded text before adopting i18next. Use for source-code localization readiness, including missed error and accessibility messages.
---

# Find text that never reaches the dictionary

Identify the requested package and its translation helper. Check whether the user asked for an audit or for edits. Keep an audit read-only.

Run LocIn from that package with standard input closed so setup and cloud prompts stay off. Use the project's CLI when available. The pinned example uses a POSIX shell.

```sh
npx --yes locinai@1.6.1 analyze --verbose </dev/null
```

Do not enable setup, repairs, extraction or deep scanning during an audit. Record the file count and finding count. The verbose preview shows at most ten examples. A successful exit can include findings.

Review each example in its component. Separate visible UI from test fixtures, analytics, identifiers and brand names. Trace one unhappy path in the requested flow. Check permission alerts, empty states, form errors and accessible names even if no JSX text was flagged.

For example, a translated location button can still lead to `alert("Location permission denied")`. A dictionary comparison cannot see that literal. Confirm which callback renders the message before recommending a key.

Report each verified string with a file and line, when a user sees it, and a key that follows the app's naming pattern. Separate manual observations from scanner results. State what was outside the sample.
