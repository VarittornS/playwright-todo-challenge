import { test, expect } from '@playwright/test';
import { BASE_URL } from './config';

test('Complete todo item', async ({ page }) => {
  await page.goto(BASE_URL);

  const todoText = 'COMPLETE TODO';

  // เพิ่ม task
  await page.fill('#new-task', todoText);
  await page.click('button.mdl-button');

  // หา task ใน incomplete list
  const todoItem = page.locator(
    `#incomplete-tasks li:has-text("${todoText}")`
  );

  // คลิกเลือก task
  await todoItem.locator('label').click();

  // ไปที่ tab Completed
  await page.click('a:has-text("Completed")');

  // ตรวจว่า task อยู่ใน Completed
  await expect(
    page.locator('#completed-tasks li', { hasText: todoText })
  ).toBeVisible();
});
