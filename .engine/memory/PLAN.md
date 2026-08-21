# Plan

Implement the LLD-defined React/Tailwind public landing and navigation cluster, then verify it in the guest sandbox.

## 1. Scaffold and storage contracts  `[scaffold]`

Set up the static SPA tooling and define the read-only, defensive data interfaces specified by the LLD. The storage layer will normalize invalid session data and return safe fallbacks rather than leaving the interface blank.

**Files:** `package.json`, `vite.config.js`, `tailwind.config.js`, `src/lib/storage.js`, `src/main.jsx`, `src/index.css`

## 2. Landing UI, navigation, and route guards  `[ui-router]` — depends on: scaffold

Build the shallow, functional component tree from the LLD: navbar, footer, latest-post preview, landing page, authenticated guard, administrator guard, and route placeholders. Styling remains Tailwind utility based and user-facing fallbacks cover missing or malformed data.

**Files:** `src/components/*.jsx`, `src/pages/*.jsx`, `src/router/*.jsx`, `src/App.jsx`

## 3. Automated verification and production build  `[verification]` — depends on: ui-router

Use Vitest and Testing Library to cover the core LLD scenarios: logged-out, user, admin, malformed storage, empty posts, date ordering, and route protection. Run the production Vite build after tests pass.

**Files:** `src/**/*.test.jsx`, `vitest.config.js`

## 4. Documentation and publishing  `[release]` — depends on: verification

Finish the repository with setup and behavioral documentation plus concise machine-readable test and publishing reports, then push the passing local commit once.

**Files:** `README.md`, `test_report.yaml`, `publish_manifest.yaml`
