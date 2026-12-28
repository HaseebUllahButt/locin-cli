---
name: locin-pseudo-localization
description: Generate longer accented strings and a simulated right-to-left locale from i18next JSON to stress-test a screen before translations exist.
---

# Stress-test a source locale

Find the source language and JSON layout first. Use an existing project installation of LocIn or the pinned example below. Work in a fresh directory for the output. Never overwrite a translator's files.

From the project root, adapt the source language and path.

```sh
out=$(mktemp -d) && echo "$out" &&
npx --yes locinai@1.6.1 pseudo --source en --file locales/en/translation.json --expand 0.4 --rtl --out "$out"
```

For a namespace directory the command reads its sibling JSON files too. For a flat layout such as `en.json`, use that file directly. Check the output list for skipped files. Compare key paths, placeholders, tags and plural branches with the source. Never commit the generated samples by default.

Use the generated files only in a development preview that supports the test codes. If the app does not load them, report the output paths and stop before changing app configuration unless the user requested integration.

- With `en-XA`, look for a missing closing bracket on narrow controls and plain text surrounded by accented labels. Verify suspected hardcoded text against the source.
- With `ar-XB`, check the document direction, navigation order, number placement and directional icons. The sample uses direction controls. It cannot verify Arabic wording or fonts.

Report which files were generated separately from which screens rendered. Describe one concrete issue per affected control with its width and locale.
