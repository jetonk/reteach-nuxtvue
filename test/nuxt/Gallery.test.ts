import { it, expect } from 'vitest';
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime';
import { flushPromises } from '@vue/test-utils';
import GalleryPage from '~/pages/gallery.vue';

const mockGalleryData = {
  images: [
    { userId: 1, id: 1, picture: 'https://picsum.photos/id/1/200/300', userName: 'John Doe' },
    { userId: 1, id: 2, picture: 'https://picsum.photos/id/2/200/300', userName: 'John Doe' },
    { userId: 2, id: 3, picture: 'https://picsum.photos/id/3/200/300', userName: 'Jane Smith' },
  ],
  userStats: {
    1: { id: 1, albums: [{ id: 1 }], posts: [{ id: 1 }, { id: 2 }], comments: [{ id: 1 }] },
    2: { id: 2, albums: [], posts: [{ id: 3 }], comments: [] },
  },
};

registerEndpoint('/api/gallery', () => mockGalleryData);

async function mountGallery() {
  const component = await mountSuspended(GalleryPage, { route: '/gallery' });
  await flushPromises();
  return component;
}

it('renders the gallery heading and user sections', async () => {
  const component = await mountGallery();
  expect(component.text()).toContain('Gallery');
  expect(component.text()).toContain('John Doe');
  expect(component.text()).toContain('Jane Smith');
});

it('displays user stats counts', async () => {
  const component = await mountGallery();
  expect(component.text()).toContain('Albums:');
  expect(component.text()).toContain('Posts:');
  expect(component.text()).toContain('Comments:');
});

it('renders images with lazy loading', async () => {
  const component = await mountGallery();
  const images = component.findAll('.photo');
  expect(images.length).toBe(3);
  expect(images[0].attributes('loading')).toBe('lazy');
});
