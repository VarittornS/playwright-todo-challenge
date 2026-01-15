import { test, expect } from '@playwright/test';
import { BASE_URL } from './config';

test('Delete todo item (not completed)', async ({ page }) => {
  await page.goto(BASE_URL);

  const todoText = 'DELETE NOT COMPLETE';

  // เพิ่ม task
  await page.fill('#new-task', todoText);
  await page.click('button.mdl-button');

  // กด Delete
  await page.click(
    `#incomplete-tasks li:has-text("${todoText}") button:has-text("Delete")`
  );

  // ตรวจว่าหายจาก To-Do list
  await expect(
    page.locator('#incomplete-tasks li', { hasText: todoText })
  ).toHaveCount(0);
});

test('Delete completed todo item', async ({ page }) => {
  await page.goto(BASE_URL);

  const todoText = 'DELETE COMPLETE';

  // เพิ่ม task
  await page.fill('#new-task', todoText);
  await page.click('button.mdl-button');

  // ทำให้ complete
  const todoItem = page.locator(
    `#incomplete-tasks li:has-text("${todoText}")`
  );
  await todoItem.locator('label').click();

  // ไป tab Completed
  await page.click('a:has-text("Completed")');

  // กด Delete ใน Completed
  await page.click(
    `#completed-tasks li:has-text("${todoText}") button:has-text("Delete")`
  );

  // ตรวจว่าหายจริง
  await expect(
    page.locator('#completed-tasks li', { hasText: todoText })
  ).toHaveCount(0);
});
