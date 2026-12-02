// fixtures/todo.fixture.ts
import { test as base, Page } from '@playwright/test';

// Simple Page Object Model
class TodoPage {
  constructor(public readonly page: Page) {}

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  async addTodo(text: string) {
    await this.page.getByPlaceholder('What needs to be done?').fill(text);
    await this.page.keyboard.press('Enter');
  }
}

// Declare custom fixture types
type MyFixtures = {
  todoPage: TodoPage;
};

// Extend base test
export const test = base.extend<MyFixtures>({
  todoPage: async ({ page }, use) => {
    // 1. Setup: Create and navigate
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    // 2. Hand control over to the test
    await use(todoPage);

    // 3. Teardown (runs automatically after the test finishes)
    await todoPage.page.evaluate(() => localStorage.clear());
  },
});

export { expect } from '@playwright/test';