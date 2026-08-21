# PageTurner — Public Landing & Navigation

A static React SPA implementing the supplied Public Landing & Navigation LLD. It provides a responsive public landing page, latest-post preview, role-aware navbar, and client-side guards for member and administrator routes.

## Scope

The cluster consumes the sibling contracts below through browser `localStorage` and does not implement authentication, post CRUD, or user administration.

- `session`: `{ "username": "alice", "role": "admin" | "user", "avatar": "👑" | "📚" }`
- `posts`: array of `{ "id", "title", "createdAt", "author" }`; previews are sorted newest-first and limited to three.

Invalid JSON, missing fields, blocked storage, and missing posts fail safely. Invalid sessions are treated as logged out and post previews show **No posts available**.

## Routes

| Route | Access |
| --- | --- |
| `/` | Public landing page |
| `/login` | Public sibling-cluster placeholder |
| `/member` | Signed-in session required |
| `/admin` | Administrator session required |

Unauthorized protected visits redirect to `/login`. The navbar reveals `My space` for signed-in users and `Admin` only for administrators.

## Local development

> This sandbox disables npm executable symlinks, so invoke local CLIs through Node entry points.

```bash
npm install --no-bin-links
node node_modules/vite/bin/vite.js
node node_modules/vitest/vitest.mjs run
node node_modules/vite/bin/vite.js build
```

The implementation uses React 18, React Router v6, Vite 5, Tailwind CSS, Vitest, and Testing Library. It has no backend or external API.

## Verification

The automated suite covers safe storage handling, post sorting/limits, logged-out/user/admin navbar states, empty fallback rendering, and auth/admin guard redirects. The production bundle is generated into `dist/`.

## Sandbox runtime probe

The guest runtime installation probe is retained in `go-app/`. After installing `golang` in the sandbox, `go run .` from that directory prints `go-hello-from-jail`.
