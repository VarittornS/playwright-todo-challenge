import { test, expect } from '@playwright/test';

const URL = 'https://abhigyank.github.io/To-Do-List/';

test('Add todo item from any tab', async ({ page }) => {
  await page.goto(`${URL}#completed`);

  const todoText = 'ADD FROM ANY TAB';

  await page.fill('#new-task', todoText);
  await page.click('button.mdl-button');

  await expect(
    page.locator('#incomplete-tasks li', { hasText: todoText })
  ).toBeVisible();
});
