import { test, expect } from '@playwright/test';

test.describe('Базовые тесты для getByText()', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://osstep.github.io/locator_getbytext');
  });

  // Задание 1: Найди параграф с точным текстом "Это обычный параграф текста для поиска"
  // Проверь что элемент видим на странице
  test('Найти элемент по точному тексту', async ({ page }) => {
    const paragraph = page.getByText('Это обычный параграф текста для поиска');
    await expect(paragraph).toBeVisible();
  });

  // Задание 2: Найди span-элемент с текстом "Текст внутри span"
  // Проверь что элемент существует
  test('Найти span по тексту', async ({ page }) => {
    const spanElement = page.getByText('Текст внутри span');
    await expect(spanElement).toBeVisible();
  });
});

test.describe('Поиск по частичному совпадению', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://osstep.github.io/locator_getbytext');
  });

  // Задание 1: Найди элемент содержащий подстроку "важную информацию"
  // Проверь что элемент имеет класс partial-match
  test('Найти по частичному совпадению', async ({ page }) => {
    const partialText = page.locator('p.partial-match', { hasText: 'важную информацию' });
    await expect(partialText).toBeVisible();
    await expect(partialText).toHaveClass('partial-match');
  });

  // Задание 2: Найди элемент списка содержащий слово "Специальный"
  // Проверь что это действительно элемент списка (li)
  test('Найти элемент списка по части текста', async ({ page }) => {
    const listItem = page.getByText('Специальный элемент');
    await expect(listItem).toBeVisible();
  });
});
