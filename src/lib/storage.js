/** Read and validate external-cluster data without allowing storage errors to break the UI. */
export function readJson(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error(`Unable to read ${key} from localStorage`, error);
    return null;
  }
}

/** Return a normalized session, or null when the external session is invalid. */
export function getSession() {
  const value = readJson('session');
  return value && typeof value.username === 'string' && ['admin', 'user'].includes(value.role)
    ? { username: value.username, role: value.role, avatar: typeof value.avatar === 'string' ? value.avatar : value.role === 'admin' ? '👑' : '📚' }
    : null;
}

/** Return the latest valid posts in descending creation order. */
export function getLatestPosts(count = 3) {
  const posts = readJson('posts');
  if (!Array.isArray(posts)) return [];
  return posts
    .filter((post) => post && typeof post.id === 'string' && typeof post.title === 'string' && !Number.isNaN(Date.parse(post.createdAt)))
    .slice()
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, count);
}
