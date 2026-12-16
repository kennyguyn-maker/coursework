<script setup>
import heroSky from './assets/hero-sky.svg'
import moonImage from './assets/gallery-moon.svg'
import milkyWayImage from './assets/gallery-milkyway.svg'
import telescopeImage from './assets/gallery-telescope.svg'

// Navigation labels and the sections they point to.
const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'What we do', href: '#activities' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
]

// The three activity cards. `path` is a small inline SVG icon drawn in a 24x24 viewBox.
const activities = [
  {
    number: '01',
    title: 'Stargazing nights',
    text: 'We set up telescopes on the lawn and hunt for planets, star clusters and the occasional meteor. First-timers get a guided tour of the sky.',
    path: 'M12 3l2.3 5.7L20 11l-5.7 2.3L12 19l-2.3-5.7L4 11l5.7-2.3L12 3z',
  },
  {
    number: '02',
    title: 'Sky workshops',
    text: 'Short, friendly sessions on reading star charts, understanding moon phases and taking your first photos through a telescope.',
    path: 'M4 5h16v12H4zM4 9h16M8 13h4',
  },
  {
    number: '03',
    title: 'Weekend trips',
    text: 'Once a term we travel out of the city to a darker site, with shared transport and plenty of time to just look up.',
    path: 'M3 17l5-8 4 5 3-4 6 7H3zM7 6h3M8.5 4.5v3',
  },
]

// Sample dates. These are illustrative, not real club bookings.
const events = [
  {
    day: '09',
    month: 'JAN',
    year: '2027',
    title: 'New Year sky welcome',
    place: 'Observatory lawn',
    time: '19:30 – 21:30',
    detail: 'An easy introduction to the winter constellations. Bring a warm layer.',
  },
  {
    day: '13',
    month: 'FEB',
    year: '2027',
    title: 'Moon & planets evening',
    place: 'Science Building terrace',
    time: '19:00 – 21:00',
    detail: 'We will compare moon phases and take a closer look at Jupiter.',
  },
  {
    day: '20',
    month: 'MAR',
    year: '2027',
    title: 'Dark-sky weekend',
    place: 'Hilltop viewing site',
    time: 'Sat, all evening',
    detail: 'A trip away from city lights. Shared transport from campus.',
  },
]

// Local SVG artwork stored in src/assets.
const gallery = [
  { src: moonImage, alt: 'Illustration of a crescent moon above the stars', title: 'Moon view', caption: 'The detail you notice once the sky gets dark.' },
  { src: milkyWayImage, alt: 'Illustration of the Milky Way above dark hills', title: 'Milky Way', caption: 'Our own galaxy, visible from a quiet site.' },
  { src: telescopeImage, alt: 'Illustration of a telescope on a tripod at night', title: 'First telescope', caption: 'You do not need your own equipment to join in.' },
]

