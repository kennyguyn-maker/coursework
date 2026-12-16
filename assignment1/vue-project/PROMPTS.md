# Prompt record — IN3288 Assignment 1

This file records the prompts used to create and improve the page, as required by Step 6 and Step 9 of the assignment brief.

## Initial prompt

> Please build one static page in the prepared Vue 3 project. The theme is a campus astronomy club called "Northstar". It is for students who want a relaxed place to look at the night sky, including complete beginners who have never used a telescope.
>
> The page should include the club name, a short welcome message, an introduction to the club, three things the club does, three upcoming events with dates, times and places, a few images, opening/meeting details and contact information. Arrange them in a clear reading order from introduction to "come along".
>
> Use a calm night-sky style: deep navy backgrounds, warm gold accents, large serif headings and plenty of space between sections. Make the club name and the main sky image stand out, keep body text easy to read, and make the page work well on both a computer and a phone. Only one display page is needed — no ordering, booking, registration or login. Mark any invented details clearly as sample information.

**What the agent produced:** `src/App.vue` with a sticky header, hero, about, three activity cards, three sample events, a gallery, a "come along" section and footer; four original SVG illustrations in `src/assets/`; updated `index.html` and `README.md`. Unused starter router and counter-store files were removed.

**First review:** all requested sections were present. The hero was visually strong, but the activity descriptions were dense, the event details were hard to compare, and the contact information sat too low on a phone screen.

## Follow-up prompt 1

> The three activity cards feel too dense. Please shorten each description to one or two clear sentences, give the cards more breathing room, and make the three activities easier to compare at a glance. Keep the navy and gold style.

**Change made:** activity text was tightened, card padding and spacing were increased, and each card was given a consistent number and icon so the three options read as a set. The responsive grid moves from three columns to two, then to one on small screens.

**Result:** the section scans quickly and the three activities are clearly comparable.

## Follow-up prompt 2

> On a narrow phone screen the meeting place and email are difficult to find because they are near the bottom. Please make those details more noticeable on a phone, and make the hero image a little smaller so visitors reach the useful information sooner. Also label the invented dates and contact details as samples.

**Change made:** the "Find us" panel was given a stronger bordered layout with labelled When / Where / Contact rows; the hero image was capped at 560px and placed after the introduction on narrow screens; sample-content notices were added near the statistics, the events, the contact panel and the footer.

**Result:** key practical details are reachable without hunting, and no invented information is presented as real.

## Problems encountered

- The starter project contained an empty router and a counter store from the Vite template. They were unused for a single static page, so they were removed from `src/` and `src/main.js` was simplified to mount `App.vue` only.
- The brief asks for images the project has permission to use. Rather than copy photographs from the web, original SVG illustrations were drawn and stored in `src/assets/`, so the page has no external image dependencies.
- The remote configured in this workspace is Codeberg. If a Gitee submission is required, create the repository on Gitee and push the same committed files there.

## Checks performed

- `npm run build` completed successfully.
- The page was checked at a wide desktop width and a narrow mobile width: no horizontal scrolling, text remains readable, images fit their columns and the sections stack cleanly.
