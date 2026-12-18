# Santhosh Bojanapally’s portfolio

A React and Vite portfolio with project walkthroughs, a résumé, an experience and education timeline, and a contact form. The illustrated computer opens a small Snake game with keyboard and touch controls.

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

For production, run `npm run build` and serve the resulting `dist/` directory from the site root. Use `npm run preview` to inspect the build locally.

## Updating the site

| Content | Location |
| --- | --- |
| Profile links, résumé import, skills and Formspree endpoint | `src/Data/profile.js` |
| Projects, screenshots, technology labels and external links | `src/Data/projects.js` |
| Introduction, availability and location | `src/Components/Home.jsx` |
| Work history, education and graduation dates | `src/Components/Experience.jsx` |
| Portrait and programming achievements | `src/Components/About.jsx` |
| Page title, description and favicon | `index.html` and `public/favicon.svg` |
| Colors, type and responsive layout | `src/index.css` and `src/App.css` |

The contact form sends a name, email address and message to the configured Formspree form. Failed submissions keep the draft in the page. The theme setting is stored in the visitor’s browser.

## Checks

```sh
npm run lint
npx playwright install chromium
npm test
```

The Playwright suite builds the site and runs desktop and mobile Chromium checks against a local preview on port 4174. It covers navigation, keyboard focus when closing project dialogs, résumé downloads, theme persistence, the game and form validation. Form submissions are intercepted during tests. Set `CHROMIUM_PATH` to use an existing Chromium executable.