const visitDetails = [
  { label: 'When', value: 'Fridays during term, 19:00 – 21:00' },
  { label: 'Where', value: 'Science Building, Room 204 (sample room)' },
  { label: 'Contact', value: 'hello@northstar-club.example' },
]
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="#top" aria-label="Northstar Astronomy Club, back to top">
        <span class="brand__mark" aria-hidden="true"></span>
        <span class="brand__text">
          <strong>Northstar</strong>
          <small>Astronomy Club</small>
        </span>
      </a>

      <nav class="nav" aria-label="Main navigation">
        <a v-for="link in navLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <a class="button button--small" href="#join">Join us</a>
    </div>
  </header>

  <main id="main">
    <section id="top" class="hero">
      <div class="container hero__inner">
        <div class="hero__copy">
          <p class="eyebrow">Student club · Open to everyone</p>
          <h1>Look up.<br />There’s a whole world waiting.</h1>
          <p class="hero__lead">
            Northstar is a friendly campus astronomy club for curious beginners and keen
            sky-watchers. We meet after class, share a telescope and make sense of the night
            sky together. No experience needed.
          </p>
          <div class="hero__actions">
            <a class="button" href="#events">Find your first night</a>
            <a class="button button--ghost" href="#activities">What we do</a>
          </div>
          <dl class="stats" aria-label="Club at a glance (sample figures)">
            <div><dt>Founded</dt><dd>2019</dd></div>
            <div><dt>Members</dt><dd>120+</dd></div>
            <div><dt>Sky nights / year</dt><dd>8</dd></div>
          </dl>
          <p class="sample-note">All names, figures and dates on this page are sample content.</p>
        </div>

        <div class="hero__visual">
          <img :src="heroSky" alt="Crescent moon and stars above a mountain horizon" />
          <div class="hero__caption">
            <span class="hero__caption-dot" aria-hidden="true"></span>
            Tonight’s sky, from the campus lawn
          </div>
        </div>
      </div>
    </section>

    <section id="about" class="section section--about">
      <div class="container about__inner">
        <div>
          <p class="eyebrow">01 / About</p>
          <h2>A small club with a very big view</h2>
          <p>
            You do not need to know a single constellation to feel at home here. We start with
            what you can see with your own eyes, then hand you a telescope and show you what
            changes. Most people come for an hour and stay for the conversation.
          </p>
          <p>
            The club is run by students, for students. Sessions are informal, equipment is
            shared, and questions are always welcome.
          </p>
        </div>
        <aside class="panel panel--who">
          <h3>Who it’s for</h3>
          <ul class="tick-list">
            <li>Complete beginners who want a relaxed first look</li>
            <li>Students who already own a telescope and want company</li>
            <li>Anyone who just wants a quiet hour under the stars</li>
          </ul>
          <p class="panel__foot">Astronomy Club sample profile · for illustration only</p>
        </aside>
      </div>
    </section>

    <section id="activities" class="section section--tinted">
      <div class="container">
        <div class="section__heading">
          <p class="eyebrow">02 / What we do</p>
          <h2>Three ways to get outside</h2>
          <p>Everything is optional. Come to one session and see if it suits you.</p>
        </div>
        <div class="card-grid">
          <article v-for="item in activities" :key="item.number" class="card">
            <div class="card__top">
              <span class="card__number">{{ item.number }}</span>
              <span class="card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path :d="item.path" />
                </svg>
              </span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="events" class="section">
      <div class="container">
        <div class="section__heading">
          <p class="eyebrow">03 / Events</p>
          <h2>Upcoming nights</h2>
          <p>Term dates below are sample information — replace them with your club’s real schedule.</p>
        </div>
        <div class="event-grid">
          <article v-for="event in events" :key="event.day + event.month" class="event">
            <div class="event__date">
              <strong>{{ event.day }}</strong>
              <span>{{ event.month }}</span>
              <small>{{ event.year }}</small>
            </div>
            <div class="event__body">
              <h3>{{ event.title }}</h3>
              <p>{{ event.detail }}</p>
              <p class="event__meta">
                <span>{{ event.place }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ event.time }}</span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="gallery" class="section section--tinted">
      <div class="container">
        <div class="section__heading">
          <p class="eyebrow">04 / Gallery</p>
          <h2>A taste of the view</h2>
          <p>These illustrations are original vector artwork saved with the project.</p>
        </div>
        <div class="gallery-grid">
          <figure v-for="image in gallery" :key="image.title" class="gallery-card">
            <img :src="image.src" :alt="image.alt" loading="lazy" />
            <figcaption>
              <strong>{{ image.title }}</strong>
              <span>{{ image.caption }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="join" class="section join">
      <div class="container join__inner">
        <div>
          <p class="eyebrow">05 / Come along</p>
          <h2>No sign-up. Just show up.</h2>
          <p>
            Walk into our weekly session, borrow a pair of eyes and a telescope, and decide for
            yourself. This is a static information page, so there is no registration or login.
          </p>
          <a class="button" href="mailto:hello@northstar-club.example">Email the club</a>
        </div>
        <div class="panel join__details">
          <h3>Find us</h3>
          <dl>
            <div v-for="detail in visitDetails" :key="detail.label">
              <dt>{{ detail.label }}</dt>
              <dd>{{ detail.value }}</dd>
            </div>
          </dl>
          <p class="panel__foot">Contact details are sample information.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container site-footer__inner">
      <div>
        <strong>Northstar Astronomy Club</strong>
        <p>A sample student club page built with Vue 3 for IN3288 Assignment 1.</p>
      </div>
      <p class="site-footer__note">Sample content · No real events or contact details</p>
    </div>
  </footer>
</template>

<style>
:root {
  --bg: #080d1f;
  --bg-soft: #0e1630;
  --panel: rgba(255, 255, 255, 0.045);
  --line: rgba(255, 255, 255, 0.13);
  --text: #f4f2ea;
  --muted: #b8c0d5;
  --gold: #f0c36d;
  --blue: #8fb6ff;
  --display: Georgia, 'Times New Roman', serif;
  --sans: 'Avenir Next', 'Segoe UI', system-ui, -apple-system, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
}

h1,
h2,
h3 {
  font-family: var(--display);
  font-weight: 400;
  line-height: 1.14;
  letter-spacing: -0.015em;
  margin: 0 0 0.6em;
}

h1 {
  font-size: clamp(2.6rem, 5.2vw, 4.4rem);
}

h2 {
  font-size: clamp(1.9rem, 3.4vw, 2.9rem);
}

h3 {
  font-size: 1.3rem;
}

p {
  margin: 0 0 1rem;
  color: var(--muted);
}

.container {
  width: min(1120px, 100% - 3rem);
  margin-inline: auto;
}

section[id] {
  scroll-margin-top: 88px;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 20;
  padding: 0.7rem 1rem;
  background: var(--gold);
  color: #171308;
}

.skip-link:focus {
  left: 1rem;
  top: 1rem;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(8, 13, 31, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}

.site-header__inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 74px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  margin-right: auto;
}

.brand__mark {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--gold);
  box-shadow: inset 0 0 0 6px rgba(240, 195, 109, 0.08);
  position: relative;
  flex: none;
}

