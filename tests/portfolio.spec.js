import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('navigation and project details work with keyboard and touch', async ({ page, isMobile }) => {
  if (isMobile) await page.getByRole('button', { name: 'Open navigation' }).tap()
  await page.getByRole('navigation').getByText('Projects').click()
  await expect(page).toHaveURL(/#Projects$/)
  if (isMobile) await expect(page.getByRole('navigation')).toBeHidden()

  for (const name of ['Wanderlust', 'Weather Predictor']) {
    const project = page.getByRole('button', { name })
    await project.click()
    const dialog = page.getByRole('dialog', { name })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('img')).toHaveJSProperty('complete', true)
    await expect(dialog.getByRole('link')).toHaveAttribute('href', /^https:\/\//)
    if (isMobile) await dialog.getByRole('button', { name: 'Close dialog' }).tap()
    else await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(project).toBeFocused()
  }
})

test('theme persists and the resume opens and downloads as a PDF', async ({ page }) => {
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const pdf = await page.getByRole('link', { name: 'Resume', exact: true }).getAttribute('href')
  const response = await page.request.get(pdf)
  expect(response.ok()).toBe(true)
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download resume' }).click()
  expect((await download).suggestedFilename()).toMatch(/\.pdf$/)
})

test('the game starts, scores, pauses and closes', async ({ page, isMobile }) => {
  await page.getByRole('button', { name: 'Play Snake' }).click()
  const game = page.getByRole('dialog', { name: 'Snake' })
  if (isMobile) await game.getByRole('button', { name: 'Turn right' }).tap()
  else await page.keyboard.press('Space')
  await expect(game.getByText('Score 01')).toBeVisible()
  await game.getByRole('button', { name: 'Pause' }).click()
  await expect(game.getByText('Paused')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(game).toBeHidden()
})

test('contact form validates, retains a failed message and clears it on success', async ({
  page,
}) => {
  let attempts = 0
  await page.route('https://formspree.io/**', async (route) => {
    attempts++
    await route.fulfill({
      status: attempts === 1 ? 503 : 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { ok: attempts > 1 },
    })
  })
  const send = page.getByRole('button', { name: 'Send message' })
  const message = page.getByRole('textbox', { name: 'Message' })
  await send.click()
  expect(attempts).toBe(0)
  await page.getByRole('textbox', { name: 'Name' }).fill('Test visitor')
  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com')
  await message.fill('Portfolio test')
  await send.click()
  await expect(page.getByText(/Couldn’t send/)).toBeVisible()
  await expect(message).toHaveValue('Portfolio test')
  await send.click()
  await expect(page.getByText(/Your message was sent/)).toBeVisible()
  await expect(message).toHaveValue('')
  expect(attempts).toBe(2)
})
