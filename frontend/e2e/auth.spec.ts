import { expect, test } from '@playwright/test';

test('auth smoke test', async ({ page }) => {
  const email = `testuser-${crypto.randomUUID()}@example.com`;
  const password = 'TestPassword1234';

  // Register a user
  await page.goto('/auth/register');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByLabel('Name').fill('Test User');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page).toHaveURL('/auth/login');

  // Log in
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL('/');

  // Verify that the session survives a reload, then log out
  await page.reload();
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page).toHaveURL('/auth/login');

  // Verify that a signed-out user is redirected to login
  await page.goto('/');
  await expect(page).toHaveURL('/auth/login');
});
