// tests/todo.spec.ts
import { test, expect } from '../fixtures/todo.fixtures';

test('should add a new todo item', async ({ todoPage }) => {
  await todoPage.addTodo('Master Playwright fixtures');
  await expect(todoPage.page.getByTestId('todo-title')).toHaveText('Master Playwright fixtures');
});