import { describe, it, expect } from 'vitest';
import { $fetch, setup } from '@nuxt/test-utils/e2e';

describe('user page', async () => {
  await setup({});

  it('displays the page heading', async () => {
    const html = await $fetch('/user/1');
    expect(html).toContain('User Todo');
  });

  it('displays filter checkboxes', async () => {
    const html = await $fetch('/user/1');
    expect(html).toContain('Show all');
    expect(html).toContain('Show completed');
    expect(html).toContain('Show pending');
  });

  it('displays the limit dropdown with options', async () => {
    const html = await $fetch('/user/1');
    expect(html).toContain('Limit');
    expect(html).toContain('3 items');
    expect(html).toContain('5 items');
    expect(html).toContain('10 items');
  });

  it('renders todo items with title and status', async () => {
    const html = await $fetch('/user/1');
    expect(html).toContain('Status:');
    expect(html).toMatch(/Status:\s*(Completed|Pending)/);
  });

  it('limits the number of displayed todos to 10 by default', async () => {
    const html = await $fetch<string>('/user/1');
    const todoCount = (html.match(/class="todo-item"/g) || []).length;
    expect(todoCount).toBeLessThanOrEqual(10);
    expect(todoCount).toBeGreaterThan(0);
  });

  it('fetches todos from the external API', async () => {
    const res = await globalThis.fetch('https://jsonplaceholder.typicode.com/users/1/todos');
    const todos = await res.json();
    expect(Array.isArray(todos)).toBe(true);
    expect(todos.length).toBeGreaterThan(0);
  });

  it('each todo has required fields', async () => {
    const res = await globalThis.fetch('https://jsonplaceholder.typicode.com/users/1/todos');
    const todos = await res.json();
    const todo = todos[0];
    expect(todo).toHaveProperty('id');
    expect(todo).toHaveProperty('title');
    expect(todo).toHaveProperty('completed');
  });

  it('works for different user IDs', async () => {
    const html = await $fetch('/user/3');
    expect(html).toContain('User Todo');
    expect(html).toContain('Status:');
  });
});
