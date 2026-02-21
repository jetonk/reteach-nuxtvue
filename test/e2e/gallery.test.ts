import { describe, it, expect } from 'vitest';
import { $fetch, setup } from '@nuxt/test-utils/e2e';

describe('gallery page', async () => {
  await setup({});

  it('displays the gallery heading', async () => {
    const html = await $fetch('/gallery');
    expect(html).toContain('Gallery');
  });

  it('displays at least one image', async () => {
    const html = await $fetch('/gallery');
    expect(html).toContain('<img');
  });

  it('images have loading="lazy" attribute', async () => {
    const html = await $fetch('/gallery');
    expect(html).toContain('loading="lazy"');
  });

  it('displays user names from gallery data', async () => {
    const html = await $fetch('/gallery');
    expect(html).toMatch(/Albums:\s*\d+/);
    expect(html).toMatch(/Posts:\s*\d+/);
    expect(html).toMatch(/Comments:\s*\d+/);
  });

  it('displays "Show more" button for paginated photos', async () => {
    const html = await $fetch('/gallery');
    expect(html).toContain('Show more');
    expect(html).toContain('remaining)');
  });

  it('the /api/gallery endpoint returns images and user stats', async () => {
    const data = await $fetch<{ images: any[]; userStats: Record<string, any> }>('/api/gallery');
    expect(data).toHaveProperty('images');
    expect(data).toHaveProperty('userStats');
    expect(Array.isArray(data.images)).toBe(true);
    expect(data.images.length).toBeGreaterThan(0);
  });

  it('each image entry has required fields', async () => {
    const data = await $fetch<{ images: any[] }>('/api/gallery');
    const img = data.images[0];
    expect(img).toHaveProperty('userId');
    expect(img).toHaveProperty('picture');
    expect(img).toHaveProperty('id');
    expect(img).toHaveProperty('userName');
  });

  it('user stats contain albums, posts, and comments', async () => {
    const data = await $fetch<{ userStats: Record<string, any> }>('/api/gallery');
    const firstUserId = Object.keys(data.userStats)[0];
    const stats = data.userStats[firstUserId];
    expect(Array.isArray(stats.albums)).toBe(true);
    expect(Array.isArray(stats.posts)).toBe(true);
    expect(Array.isArray(stats.comments)).toBe(true);
  });
});
