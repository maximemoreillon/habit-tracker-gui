# Habit tracker

A simple Firebase app with a GUI built with SvelteKit, Tailwind CSS and [shadcn-svelte](https://shadcn-svelte.com).

## Developing

Requires Node.js 22.17 or newer. Install dependencies with `npm install`, then start a development server:

```bash
npm run dev
```

UI components in `src/lib/components/ui` are generated. Add more with `npx shadcn-svelte@latest add <component>`.

## Configuration

Registration is disabled by default. To enable it, set `ALLOW_REGISTRATION=true` at build time: in `.env` locally (see `.env.example`), or as a GitHub Actions repository variable for deployments.

This only affects the GUI. To really prevent sign-ups, also disable them in the Firebase console, under Authentication > Settings > User actions.
