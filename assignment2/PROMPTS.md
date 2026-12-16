# Prompt record — Assignment 2

This file records the requirements contract used to generate the app and the follow-up prompts used while reviewing it.

## Initial prompt (requirements contract)

> Build me a personal to-do app that I can run locally and use in my browser to keep track of my tasks.
>
> I want to see my tasks in one list. I want to add a task with a title, rename it, mark it complete or active again, and delete it. New tasks should start as active. I want to switch between All, Active and Completed views without reloading the page.
>
> If I submit an empty or whitespace-only title, show a message and leave my task list as it was. If saving fails, tell me what happened and keep the last saved task state visible. If the list is empty, show a short message.
>
> After I refresh the browser or restart the server, I should see my saved task titles and completion states. Deleted tasks should stay deleted. Use a Vue 3 SPA with Pinia for task state, an Express REST API, and a SQLite database file for persistence.
>
> Give me the source code, a README with steps to install and run it, and a short checklist I can use to verify these behaviours. Keep the app and its deliverables all in English, including the interface, validation and error messages, README, code comments, and test checklist.

**What the agent produced:** a single Vite project with a Vue 3 SPA (`src/`), a Pinia store (`src/stores/todos.js`), an Express REST API (`server/app.js`) backed by a SQLite file (`server/db.js`), API contract tests, this prompt record, a README and a verification checklist. `npm test` and `npm run build` were added as checks.

**First review:** the core flows worked. Two points needed attention: (1) the store originally updated the local list optimistically, which would hide the last saved state if the API failed; (2) there was no checklist for the required manual verification steps.

## Follow-up prompt 1

> If a save fails, do not change what the user can see. Keep the last saved task title and completion state on screen, show the server's error message, and let the user dismiss it. Also validate a blank title in the browser before calling the API.

**Change made:** every store action now waits for a successful API response before touching local state, captures the server's `error` message into a banner, and the add form trims and validates the title locally, showing an inline message without calling the API.

**Result:** a failed rename, toggle or delete leaves the visible list exactly as it was, and blank submissions never reach the server.

## Follow-up prompt 2

> Add a short checklist I can follow to verify every behaviour in the contract, and make sure the interface stays readable on a narrow phone screen.

**Change made:** `CHECKLIST.md` was added with step-by-step checks for add, rename, complete/reactivate, filters, validation, save failure, persistence, deletion and responsive layout. A mobile breakpoint was added in `src/style.css` so the add form stacks vertically and the filter tabs stay within the viewport.

**Result:** the contract can be checked manually in a browser, and the page does not need horizontal scrolling on a phone.

## Problems encountered

- The starter workspace was empty, so the whole project had to be scaffolded. A single `package.json` is used for both the front end and back end to keep installation to one command.
- The database file must not be committed. `data/` is listed in `.gitignore` and the schema is created automatically on first run.
- In development the browser talks to Vite on port 5173 while Express listens on 3001. A `/api` proxy in `vite.config.js` removes the cross-origin problem. In production Express serves the built SPA itself.

## Checks performed

- `npm test` — API contract tests pass (blank title, add, rename, complete/reactivate, delete, invalid input).
- `npm run build` — production bundle builds successfully.
- End-to-end API checks against the running production server: add, trim, rename, complete, blank-title rejection, delete, and persistence across a server restart (deleted task stays gone).
- Desktop (1440x1000) and mobile (390px) screenshots captured into `screenshots/`. No horizontal scrolling at narrow width.
- Manual browser checks recorded in `CHECKLIST.md`.
