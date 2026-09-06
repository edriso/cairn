import { expect, test } from '@playwright/test';

test.use({ timezoneId: 'UTC' });

test('walk the daily ritual: arrive, focus, breathe, release', async ({ page }) => {
  // The next suggested stone changes in the evening; exercise the morning ritual.
  await page.clock.setFixedTime(new Date('2026-09-06T09:00:00Z'));
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: /Good (morning|afternoon|evening)/ }),
  ).toBeVisible();

  // Arrive: set today's intention.
  await page.getByLabel("Today's intention").fill('write the report');
  await page.getByRole('button', { name: 'Set', exact: true }).click();

  // The next stone becomes a focus block.
  await expect(page.getByRole('button', { name: /Start a \d+-minute block/ })).toBeVisible();

  // Breathe: open the box pattern and see the orb running.
  await page.getByRole('link', { name: 'Breathe' }).click();
  await page.getByRole('button', { name: 'Start Box breathing' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText(/CYCLE 1/)).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();

  // Release: write a reflection and set it down.
  await page.getByRole('link', { name: 'Reflect' }).click();
  await page.getByLabel('Your reflection').fill('A steady day.');
  await page.getByRole('button', { name: 'Set it down' }).click();
  await expect(page.getByText('Earlier')).toBeVisible();
  await expect(page.getByText('A steady day.')).toBeVisible();
});

test('the pause interrupter records an urge ridden out', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByText('Noticed the pull.')).toBeVisible();
  await page.getByRole('button', { name: /good now/i }).click();

  // Back on Now, the stat row reflects the rep.
  await expect(page.getByText('urges ridden out')).toBeVisible();
});
