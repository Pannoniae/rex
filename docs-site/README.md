# REX & M2EX Documentation

The documentation website for the REX and M2EX community patches, built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/).

## Local development

Node.js 22.12 or newer is required.

```sh
npm ci
npm run dev
```

Astro prints the local URL when the development server starts. Local and Cloudflare preview builds use `/`; GitHub Actions builds automatically use the `/rex/` path required by GitHub Pages.

## Validation

Run all checks before opening a pull request:

```sh
npm run validate
```

This runs Astro's diagnostics, creates a production build, and checks that generated internal links and assets resolve under the configured base path. The production output is written to `dist/`.

## Project structure

- `src/content/docs/` contains the documentation pages.
- `src/styles/Medieval2.css` contains the M2TW and Rome visual styles.
- `src/assets/` contains images and fonts processed by Astro.
- `public/` contains files that must retain stable public filenames, including downloads and the style-picker script.

## Deployment

The production target is GitHub Pages at `https://pannoniae.github.io/rex/`. `astro.config.mjs` detects GitHub Actions and applies the production origin and `/rex` base path automatically. Cloudflare Pages can therefore create root-hosted preview deployments from the same source.

## Writing a page

The site covers both games, so each subject has one page, not one per game.

- Start with who the page is for: **REX and M2EX.**, **REX only.** or **M2EX only.**
- Describe what is shared first. Mark single lines or tables that are for one game.
- When there are several differences, put them in one table at the end, called "Differences between the games".
- For settings, use a table: setting, values, default, what it does. When the shipped file and the built-in default differ, show both.
- Give an example a modder can copy.
- Write in plain, short sentences. Say what a setting does for the player, not how the code does it.
- Don't quote engine code or link to the private repository. The site is public.
- Credit the people whose work or guide a page is based on. Ask before you use someone's own tutorial.

Pages in `src/content/docs/modders/` also need a line in the `sidebar` of `astro.config.mjs`. Game Mechanics and the script reference are listed automatically.
