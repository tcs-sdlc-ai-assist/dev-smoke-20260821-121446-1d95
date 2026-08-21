import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

const renderAt = (path) => { window.history.pushState({}, '', path); return render(<App />); };
describe('public landing and navigation', () => {
  it('renders the logged-out landing page and fallback preview', () => { renderAt('/'); expect(screen.getByRole('heading', { name: /read, share/i })).toBeInTheDocument(); expect(screen.getByText('No posts available.')).toBeInTheDocument(); expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument(); });
  it('shows member navigation and user avatar for a user session', () => { window.localStorage.setItem('session', JSON.stringify({ username: 'bob', role: 'user', avatar: '📚' })); renderAt('/'); expect(screen.getByRole('link', { name: 'My space' })).toBeInTheDocument(); expect(screen.queryByRole('link', { name: 'Admin' })).not.toBeInTheDocument(); expect(screen.getByLabelText('user account')).toHaveTextContent('bob'); });
  it('shows an admin link and ordered post preview for an admin', () => { window.localStorage.setItem('session', JSON.stringify({ username: 'alice', role: 'admin' })); window.localStorage.setItem('posts', JSON.stringify([{ id: 'old', title: 'Older note', createdAt: '2024-01-01T00:00:00Z', author: { username: 'bob', role: 'user' } }, { id: 'new', title: 'New note', createdAt: '2024-02-01T00:00:00Z', author: { username: 'alice', role: 'admin' } }])); renderAt('/'); expect(screen.getByRole('link', { name: 'Admin' })).toBeInTheDocument(); expect(screen.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('New note'); });
  it('redirects a logged-out visitor from a protected member route', () => { renderAt('/member'); expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument(); });
  it('redirects a regular user from the admin route', () => { window.localStorage.setItem('session', JSON.stringify({ username: 'bob', role: 'user' })); renderAt('/admin'); expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument(); });
  it('allows an admin into the protected admin route', () => { window.localStorage.setItem('session', JSON.stringify({ username: 'alice', role: 'admin' })); renderAt('/admin'); expect(screen.getByRole('heading', { name: 'Admin' })).toBeInTheDocument(); });
});
