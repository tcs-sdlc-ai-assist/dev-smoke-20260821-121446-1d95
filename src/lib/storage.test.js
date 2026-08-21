import { describe, expect, it, vi } from 'vitest';
import { getLatestPosts, getSession, readJson } from './storage.js';

describe('storage contracts', () => {
  it('normalizes a valid session with a role avatar fallback', () => { window.localStorage.setItem('session', JSON.stringify({ username: 'alice', role: 'admin' })); expect(getSession()).toEqual({ username: 'alice', role: 'admin', avatar: '👑' }); });
  it('fails closed for malformed sessions and storage JSON', () => { window.localStorage.setItem('session', '{bad'); expect(getSession()).toBeNull(); });
  it('sorts valid posts newest first and limits the preview', () => { window.localStorage.setItem('posts', JSON.stringify([{ id: 'one', title: 'Old', createdAt: '2024-01-01T00:00:00Z' }, { id: 'two', title: 'New', createdAt: '2024-02-01T00:00:00Z' }, { id: 'bad', title: 'Bad', createdAt: 'never' }, { id: 'three', title: 'Newest', createdAt: '2024-03-01T00:00:00Z' }, { id: 'four', title: 'Extra', createdAt: '2024-04-01T00:00:00Z' }])); expect(getLatestPosts().map((post) => post.id)).toEqual(['four', 'three', 'two']); });
  it('returns null when localStorage access throws', () => { const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); }); expect(readJson('posts')).toBeNull(); spy.mockRestore(); });
});
