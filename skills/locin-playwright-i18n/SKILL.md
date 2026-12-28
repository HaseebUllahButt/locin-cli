---
name: locin-playwright-i18n
description: Turn a reproduced localization bug into a Playwright regression test. Use when adding a browser assertion to an existing test suite for a locale switch, English fallback or clipped label.
---

# Turn a layout finding into a regression test

Start from a confirmed failing route, locale, viewport and control. Read the existing Playwright config and test conventions. Use a local test app and sample data. If the user asked for a test plan only, leave the suite untouched.

Use the project's language switch, wait for the translated control and verify its text before measuring. This example targets the LocIn demo at `test/fixtures/check-app` with the server as the Playwright base URL. Adapt the selector and expected text to the app.

```ts
test('German save label fits the button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 540 })
  await page.goto('/?lng=de')
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  const save = page.getByRole('button', { name: 'Änderungen speichern', exact: true })
  await expect(save).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await expect.poll(() => save.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
})
```

Use the runner's existing `test` and `expect` imports. The width assertion covers horizontal overflow in a simple single-line control. If a nested span owns the clipping, measure that span. Check the last visible character or an approved screenshot for overlays, padding loss and intentional ellipses.

Run the focused test against the original bug and a fitting control. Confirm the assertion fails for the intended reason. After an authorized fix, rerun both locales at the same width. Report the test path, command and actual results. Never update a visual baseline solely to pass.
