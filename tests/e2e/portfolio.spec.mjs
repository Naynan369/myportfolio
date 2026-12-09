import { expect, test } from '@playwright/test'

test('switches between English and translated Italian without exposing the key', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.translation-notice')).toHaveCount(0)

  await page.getByRole('button', { name: 'Italiano' }).click()
  await expect(page).toHaveURL('/it')
  await expect(page.locator('html')).toHaveAttribute('lang', 'it-x-mtfrom-en')
  await expect(page.getByText('IT Data Analysis Student & Software Developer')).toBeVisible()
  await expect(page.locator('.translation-notice img')).toBeVisible()
  await expect(page.locator('.contact-section .translation-notice')).toHaveCount(1)

  await page.getByRole('button', { name: 'IT Menu' }).click()
  await expect(page.getByRole('button', { name: 'Chiudi' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Vicino/i })).toHaveCount(0)

  const pageData = await page.locator('#__NEXT_DATA__').textContent()
  expect(pageData).not.toContain('ci-fixture-key')

  await page.getByRole('button', { name: 'Chiudi' }).click()
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page).toHaveURL('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.translation-notice')).toHaveCount(0)
})

test('translates the Evently case study and keeps its demo link', async ({ page }) => {
  await page.goto('/it/evently')
  await expect(page.locator('.detail-lead')).toContainText('IT Event discovery')
  await expect(page.getByRole('link', { name: 'IT Live demo' })).toHaveAttribute('href', 'https://evently-beige-omega.vercel.app/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'it-x-mtfrom-en')
  await expect(page.locator('.contact-section .translation-notice')).toHaveCount(1)
})

test('shows Pantry in the project list and its case study in both languages', async ({ page }) => {
  await page.goto('/')
  const card = page.locator('.project-card--food-delivery')
  await expect(card.getByRole('heading', { name: 'Pantry' })).toBeVisible()
  await card.getByRole('link', { name: 'View case study: Pantry' }).click()
  await expect(page).toHaveURL('/food-delivery')
  await expect(page.getByRole('heading', { name: 'Pantry', exact: true })).toBeVisible()
  await expect(page.locator('.detail-gallery img')).toHaveCount(2)
  await expect(page.getByRole('link', { name: 'Request a walkthrough' })).toHaveAttribute('href', 'mailto:samuel.zewge@icloud.com?subject=Pantry%20project%20walkthrough')

  await page.goto('/it/food-delivery')
  await expect(page.getByRole('heading', { name: 'Pantry', exact: true })).toBeVisible()
  await expect(page.locator('.detail-lead')).toContainText('IT A historical product catalog')
  await expect(page.getByRole('link', { name: 'IT Request a walkthrough' })).toBeVisible()
})

test('links the Ecommerce revenue views and exposes report figures', async ({ page }) => {
  await page.goto('/Ecommerce')
  const dashboard = page.getByRole('region', { name: 'E-commerce analysis dashboard' })
  await expect(dashboard.getByText('£19,014,210', { exact: true })).toBeVisible()
  await dashboard.getByRole('button', { name: '2011-12: £432,719, Partial month' }).click()
  await expect(dashboard.getByText('£432,719', { exact: true })).toBeVisible()
  await dashboard.getByRole('button', { name: 'Reset selections' }).click()
  await dashboard.getByRole('button', { name: 'Lost Customers → Lost Customers: 1,722' }).click()
  await expect(dashboard.getByText('£676,280', { exact: true })).toBeVisible()
  await expect(dashboard.getByRole('link', { name: 'Report figures (PDF)' }))
    .toHaveAttribute('href', '/assets/projects/retail-report-figures.pdf')
})

test('opens the JWST study, keeps evidence accessible and translates the case study', async ({ page }) => {
  await page.goto('/')
  const card = page.locator('.project-card--jwst-analysis')
  await expect(card.getByRole('heading', { name: 'JWST Galaxy Recovery', exact: true })).toBeVisible()
  await card.getByRole('link', { name: 'View case study: JWST Galaxy Recovery' }).click()
  await expect(page).toHaveURL('/jwst-analysis')
  await expect(page.getByRole('heading', { name: 'JWST Galaxy Recovery', exact: true })).toBeVisible()
  await expect(page.locator('.detail-proof')).toContainText('120/120')
  await expect(page.locator('.detail-proof')).toContainText('118/120')
  await expect(page.locator('.detail-proof')).toContainText('neither a processing bias nor agreement')
  await expect(page.locator('.detail-access-note')).toContainText('Source code and notebooks are private')
  await expect(page.getByRole('link', { name: 'View code', exact: true })).toHaveAttribute('href', 'https://github.com/Naynan369/jwst_image_analysis')
  await expect(page.getByRole('link', { name: 'View code', exact: true })).toHaveAttribute('target', '_blank')
  await expect(page.getByRole('link', { name: 'View results chart' })).toHaveAttribute('href', '/assets/projects/jwst-recovery-comparison.png')
  await expect(page.getByRole('link', { name: 'Results table (CSV)' })).toHaveAttribute('href', '/assets/projects/jwst-recovery-counts.csv')
  await expect(page.locator('.detail-gallery img')).toHaveCount(1)

  const results = await page.request.get('/assets/projects/jwst-recovery-counts.csv')
  expect(results.ok()).toBeTruthy()
  expect((await results.text()).trim().split('\n')).toHaveLength(7)

  await page.goto('/it/jwst-analysis')
  await expect(page.locator('.detail-lead')).toContainText('IT A study with 120 trials')
  await expect(page.getByRole('link', { name: 'IT View code', exact: true })).toHaveAttribute('href', 'https://github.com/Naynan369/jwst_image_analysis')
  await expect(page.getByRole('link', { name: 'IT View results chart' })).toHaveAttribute('href', '/assets/projects/jwst-recovery-comparison.png')
  await expect(page.locator('.detail-proof')).toContainText('118/120')
  await expect(page.locator('html')).toHaveAttribute('lang', 'it-x-mtfrom-en')

  await page.goto('/resume')
  await expect(page.locator('.resume-projects').getByRole('link', { name: 'JWST Galaxy Recovery' })).toHaveAttribute('href', '/jwst-analysis')
})

test('offers both role-specific CVs on each homepage and both languages on the résumé', async ({ page }) => {
  for (const [prefix, suffix] of [['', ''], ['/it', '_IT']]) {
    await page.goto(prefix || '/')
    const homeDownloads = page.locator('.hero-actions a[download]')
    await expect(homeDownloads).toHaveCount(2)
    for (const role of ['Frontend_Developer', 'Data_Analyst']) {
      const currentPdf = `/Samuel_Tadesse_${role}_CV${suffix}.pdf`
      await expect(page.locator(`.hero-actions a[download][href="${currentPdf}"]`)).toHaveCount(1)
    }
    await page.goto(`${prefix}/resume`)
    const groups = page.locator('.resume-download-group')
    await expect(groups).toHaveCount(2)
    for (const [index, role] of ['Frontend_Developer', 'Data_Analyst'].entries()) {
      const links = groups.nth(index).locator('a[download]')
      await expect(links).toHaveCount(2)
      await expect(links.first()).toHaveAttribute('hreflang', prefix ? 'it' : 'en')
      for (const [language, ending] of [['en', ''], ['it', '_IT']]) {
        const path = `/Samuel_Tadesse_${role}_CV${ending}.pdf`
        await expect(groups.nth(index).locator(`a[hreflang="${language}"]`)).toHaveAttribute('href', path)
        const pdf = await page.request.get(path)
        expect(pdf.ok()).toBeTruthy()
        expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-')
      }
    }
  }
})
