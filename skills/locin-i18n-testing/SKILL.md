---
name: locin-i18n-testing
description: Test local i18next JSON files before release. Use LocIn to find missing keys, empty translations and changed interpolation placeholders across locales.
---

# Test translation files

Run `locin validate` locally. No running app or LocIn account is needed. Keep the raw JSON report private because it can contain source and translated strings. Change files only if asked.

From the package root, check `sourceLanguage` and `localeOutputPath` in `.locin-cli.json`. The defaults are `en` and `locales/en/translation.json`. The CLI checks one source file against files of the same name in sibling locale folders, such as `locales/de/translation.json`. For flat files like `en.json` and `de.json`, copy them into that layout in a temporary folder with an empty `package.json` containing `{}`. Test each namespace separately and map results back to the original paths.

Use the installed CLI or this pinned fallback with Node.js 20 or later. Replace `de` with the requested locale codes, separated by commas.

```sh
npx --yes locinai@1.6.1 validate --languages de --ci
```

Read `data.languages` and `data.issues` even on exit 3. Without a report, give the setup error. If the source key count is zero or a requested locale was skipped, mark the test incomplete. Exit 0 can include warnings.

For example, compare these three keys.

| Key | English | German | Result |
| --- | --- | --- | --- |
| cart.title | Cart | absent | `missing_key` |
| cart.save | Save | spaces only | `empty_value` |
| cart.hello | Welcome {{name}} | Willkommen {{user}} | `placeholder_mismatch` for missing {{name}} and unexpected {{user}} |

This gives three errors and one warning. Coverage measures key presence. Restoring only `cart.title` gives 100% coverage and still exits 3.

Report the file, locale and key for each error. Group warnings separately. Version 1.6.1 compares distinct simple names like `{{name}}`. Check repeated or formatted placeholders and ICU messages separately. A placeholder added to a string with none in the source can also go undetected. After any requested fixes, rerun the same command.
