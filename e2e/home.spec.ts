import { test, expect } from '@playwright/test'

test('game canvas is rendered', async ({ page }) => {
  await page.goto('/')

  const canvas = page.locator('canvas')
  await expect(canvas).toBeAttached()
})
