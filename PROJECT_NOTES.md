# Project Notes: Portfolio Website

A complete explanation of this project: what was built, how, and why. Updated at the end of each phase.

## Progress log
| Phase | Status | Date | Summary |
|---|---|---|---|
| Phase 1: Setup & foundations | ✅ Done | 2026-12-07 | Vite + React scaffold, global styles/design tokens, content data file, pushed to GitHub |
| Phase 2: Page sections | ⏳ Next | | Navbar, Hero, About, Skills, Projects, Contact, Footer components |

Repo: https://github.com/Dvp24/Portfolio

---

# 1. What this project is

It's a **personal portfolio website**: a single page that introduces you, lists your skills and projects, and lets recruiters contact you or download your résumé.

- **Type:** a single-page application (SPA). There's one HTML page, and React draws everything inside it.
- **Stack:** React 19 for the UI, Vite 8 for the dev server and build, plain CSS for styling, and Oxlint for code checks.

---

# 2. The big picture: how the pieces connect

```
Browser opens  index.html
                   │  <script type="module" src="/src/main.jsx">
                   ▼
              src/main.jsx      ← entry point: starts React, loads global CSS
                   │  renders <App />
                   ▼
              src/App.jsx       ← root component (the whole page)
                   │  imports content
                   ▼
          src/data/portfolio.js ← all text, links, skills, projects
```
Styles come from `src/index.css`, which `main.jsx` imports. Static files (favicon, and later your photo and résumé) come from `public/`.

**In one sentence:** the browser loads `index.html`, which loads `main.jsx`. That file mounts the `App` component into `<div id="root">`, and `App` reads its content from `portfolio.js`.

---

# 3. Folder structure: every file and why it exists

```
myApp/
├── .git/                  ← Git's database (history, branches). Never edit by hand.
├── node_modules/          ← installed packages (not in Git)
├── dist/                  ← production build output (not in Git)
├── public/                ← static files, served as-is
│   ├── favicon.svg
│   └── projects/          ← project screenshots go here
├── src/                   ← your source code
│   ├── main.jsx           ← React entry point
│   ├── App.jsx            ← root component
│   ├── index.css          ← global styles
│   └── data/
│       └── portfolio.js   ← all site content
├── index.html             ← the one HTML page
├── package.json           ← project info, scripts, dependencies
├── package-lock.json      ← exact installed versions
├── vite.config.js         ← Vite settings
├── .oxlintrc.json         ← linter rules
├── .gitignore             ← files Git should ignore
├── PROJECT_NOTES.md       ← this file
└── README.md              ← project readme (still Vite's default text)
```