.brand__mark::after {
  content: '';
  position: absolute;
  inset: 9px;
  background: var(--gold);
  transform: rotate(45deg);
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand__text strong {
  font-family: var(--display);
  font-size: 1.12rem;
  font-weight: 400;
}

.brand__text small {
  color: var(--muted);
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.nav {
  display: flex;
  gap: 1.6rem;
}

.nav a {
  text-decoration: none;
  color: var(--muted);
  font-size: 0.92rem;
  transition: color 0.2s ease;
}

.nav a:hover,
.nav a:focus-visible {
  color: var(--gold);
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.4rem;
  border-radius: 999px;
  background: var(--gold);
  color: #1a1508;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--gold);
  transition: transform 0.2s ease, background 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
  background: #ffd98c;
}

.button--small {
  padding: 0.5rem 1.05rem;
  font-size: 0.86rem;
}

.button--ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--line);
}

.button--ghost:hover {
  background: var(--panel);
}

:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 3px;
}

.eyebrow {
  color: var(--gold);
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-weight: 700;
  margin-bottom: 1rem;
}

.hero {
  padding: clamp(3.5rem, 7vw, 6.5rem) 0 4rem;
  background:
    radial-gradient(circle at 78% 18%, rgba(143, 182, 255, 0.12), transparent 38%),
    linear-gradient(180deg, #0b1229, var(--bg));
}

.hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;
}

.hero__lead {
  font-size: 1.08rem;
  max-width: 34rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin: 1.7rem 0 2.3rem;
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin: 0 0 0.8rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.stats dt {
  color: var(--muted);
  font-size: 0.78rem;
  letter-spacing: 0.06em;
}

.stats dd {
  margin: 0.15rem 0 0;
  font-family: var(--display);
  font-size: 1.8rem;
  color: var(--text);
}

.sample-note,
.panel__foot,
.site-footer__note {
  font-size: 0.78rem;
  color: rgba(184, 192, 213, 0.7);
}

.hero__visual {
  position: relative;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.35);
}

.hero__visual img {
  width: 100%;
  aspect-ratio: 1.18;
  object-fit: cover;
}

.hero__caption {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.85rem;
  border-radius: 999px;
  background: rgba(6, 10, 24, 0.72);
  border: 1px solid var(--line);
  font-size: 0.78rem;
  color: var(--text);
}

.hero__caption-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 10px var(--gold);
}

