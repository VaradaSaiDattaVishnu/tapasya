# Tapasya

A trauma-informed personal learning app spanning four pillars — Memory, Observation, Reading People, and a Second Brain — with a parallel, self-paced trauma-recovery track.

**Live:** https://varadasaidattavishnu.github.io/tapasya/

## Principles

- No streaks, leaderboards, badges, or gamification — fast progress is treated as a signal to slow down, not a reward
- The trauma track's pacing overrides everything; a Stop control is always available
- Self-rating is honored; there is no AI grading

## Tech

React 18 · Vite · Tailwind CSS · Framer Motion · Zustand

## Local development

```bash
npm install
npm run dev      # http://localhost:3001
npm run build    # production build to dist/
```

## Deployment

Pushing to `main` triggers a GitHub Actions workflow that builds the app and publishes `dist/` to GitHub Pages.