### Key questions about the structure
- **`public/` vs `src/`.** Files in `src/` are *processed* by Vite: bundled, minified and renamed with a hash. Files in `public/` are copied as-is and served from the site root, so `public/favicon.svg` is available at `/favicon.svg`. Use `public/` for things that need a fixed URL, like a résumé PDF you link to or a favicon. That's why `portfolio.js` uses paths like `'/profile.jpg'` and `'/resume.pdf'`.
- **Why `index.html` is at the root, not in `public/`.** In Vite, `index.html` is the entry point of the app. Vite reads it, follows the `<script>` tag, and builds everything from there. (Create React App kept it in `public/`; Vite doesn't.)
- **Why `data/` is a separate folder.** It keeps **content separate from code**. Changing your bio or adding a project means editing one file and never touching a component.
- **Why `node_modules/` and `dist/` aren't in Git.** Both can be regenerated: `npm install` rebuilds `node_modules/` from `package-lock.json`, and `npm run build` rebuilds `dist/`. Committing them would bloat the repo with thousands of files.

---

# 4. The tools: what they are and why each one was chosen

## Node.js and npm
- **Node.js** (v22 on this machine) runs JavaScript outside the browser. Vite and Oxlint are Node programs, so you need Node to develop the site, even though the finished site is just HTML, CSS and JS that runs in a browser.
- **npm** is Node's package manager. It downloads libraries into `node_modules/` and runs the scripts in `package.json`.

## React
**What it is:** a JavaScript library for building user interfaces out of **components**, which are reusable functions that return UI.

**Why use it for a portfolio:**
- The page is made of repeated pieces (project cards, skill tags, nav links). React lets you write one `ProjectCard` and generate a card for each project in the data file with `.map()`.
- React is the most in-demand frontend skill, so the portfolio itself shows you can use it.
- It suits interactivity like a mobile menu, a dark/light toggle and scroll animations.

**Core ideas you should be able to explain:**
| Concept | Meaning |
|---|---|
| **Component** | A function that returns JSX, e.g. `function App() { return <main>…</main> }`. Names start with a capital letter. |
| **JSX** | HTML-like syntax inside JavaScript. It isn't valid JS on its own; Vite compiles it into `React.createElement(...)` calls. |
| **Props** | Inputs passed to a component, e.g. `<ProjectCard title="..." />`. |
| **State** | Data a component remembers that triggers a re-render when it changes (`useState`). Will be used for the mobile menu and theme toggle. |
| **Virtual DOM / reconciliation** | React compares the new UI with the previous one and updates only what changed in the real page. |
| **One-way data flow** | Data moves from parent to child through props. Here it goes `portfolio.js` → `App` → section components. |

**Why React 19:** it's the current major version, and new projects should start on the latest.

## Vite
**What it is:** a **build tool and dev server** (the name is French for "fast", pronounced "veet"). It does two jobs:

1. **Development (`npm run dev`):** starts a local server at `localhost:5173`. Vite does **not** bundle your code in development. It serves files as native ES modules, which modern browsers can load directly, and transforms each file (like JSX to JS) only when the browser requests it. Startup is nearly instant however big the project gets.
   - **HMR (Hot Module Replacement):** save a file and only that module updates in the browser, without a full page reload. For React components, **Fast Refresh** keeps the component's state while it updates.
2. **Production (`npm run build`):** bundles, minifies and optimizes everything into `dist/`. The Phase 1 build output was:
   ```
   dist/index.html                   0.82 kB
   dist/assets/index-B11QhAsO.css    4.24 kB
   dist/assets/index-BgltOFa8.js   219.91 kB │ gzip: 69.02 kB
   ```
   The random-looking part of each filename (`B11QhAsO`) is a **content hash**. It changes whenever the file changes, so browsers can cache files indefinitely and still get the new version after you deploy ("cache busting"). Most of the ~220 kB of JS is React itself.

**Under the hood:** Vite 8 uses **Rolldown**, a bundler written in Rust, and **Oxc**, a Rust toolchain for parsing and transforming JS. That's why builds take well under a second.

**Why Vite and not the alternatives?**
| Alternative | Why not |
|---|---|
| **Create React App (CRA)** | Officially deprecated in 2025. It was slow (Webpack-based) and no longer maintained. Vite is the replacement the React docs point to. |
| **Next.js** | A full framework with server rendering, routing and API routes. Powerful, but more than a one-page static portfolio needs. It's a good choice if you later want a blog or SEO-heavy pages. |
| **Plain Webpack** | Lots of manual configuration and a slower dev server. Vite works almost without config: `vite.config.js` is 7 lines. |
| **No build tool** | Browsers can't run JSX, so you need *something* to compile it. |

## Oxlint (the linter)
**What a linter is:** a tool that reads your code without running it and flags bugs and bad patterns, like unused variables or misused hooks.

**Why Oxlint instead of ESLint:** it's written in Rust and runs roughly 50–100× faster, and it's what the current Vite React template ships with. Run it with `npm run lint`.

## Why plain CSS and not Tailwind or Bootstrap?
- No extra dependency, and the CSS output is tiny (4.24 kB).
- CSS variables already give you a design system (tokens and theming) with no library.
- It shows you know CSS itself (layout, custom properties, accessibility, media queries), which a portfolio is meant to show.
- **Trade-off:** Tailwind is faster for some people to write and is common in industry. Neither is wrong; for a small single page, plain CSS stays simpler.

## Why JavaScript and not TypeScript?
For a small content site, plain JSX keeps setup and learning simpler. The `@types/*` packages still give autocomplete in VS Code. Switching later is possible: rename files to `.tsx` and add a `tsconfig.json`.

---

# 5. Every file, line by line

## `package.json`: the project's ID card
```json
{
  "name": "portfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": { "react": "^19.3.1", "react-dom": "^19.3.1" },
  "devDependencies": {
    "@types/react": "^19.3.0", "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.3.0", "oxlint": "^1.94.0", "vite": "^8.4.0"
  }
}
```
| Field | Meaning |
|---|---|
| `"private": true` | Stops you from accidentally publishing this to the npm registry. |
| `"type": "module"` | Tells Node that `.js` files use modern `import`/`export` (ES modules), not old-style `require()`. That's why `vite.config.js` can use `import`. |
| `scripts` | Shortcuts you run with `npm run <name>`: **dev** starts the dev server, **build** makes the production build, **lint** checks the code, and **preview** serves the built `dist/` locally so you can test exactly what will be deployed. |
| `dependencies` | Needed **by the website when it runs**. `react` is the component library itself. `react-dom` connects React to the browser's DOM (React can also target other platforms, like React Native for mobile, which is why it's a separate package). |
| `devDependencies` | Needed **only while developing**: Vite, its React plugin, Oxlint, and `@types/*`. The `@types` packages hold TypeScript type definitions. You're writing JavaScript, but VS Code uses them for autocomplete and hover hints on React APIs. |
| `^19.3.1` | The **caret** means "this version or any newer 19.x.x". It accepts minor and patch updates but never 20.0.0, which could contain breaking changes. This is **semantic versioning**: MAJOR.MINOR.PATCH. |

