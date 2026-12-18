import { test, expect } from './fixtures';

test.describe('Вхід до системи', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('успішний вхід стандартного користувача', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.loginAs('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('заблокований користувач бачить повідомлення про помилку', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.loginAs('locked_out_user', 'secret_sauce');
    await expect(loginPage.error).toContainText('Sorry, this user has been locked out.');
  });
});