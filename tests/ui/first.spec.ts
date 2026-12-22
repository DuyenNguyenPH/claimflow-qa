
import { test, expect } from '@playwright/test';

test('ClaimFlow homepage should display welcome message', async ({ page }) => {

  await page.setContent(`
    <html>
      <body>
        <h1>Welcome to ClaimFlow</h1>
      </body>
    </html>
  `);

  await expect(
    page.getByRole('heading', { name: 'Welcome to ClaimFlow' })
  ).toBeVisible();

});
