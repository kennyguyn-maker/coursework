# Tidy — Personal To-Do App

A single-user to-do app that runs locally in the browser. It is built with a Vue 3 single-page application (SPA), Pinia for task state, an Express REST API, and a SQLite database file for persistence. The interface and all messages are in English.

## What the app does

- Show all tasks in one list.
- Add a task with a title. New tasks start as **active**.
- Rename a task, mark it complete, or make it active again.
- Delete a task.
- Switch between **All**, **Active** and **Completed** views instantly, without reloading the page.
- Reject an empty or whitespace-only title with a message, leaving the list unchanged.
- Report a save failure and keep the last saved task state visible.
- Show a short message when the list (or a filtered view) is empty.
- Restore saved titles and completion states after a browser refresh or a server restart. Deleted tasks stay deleted.

## Requirements

- Node.js 22.18+ or 24.12+ (see `engines` in `package.json`)
- npm

## Install and run

```sh
npm install
npm run dev
```

`npm run dev` starts two processes together:

| Process | Address | Role |
| --- | --- | --- |
| Vite dev server | http://localhost:5173 | Serves the Vue SPA |
| Express API | http://localhost:3001 | Serves `/api/tasks` |

Open http://localhost:5173 in a browser. Vite proxies `/api` requests to Express, so the app works from that single address.

### Production-style run (one process)

```sh
npm run build
npm start
```

`npm start` runs Express in production mode; it serves both the built SPA from `dist/` and the API at http://localhost:3001.

### Run the API tests

```sh
npm test
```

The tests use an in-memory SQLite database and check the requirements contract at the API level.

## Project structure

```
assignment2/
├── index.html                # Browser entry point and page title
├── vite.config.js            # Dev server and /api proxy
├── package.json              # Dependencies and scripts
├── src/
│   ├── main.js               # Mounts Vue and Pinia
│   ├── App.vue               # Page layout, error banner, empty states
│   ├── style.css             # All styling, including responsive rules
│   ├── stores/todos.js       # Pinia store: state, filters and API calls
│   └── components/
│       ├── TaskInput.vue     # Add form and validation message
│       ├── TaskFilters.vue   # All / Active / Completed tabs
│       └── TaskItem.vue      # One task: toggle, rename, delete
├── server/
│   ├── db.js                 # SQLite schema and row mapping
│   ├── app.js                # Express routes and validation
│   ├── index.js              # Starts the API / serves the built SPA
│   └── routes/tasks.test.js  # API contract tests
├── data/todos.db             # SQLite file, created at runtime (git-ignored)
├── screenshots/
│   ├── desktop.png           # Final page at a wide desktop width
│   └── mobile.png            # Final page at a 390px mobile width
├── README.md                 # This file
├── PROMPTS.md                # Prompt record for the assignment report
└── CHECKLIST.md              # Manual verification checklist
```

`node_modules/`, `dist/` and `data/` are ignored by Git.

## Where content and behaviour are defined

| Concern | Location |
| --- | --- |
| Interface text, empty states and layout | `src/App.vue` and the `src/components/*.vue` files |
| Colours, spacing and responsive breakpoints | `src/style.css` |
| Task state, filters, validation messages and error handling | `src/stores/todos.js` |
| Task data shape and persistence | `server/db.js` (SQLite schema) |
| Request validation and API responses | `server/app.js` |
| Browser title and description | `index.html` |

## REST API contract

All responses are JSON except `DELETE`, which returns `204 No Content`.

| Method | Path | Body | Success | Failure |
| --- | --- | --- | --- | --- |
| `GET` | `/api/tasks` | — | `200` array of tasks | `500` `{ "error" }` |
| `POST` | `/api/tasks` | `{ "title": "..." }` | `201` task | `400` `{ "error" }` |
| `PATCH` | `/api/tasks/:id` | `{ "title"?: "...", "completed"?: bool }` | `200` task | `400` or `404` `{ "error" }` |
| `DELETE` | `/api/tasks/:id` | — | `204` | `404` `{ "error" }` |

A task is `{ "id": 1, "title": "...", "completed": false, "createdAt": "...", "updatedAt": "..." }`. `completed` is `false` on creation. Titles are trimmed; a blank title returns `400`.

### SQLite schema

```sql
CREATE TABLE tasks (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  title      TEXT    NOT NULL,
  completed  INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1)),
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
);
```

The database file is created automatically at `data/todos.db`. Set the `DB_FILE` environment variable to use a different path.

## How failure is handled

The Pinia store only changes local state **after** a successful API response. If a request fails, an error banner shows the server message and the previous saved task list stays on screen. The add form validates a blank title before making any request and shows its own inline message.

## Agent assistance

The app was generated from the Assignment 2 requirements contract in `PROMPTS.md`. The agent created the project structure, Vue components, Pinia store, Express API, SQLite schema, tests and documentation. The generated code was reviewed against the contract and revised so that failed saves preserve the last saved state and the interface stays usable on a narrow screen. See `PROMPTS.md` for the exact prompts and `CHECKLIST.md` for the verification steps.