## `package-lock.json`
This records the **exact** version of every package installed, including packages your packages depend on, which is why the file is ~1,800 lines. It's committed to Git so that anyone who runs `npm install`, including a deployment server, gets exactly the same versions you have. **Never edit it by hand**; npm maintains it.

## `vite.config.js`
```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
})
```
- `defineConfig` is a helper that gives your editor autocomplete for config options. It doesn't change behaviour.
- `plugins: [react()]` turns on the React plugin, which:
  1. compiles JSX into JavaScript,
  2. enables **Fast Refresh**, so components update instantly without losing state.
- Everything else uses Vite's defaults: port 5173, output to `dist/`, and `public/` as the static folder.

## `.oxlintrc.json`
```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```
- `$schema` makes VS Code validate this file and autocomplete its options.
- `plugins` turns on React-specific checks plus Oxc's own correctness checks.
- `rules-of-hooks` (**error**): hooks like `useState` must only be called at the top level of a component, never inside `if`s, loops or nested functions. React relies on hooks being called in the same order on every render.
- `only-export-components` (**warn**): a component file should export only components. Mixing in other exports breaks Fast Refresh, which falls back to a full page reload. `allowConstantExport` still permits exporting plain constants.

## `.gitignore`
It lists what Git should never track:
- `node_modules`, `dist`, `dist-ssr`: regenerable (explained above).
- `*.log`, `npm-debug.log*`, etc.: crash and debug logs.
- `*.local`, `.env`, `.env.*`: **secrets and local settings** like API keys. Never commit these.
- `.vscode/*` but `!.vscode/extensions.json`: ignore personal editor settings, except a shared list of recommended extensions. The `!` means "except this one".
- `.idea`, `.DS_Store`, `*.suo`, `*.sln`, `*.sw?`: junk files from other editors and operating systems (JetBrains, macOS, Visual Studio, Vim).

## `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dhanashree Phalak | Frontend & Full Stack Developer</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```
| Line | Why it's there |
|---|---|
| `<!doctype html>` | Puts the browser in standards mode instead of "quirks mode". |
| `lang="en"` | Screen readers use the right pronunciation, and search engines know the language. An **accessibility** requirement. |
| `charset="UTF-8"` | Special characters like the ’ and — in your bio display correctly. |
| `viewport` meta | **Essential for mobile.** Without it, phones render the page at desktop width and shrink it. |
| `<title>` | The browser tab text and the headline in Google results. Name plus role is good for SEO and for recruiters. |
| favicon link | The tab icon, an SVG so it stays sharp at any size. |
| `preconnect` ×2 | Opens connections to Google's font servers early, so the font loads faster. `crossorigin` is needed because font files are fetched in CORS mode. |
| Inter stylesheet | Loads the Inter font in weights 400–800. `display=swap` shows text in a fallback font immediately and swaps to Inter once it loads, so text never sits invisible (avoids FOIT, "flash of invisible text"). |
| `<div id="root">` | The empty box React renders the whole app into. |
| `<script type="module" src="/src/main.jsx">` | Loads the app as an ES module. In development Vite serves `main.jsx` directly after compiling the JSX. In the build Vite replaces this line with the hashed bundle (e.g. `/assets/index-BgltOFa8.js`). |

