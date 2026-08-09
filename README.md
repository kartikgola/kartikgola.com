# kartikgola.com

Personal site and blog. SvelteKit, prerendered to static files, deployed to GitHub Pages.

The homepage is a `neofetch`-style card; the blog is styled to read like a GitHub gist.

## Develop

```bash
npm install
npm run dev
```

| Command                           | Does                                |
| --------------------------------- | ----------------------------------- |
| `npm run dev`                     | Dev server on http://localhost:5173 |
| `npm run build`                   | Static build into `build/`          |
| `npm run preview`                 | Serve the production build          |
| `npm run check`                   | Svelte + TypeScript diagnostics     |
| `npm run lint` / `npm run format` | Prettier + ESLint                   |

## Writing a post

Add a markdown file to `src/posts/`. The filename becomes the slug, so
`raft-leader-election.md` is served at `/posts/raft-leader-election`.

```markdown
---
title: 'Raft Leader Election'
date: '2026-05-03'
excerpt: 'Notes on how Raft keeps one leader per term.'
tags: ['distributed-systems', 'consensus']
draft: false
---

Body starts here.
```

`draft: true` hides a post from the index, tag pages, and the sitemap.

Fenced code blocks render as gist-style blocks with a file bar and line numbers.
The info string is `language [filename]`:

````markdown
```go raft/election.go
func (n *Node) becomeCandidate() { ... }
```
````

Highlighting runs at build time, so no syntax-highlighting JavaScript is sent to
the browser.

## Layout

Every page is a shell command and its output. The prompt's working directory
mirrors the route, and each page's `CommandMenu` is the only navigation — there
is no header or footer.

```
src/
├── app.css                     design tokens, gist + prose + Prism styles
├── app.html                    shell; sets the theme before first paint
├── posts/*.md                  blog content
├── content/about.md            the About page, printed by `cat about.md`
├── lib/
│   ├── components/
│   │   ├── Prompt.svelte       scrollback + the current `cwd $ command` line
│   │   ├── CommandMenu.svelte  trailing prompt; the site's navigation
│   │   ├── Pager.svelte        pinned status line, q/Esc to go up
│   │   └── SEO.svelte          meta tags + BlogPosting JSON-LD
│   ├── config/
│   │   ├── site.js             site metadata + homepage PROFILE
│   │   └── nav.js              scrollback trail per route
│   ├── stores/theme.js         light/dark, persisted to localStorage
│   └── utils/
│       ├── blog.js             markdown pipeline (build time only)
│       └── date.js             date formatting (safe for the client bundle)
└── routes/
    ├── +page.svelte            `cd ~` — the login banner
    ├── about/                  `cat about.md`
    ├── posts/                  `ls -l` + `cat <slug>.md`
    ├── tags/[tag]/             `grep -l '#tag' *.md`
    └── sitemap.xml/
```

`blog.js` pulls in `marked` and `prismjs`, so it must only ever be imported from
`+page.server.js` files. Importing it into a component would ship both libraries
to the browser — that is why date helpers live in `date.js`.

`posts/[slug]` and `tags/[tag]` set `prerender` to false when there is nothing to
generate, so the build still succeeds with an empty `src/posts`. That is also why
`adapter-static` runs with `strict: false`.

## Editing the homepage

Everything on the homepage comes from `PROFILE` in `src/lib/config/site.js`. Edit
the values there rather than the markup. The ASCII logo lives in
`src/routes/+page.svelte`.

## Theming

Colors are CSS custom properties in `src/app.css`, defined once for `:root` and
overridden under `[data-theme='dark']`. Fonts are system stacks — no web fonts.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes `build/` to GitHub Pages. `static/CNAME` holds the custom domain.

## License

MIT