.section {
  padding: clamp(3.5rem, 7vw, 6rem) 0;
}

.section--tinted {
  background: var(--bg-soft);
  border-block: 1px solid var(--line);
}

.section__heading {
  max-width: 42rem;
  margin-bottom: 2.5rem;
}

.about__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}

.panel {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 1.8rem;
}

.tick-list {
  list-style: none;
  margin: 0 0 1.2rem;
  padding: 0;
}

.tick-list li {
  position: relative;
  padding-left: 1.4rem;
  margin-bottom: 0.75rem;
  color: var(--muted);
  font-size: 0.94rem;
}

.tick-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.62em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold);
}

.card-grid,
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;
}

.card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 1.7rem;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.6rem;
}

.card__number {
  color: var(--gold);
  font-family: var(--display);
  font-size: 1.05rem;
}

.card__icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  border: 1px solid var(--line);
  color: var(--blue);
}

.card__icon svg {
  width: 22px;
  height: 22px;
}

.card p {
  margin-bottom: 0;
  font-size: 0.94rem;
}

.event-grid {
  display: grid;
  gap: 1rem;
}

.event {
  display: grid;
  grid-template-columns: 92px minmax(0, 1fr);
  gap: 1.5rem;
  align-items: center;
  padding: 1.3rem 1.6rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--panel);
}

.event__date {
  text-align: center;
  border-right: 1px solid var(--line);
  padding-right: 1rem;
}

.event__date strong {
  display: block;
  font-family: var(--display);
  font-size: 2rem;
  font-weight: 400;
  line-height: 1;
  color: var(--gold);
}

.event__date span {
  display: block;
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  margin-top: 0.3rem;
}

.event__date small {
  display: block;
  font-size: 0.7rem;
  color: var(--muted);
}

.event h3 {
  margin-bottom: 0.2rem;
  font-size: 1.2rem;
}

.event p {
  margin-bottom: 0;
  font-size: 0.92rem;
}

.event__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  color: var(--gold) !important;
  font-size: 0.82rem !important;
  margin-top: 0.5rem !important;
}

.gallery-card {
  margin: 0;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  background: var(--panel);
  min-width: 0;
}

.gallery-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.gallery-card figcaption {
  padding: 1rem 1.2rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.gallery-card figcaption strong {
  font-family: var(--display);
  font-weight: 400;
  font-size: 1.1rem;
}

.gallery-card figcaption span {
  color: var(--muted);
  font-size: 0.85rem;
}

.join {
  background:
    radial-gradient(circle at 15% 80%, rgba(240, 195, 109, 0.1), transparent 35%),
    var(--bg);
}

.join__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}

.join__details dl {
  margin: 0 0 1rem;
}

.join__details dl div {
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--line);
}

.join__details dt {
  color: var(--gold);
  font-size: 0.74rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.join__details dd {
  margin: 0.15rem 0 0;
  font-size: 0.95rem;
}

.site-footer {
  border-top: 1px solid var(--line);
  padding: 2rem 0;
}

.site-footer__inner {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.site-footer strong {
  font-family: var(--display);
  font-weight: 400;
}

.site-footer p {
  margin: 0.25rem 0 0;
  font-size: 0.82rem;
}

@media (max-width: 900px) {
  .hero__inner,
  .about__inner,
  .join__inner {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero__visual {
    max-width: 560px;
  }

  .card-grid,
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .container {
    width: min(1120px, 100% - 2rem);
  }

  .site-header__inner {
    flex-wrap: wrap;
    gap: 0.6rem 1rem;
    padding-block: 0.7rem;
  }

  .nav {
    order: 3;
    width: 100%;
    justify-content: space-between;
    gap: 0.6rem;
    font-size: 0.85rem;
  }

  .card-grid,
  .gallery-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .event {
    grid-template-columns: 70px minmax(0, 1fr);
    gap: 1rem;
    padding: 1.1rem;
  }

  .event__date strong {
    font-size: 1.6rem;
  }

  .stats {
    gap: 1.3rem;
  }

  .hero__actions .button {
    flex: 1 1 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .button {
    transition: none;
  }
}
</style>
