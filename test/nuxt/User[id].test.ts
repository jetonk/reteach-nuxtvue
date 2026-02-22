import { it, expect, vi, beforeEach } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import UserPage from '~/pages/user/[id].vue';

const mockTodos = [
  { userId: 1, id: 1, title: 'Buy groceries', completed: false },
  { userId: 1, id: 2, title: 'Walk the dog', completed: true },
  { userId: 1, id: 3, title: 'Read a book', completed: false },
];

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTodos),
    })
  ));
});

it('renders the page with todo items', async () => {
  const component = await mountSuspended(UserPage, { route: '/user/1' });
  expect(component.text()).toContain('User Todo');
  expect(component.findAll('.todo-item').length).toBe(3);
});

it('displays filter controls and limit dropdown', async () => {
  const component = await mountSuspended(UserPage, { route: '/user/1' });
  expect(component.find('#all').exists()).toBe(true);
  expect(component.find('#completed').exists()).toBe(true);
  expect(component.find('#pending').exists()).toBe(true);
  expect(component.find('#limit').exists()).toBe(true);
});

it('shows correct status text for each todo', async () => {
  const component = await mountSuspended(UserPage, { route: '/user/1' });
  const items = component.findAll('.todo-item');
  expect(items[0].text()).toContain('Pending');
  expect(items[1].text()).toContain('Completed');
});

it('toggles todo status when checkbox is clicked', async () => {
  const component = await mountSuspended(UserPage, { route: '/user/1' });
  const firstItem = component.findAll('.todo-item')[0];
  expect(firstItem.text()).toContain('Pending');

  const checkbox = firstItem.find('input[type="checkbox"]');
  await checkbox.setValue(true);

  expect(firstItem.text()).toContain('Completed');
});