## `public/favicon.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0b1120"/>
  <text x="50%" y="50%" dy=".35em" text-anchor="middle" ... fill="#38bdf8">DP</text>
</svg>
```
A dark rounded square (`rx="14"` rounds the corners) with your initials "DP" in the accent blue. The colours match the CSS variables `--color-bg` and `--color-accent`, so the icon is on-brand. `text-anchor="middle"` with `x="50%"` centres the text horizontally, and `dy=".35em"` nudges it down to look vertically centred.

## `src/main.jsx`: the entry point
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```
- **`import './index.css'`**: importing CSS from JS is a Vite feature, not standard JavaScript. In development Vite injects it as a `<style>` tag. In the build it becomes the separate `.css` file.
- **`createRoot(...)`**: the React 18+ way to start an app. It finds `<div id="root">` and makes React responsible for everything inside it. (The older `ReactDOM.render` was removed in React 19.)
- **`.render(<App />)`**: draws the `App` component.
- **`<StrictMode>`**: a **development-only** helper that renders nothing visible. It deliberately runs components and effects twice to surface bugs like missing cleanup or impure functions, and it warns about deprecated APIs. It has no effect in the production build. (If a `console.log` prints twice in development, this is why.)
- **`.jsx` extension**: marks files that contain JSX. Vite only compiles JSX in `.jsx` and `.tsx` files.

## `src/App.jsx`: the root component (placeholder in Phase 1)
```jsx
import { profile } from './data/portfolio.js'

// Temporary placeholder: the real sections are added in Phase 2.
function App() {
  return (
    <main className="container section">
      <h1>{profile.name}</h1>
      <p>{profile.title}</p>
      <p style={{ color: 'var(--color-accent)' }}>Setup complete. Sections coming next.</p>
    </main>
  )
}

export default App
```
- **`import { profile }`**: a **named import**. The curly braces pick the `profile` export out of `portfolio.js`.
- **`function App()`**: a function component. It returns JSX that describes the UI.
- **`<main>`**: a semantic HTML element for the page's main content. It helps screen readers and SEO compared with a plain `<div>`.
- **`className`, not `class`**: `class` is a reserved word in JavaScript, so JSX uses `className`.
- **`{profile.name}`**: curly braces in JSX insert a JavaScript value.
- **`style={{ ... }}`**: the outer braces mean "JavaScript expression"; the inner braces are a JS object. In JSX, inline styles are objects, not strings.
- **`export default App`**: a **default export**, so the file has one main thing and `main.jsx` can import it as `import App from './App.jsx'` without braces.
- **Plan for Phase 2:** `App` will become a list of section components: `<Navbar/> <Hero/> <About/> <Skills/> <Projects/> <Contact/> <Footer/>`.

## `src/data/portfolio.js`: all the content
It has five **named exports**:
| Export | Contains |
|---|---|
| `profile` | name, initials, title, tagline, `bio` (an array of paragraphs), location, photo path, résumé path |
| `links` | email, GitHub, LinkedIn |
| `skills` | an array of `{ category, items: [...] }` (Frontend, Backend, Tools & Practices) |
| `projects` | an array of `{ title, description, tech, image, github, live }`, currently **TODO placeholders** |
| `contact` | heading and message for the contact section |

**Design decisions:**
- **Single source of truth.** Every word on the site lives here. The components will contain only layout and logic. This is called **separation of concerns**.
- **Arrays drive repeated UI.** Components will do `projects.map(p => <ProjectCard {...p} />)`. Adding a project means adding an object, not writing new HTML.
- **`bio` is an array** so each string becomes its own `<p>` paragraph.
- **`live: ''`**: an empty string is "falsy", so the component can do `{live && <a>Live Demo</a>}` to hide the button when there's no demo.
- **Why `.js` rather than `.json`?** A JS file allows **comments** (the TODO notes and instructions) and named exports. JSON doesn't allow comments.
- **Fallbacks:** the comments say a fallback shows if the photo or screenshots are missing. That fallback is built in the Phase 2 components.

