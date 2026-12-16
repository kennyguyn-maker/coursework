# Northstar Astronomy Club — Vue 3 single page

A static, responsive one-page website for a fictional campus astronomy club, built with Vue 3 and Vite for IN3288 Assignment 1. All names, figures, dates and contact details are clearly marked sample content.

## Theme and audience

The page introduces **Northstar**, a student astronomy club, to students who want a relaxed place to look at the night sky — including complete beginners. The main message is: *you do not need experience or your own telescope to join a sky-watching session.*

## Page content

The page is one scrolling display page with these sections, in reading order:

1. **Header** — club name, section links and a "Join us" button.
2. **Hero** — welcome message, two links and a "club at a glance" strip, beside a night-sky illustration.
3. **About** — who the club is for and what a session feels like.
4. **What we do** — three card summaries: stargazing nights, sky workshops and weekend trips.
5. **Events** — three sample upcoming dates with time and location.
6. **Gallery** — three original SVG illustrations.
7. **Come along** — where and when to find the club, plus a sample email address.
8. **Footer** — a reminder that the content is illustrative.

There is no back end, database, booking form, login or second page.

## Where things are defined

| What | File |
| --- | --- |
| Page text, section data (activities, events, gallery, visit details) | `src/App.vue`, `<script setup>` and `<template>` |
| Page layout, colours, type and responsive breakpoints | `src/App.vue`, `<style>` |
| App mounting | `src/main.js` |
| Illustrations | `src/assets/*.svg` (imported in `src/App.vue`) |
| Browser title and description | `index.html` |
| Prompts used to create and revise the page | `PROMPTS.md` |
| Desktop and mobile screenshots of the final page | `screenshots/` |

The template's unused router and counter store were removed because only one static page is required.

## Install and run

Requires Node.js 22.18+ or 24.12+.

```sh
npm install
npm run dev
```

Open the local address printed in the terminal (normally `http://localhost:5173`).

Build a production bundle:

```sh
npm run build
```

The output is written to `dist/`, which is ignored by Git.

## How the agent helped

An AI coding agent was asked to create the page from a plain-language description of the theme, audience, sections, colours and reading experience. It generated `App.vue`, the SVG artwork, this README and the prompt record. The first draft was reviewed against the brief, then revised with follow-up requests about spacing, comparison and mobile access to the contact details. The page was checked at desktop and narrow widths and the production build was run successfully. See `PROMPTS.md` for the exact prompts and the changes they produced.

## Submitting

Check that source files, SVG assets, `package.json`, `package-lock.json`, `README.md` and `PROMPTS.md` are committed. `node_modules/` and `dist/` must not be committed. If your tutor requires a Gitee repository, create one there and push this project to it; record the repository URL and final commit ID in your report.
