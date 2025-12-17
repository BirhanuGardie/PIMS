Project Information Management (PIMS) — Features

Quick start

1. Install deps

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

Tests & CI

- Run unit tests: `npm test`
- CI runs `npm run lint` and `npm test` on push/pull requests to `main`

Key features

- Tailwind CSS-based responsive UI
- Project, Task, Document CRUD (persisted in localStorage)
- Search, filters and sorting on Projects
- Activity logging and an Activity Feed (records create/update/delete events)
- Simple analytics on the Dashboard (counts and status breakdown)
- Lightweight toast notifications for success actions
- Basic auth context (guest/admin) for role-based actions

Notes

- Documents are stored as data-URLs in localStorage which is only suitable for demos and testing.
- For production, replace `src/lib/mockApi.js` with real APIs and secure storage.