## `src/index.css`: global styles (the design system)
The opening comment says the plan: global styles here, and **component-specific styles next to each component** (e.g. `Navbar.css` beside `Navbar.jsx`) from Phase 2 on.

### a) Design tokens (CSS custom properties)
```css
:root {
  --color-bg: #0b1120;
  --color-accent: #38bdf8;
  --space-4: 1rem;
  ...
}
```
- `:root` is the `<html>` element. Variables defined there are available everywhere through `var(--name)`.
- **Why tokens?** You change a colour or spacing value in **one place** and the whole site updates. It also keeps the design consistent, since everything uses the same spacing scale and palette.
- **Colours:** background, two surface shades (cards and tags), border, text, muted text, accent (sky blue), accent hover, `--color-on-accent` (readable text *on* an accent-coloured button), and `--color-focus` (amber, for the keyboard focus outline, chosen to stand out from the blue).
- **Typography:** `--font-sans` lists Inter first, then system fonts as fallbacks if Inter fails to load. Sizes use **`rem`**, which is relative to the user's browser font size, so the text respects people who set larger fonts. That's an accessibility win over `px`.
- **`clamp(min, preferred, max)`**: `--fs-hero: clamp(2.25rem, 7vw, 4rem)` gives **fluid typography**. The heading scales with the screen width (`7vw` is 7% of viewport width) but never goes below 2.25rem or above 4rem, without needing media queries.
- **Spacing scale:** `--space-1` to `--space-24`, built on 0.25rem steps (a 4px grid), the same idea Tailwind uses.
- **Layout:** `--container-width: 1100px` (max content width, so lines don't get too long), `--nav-height`, `--radius` (rounded corners), and `--radius-pill: 999px` (fully rounded ends).
- **`--shadow: 0 10px 30px -12px rgb(0 0 0 / 0.5)`** uses the modern space-separated `rgb()` syntax with `/ alpha` for transparency.
- **`color-scheme: dark`** tells the browser the page is dark, so built-in UI like scrollbars and form controls also renders dark.

### b) Light theme
```css
:root[data-theme='light'] { --color-bg: #f8fafc; ... }
```
**Dark is the default.** If `<html data-theme="light">` is set, these values override the dark ones. Because every component uses variables, switching the theme means changing **one attribute**; no component code changes. A theme toggle button that flips this attribute is planned for a later phase. (The light accent `#0369a1` is darker than the dark-mode accent so it keeps enough contrast against a white background.)

### c) Reset
Browsers ship different default styles. A reset makes them consistent:
- **`box-sizing: border-box`** on everything: an element's `width` *includes* its padding and border. Without it, `width: 100%` plus padding overflows. This is the most important reset rule.
- **`* { margin: 0 }`** removes default margins on headings and paragraphs, so spacing is controlled by your tokens.
- **`scroll-behavior: smooth`**: clicking a nav link like `#projects` scrolls smoothly instead of jumping.
- **`scroll-padding-top: var(--nav-height)`**: when jumping to a section, the browser leaves space for the sticky navbar so it doesn't cover the heading.
- **`-webkit-text-size-adjust: 100%`** stops iOS Safari from inflating text sizes when the phone rotates.
- **body:** `min-height: 100vh` makes it at least as tall as the screen, `line-height: 1.6` keeps text readable, and the background and text colours have a `transition` so switching themes fades instead of flashing.
- **`img, svg { display: block; max-width: 100% }`** makes images responsive (never wider than their container) and removes the small gap below inline images.
- **`button, input, textarea { font: inherit }`**: form controls don't inherit the page font by default; this fixes that.
- **links** use the accent colour with no underline, and get lighter on hover.
- **`ul[role='list']`** removes bullets only from lists explicitly marked `role="list"`. Safari's VoiceOver stops announcing a list as a list when its bullets are removed, so adding `role="list"` keeps it accessible.

### d) Accessibility helpers
- **`:focus-visible`** shows a thick amber outline when someone navigates **with the keyboard** (Tab), but not on mouse clicks. Keyboard users must always be able to see where they are. That's a WCAG requirement.
- **`.visually-hidden`** hides content visually but keeps it readable by screen readers, e.g. a label for an icon-only button. (`display: none` would hide it from screen readers too.)
- **`.skip-link`** is a "Skip to main content" link. It sits off-screen (`translateY(-200%)`) and slides into view when focused with Tab, so keyboard users can skip past the navbar. It's a standard accessibility pattern.

### e) Shared layout helpers
- **`.container`**: full width up to 1100px, centred (`margin-inline: auto`), with side padding.
- **`.section`**: vertical padding between page sections.
- **`.section-title`** plus **`::after`**: a heading with a small accent bar under it, drawn by a **pseudo-element**, so there's no extra HTML.
- **`margin-inline` / `padding-block`** are **logical properties**: inline means left and right, block means top and bottom (in left-to-right languages). They adapt automatically to right-to-left languages.

### f) Buttons and tags
- **`.btn`**: the base button. `inline-flex` centres an icon plus text, `min-height: 2.75rem` (44px) is the minimum **touch target size** recommended for mobile and accessibility, pill-shaped corners, and a 2px lift on hover.
- **`.btn-primary`** is filled in the accent colour (main actions like "Download résumé"). **`.btn-outline`** is transparent with an accent border (secondary actions) and fills in on hover.
- **`.tag`**: small pill badges for skills and the tech used in each project.
- This is the **BEM-ish modifier pattern**: a base class plus a variant class (`class="btn btn-primary"`).

### g) Scroll animation
```css
.reveal { opacity: 0; transform: translateY(24px); transition: ... 600ms; }
.reveal.is-visible { opacity: 1; transform: none; }
```
Elements start invisible and 24px lower. JavaScript using an **IntersectionObserver** (a browser API that reports when an element scrolls into view) adds `.is-visible`, so sections fade and slide in as you scroll. (Phase 1: CSS ready, JS not written yet.)

### h) Reduced motion
```css
@media (prefers-reduced-motion: reduce) { ... }
```
Some people turn on "reduce motion" in their operating system, for example because animations cause dizziness. This block turns off smooth scrolling, makes all animations and transitions effectively instant, and shows `.reveal` elements immediately. It's an accessibility best practice and a good point to raise in interviews.

### i) Responsive breakpoint
```css
@media (min-width: 768px) { .container { padding-inline: 2rem } .section { padding-block: 6rem } }
```
This is a **mobile-first** approach: the base styles target phones, and this media query adds more spacing on tablets and larger (768px and up). Mobile-first means small screens get the simplest CSS and larger screens add to it.

---

# 6. How the project was built (step by step)

### Phase 1: Setup & foundations
1. **Scaffold:** `npm create vite@latest`, choosing **React** and **JavaScript**. This generated `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `.gitignore`, `.oxlintrc.json` and `README.md`.
2. **Install:** `npm install` downloaded the packages into `node_modules/` and wrote `package-lock.json`.
3. **Clean up the template:** removed the demo counter, logos and template CSS, and set the name to `portfolio`.
4. **Customise `index.html`:** real title, Inter font, custom favicon.
5. **Write `index.css`:** tokens, light theme, reset, accessibility helpers, buttons, tags, animation classes.
6. **Create `src/data/portfolio.js`** with all the content.
7. **Replace `App.jsx`** with a placeholder that shows the data loads and the styles apply.
8. **Verify:** `npm run dev` (it runs), `npm run build` (it builds) and `npm run lint` (no errors).
9. **Git:** `git init`, then `git add .`, then `git commit -m "Scaffold Vite + React project with global styles and content data file"`.
10. **GitHub (2026-12-07):** created the repo `Dvp24/Portfolio` (SHA-1 hash algorithm, to match the local repo; no README, .gitignore or license, so the first push wouldn't conflict), then:
    ```
    git remote add origin https://github.com/Dvp24/portfolio.git
    git remote set-url origin https://Dvp24@github.com/Dvp24/Portfolio.git
    git push -u origin main
    ```
    The `Dvp24@` in the URL is needed because Git on this machine is otherwise signed in as a different GitHub account (Dvp2424), which got "Repository not found" and then "Permission denied (403)".

---

# 7. What happens when you run each command
| Command | What happens |
|---|---|
| `npm install` | Reads `package.json` and `package-lock.json` and downloads the packages into `node_modules/`. |
| `npm run dev` | Starts Vite's dev server at http://localhost:5173. The browser requests `index.html`, then `/src/main.jsx`. Vite compiles the JSX on the fly and the browser loads modules one by one. Saving a file triggers HMR. |
| `npm run build` | Vite (with Rolldown) starts from `index.html`, follows every import, compiles JSX, bundles and minifies the code, adds content hashes, copies `public/`, and writes the result to `dist/`. |
| `npm run preview` | Serves `dist/` locally, so you test the real production build. |
| `npm run lint` | Oxlint scans the source for rule violations. |

**Deployment (not done yet):** `dist/` is just static files, so it can be hosted for free on **Vercel, Netlify or GitHub Pages**. They run `npm run build` and serve `dist/`.

---

# 8. Not done yet
- No section components yet (navbar, hero, about, skills, projects, contact, footer).
- No theme toggle, mobile menu or scroll-reveal JavaScript; the CSS for them is ready.
- No missing-image fallbacks yet.
- Project details are TODO placeholders. No photo, résumé or screenshots in `public/` yet.
- The README is still Vite's default text.
- Not deployed.

---

# 9. Likely interview questions and short answers
- **"Why Vite?"** Instant dev server (native ES modules, no bundling in development), fast HMR, near-zero config, and very fast production builds with Rolldown. CRA is deprecated, and Next.js is more than a static one-page site needs.
- **"What does `createRoot` do?"** It creates a React root attached to a DOM element; `.render()` draws the component tree into it. It's the React 18+ API and supports concurrent rendering.
- **"What is StrictMode?"** A development-only wrapper that double-invokes renders and effects to expose side-effect bugs and warns about deprecated APIs. No effect in production.
- **"How do you handle theming?"** CSS custom properties on `:root`, overridden by `[data-theme='light']`. Switching changes one attribute and every component follows.
- **"How did you make it accessible?"** `lang` attribute, semantic `<main>`, a visible `:focus-visible` outline, a skip link, a `.visually-hidden` utility, `rem` font sizes, 44px touch targets, `prefers-reduced-motion` support, contrast-adjusted colours per theme, and `role="list"` for unstyled lists.
- **"How is it responsive?"** The viewport meta tag, mobile-first CSS, a `min-width: 768px` breakpoint, fluid type with `clamp()`, and `max-width: 100%` images.
- **"Where does the content come from?"** One data file, `portfolio.js`. Components map over its arrays, so content and presentation are separate.
- **"`dependencies` vs `devDependencies`?"** Runtime libraries (React) vs build-time tools (Vite, Oxlint, types).
- **"Why is `package-lock.json` committed?"** So every install, on your machine, a teammate's or a deploy server's, gets identical versions.
- **"What's the hash in `index-BgltOFa8.js`?"** A content hash for cache busting: long-term caching that's still safe after each deploy.
- **"`public/` vs `src/`?"** `public/` is copied as-is with a fixed URL; `src/` is processed, bundled and hashed.

---

# 10. Git cheat sheet (everyday commands)
| Task | Command |
|---|---|
| See what changed | `git status`, `git diff`, `git diff --staged` |
| History | `git log --oneline` |
| Save work | `git add .` → `git commit -m "Add hero section"` → `git push` |
| Get updates | `git pull` (or `git fetch` to look first) |
| New branch | `git switch -c feature/name`; back with `git switch main` |
| Merge a branch | on main: `git merge feature/name` |
| Discard edits to a file | `git restore <file>` (⚠️ permanent) |
| Unstage | `git restore --staged <file>` |
| Undo a pushed commit safely | `git revert <commit>` |
| Undo last local commit, keep changes | `git reset --soft HEAD~1` |
| Park work temporarily | `git stash` / `git stash pop` |
| Check the GitHub link | `git remote -v` |
