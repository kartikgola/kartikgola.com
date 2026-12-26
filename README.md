# kartikgola.com

Personal site and blog. SvelteKit, prerendered to static files, deployed to GitHub Pages.

The site is an append-only log: every post has a permanent number, its offset.
Short notes and long articles share one stream.

## Develop

```bash
npm install
npm run dev
```

| Command                           | Does                                           |
| --------------------------------- | ---------------------------------------------- |
| `npm run dev`                     | Dev server on http://localhost:5173            |
| `npm run build`                   | Static build into `build/`                     |
| `npm run preview`                 | Serve the production build                     |
| `npm run new "Title"`             | Creates a draft post with the next free offset |
| `npm run check`                   | Svelte + TypeScript diagnostics                |
| `npm run lint` / `npm run format` | Prettier + ESLint                              |

## Writing a post

```bash
npm run new "Raft leader election"            # a note
npm run new "Raft leader election" article    # an article
```

This creates `src/posts/raft-leader-election.md`, served at
`/posts/raft-leader-election/`:

```markdown
---
offset: 14
type: article
title: Raft leader election
date: 2026-05-03
updated: 2026-05-10
excerpt: Raft keeps one leader per term by requiring a majority vote.
tags: [distributed-systems, consensus]
supersedes: 9
draft: false
---

Body starts here. The page prints the title, so begin with a paragraph.
```

| Field        | Notes                                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `offset`     | Required and unique. Sets the order. Never change it after publishing.                                                   |
| `type`       | `note` (default) or `article`. Articles are larger in lists, and get a section trace once they have three `##` headings. |
| `excerpt`    | Required. It is the search, social and feed description, so state the answer in one sentence.                            |
| `updated`    | Optional. Set it when you make a real change; it feeds `dateModified` and the sitemap.                                   |
| `supersedes` | Optional. The offset of a post this one corrects. Both posts link to each other.                                         |
| `draft`      | `true` shows the post on the dev server only.                                                                            |

A missing or invalid field fails the build with the file name and the reason.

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

```
scripts/new-post.mjs            `npm run new`
src/
├── app.css                     design tokens, code block + prose + Prism styles
├── app.html                    shell; sets the theme before first paint
├── posts/*.md                  posts
├── content/about.md            the About page
├── lib/
│   ├── components/
│   │   ├── PostList.svelte     the log listing, used by home, posts and topics
│   │   ├── SectionTrace.svelte an article's table of contents, drawn as a trace
│   │   ├── KeyHelp.svelte      the `?` dialog
│   │   └── SEO.svelte          meta tags + JSON-LD
│   ├── config/site.js          site metadata, profile links, page titles
│   ├── keys.js                 keyboard shortcut registry
│   ├── stores/theme.js         light/dark, persisted to localStorage
│   └── utils/
│       ├── blog.js             markdown pipeline and validation (build time only)
│       ├── schema.js           schema.org nodes
│       └── date.js             formatting (safe for the client bundle)
└── routes/                     pages, plus sitemap.xml, rss.xml, llms.txt
```

`blog.js` pulls in `marked` and `prismjs`, so it must only ever be imported from
`+page.server.js` and `+server.js` files. Importing it into a component would
ship both libraries to the browser.

`posts/[slug]`, `posts/[slug].md` and `tags/[tag]` set `prerender` to false when
there is nothing to generate, so the build still succeeds with an empty
`src/posts`. That is also why `adapter-static` runs with `strict: false`.

## Discoverability

- Every page has a unique title, description, canonical URL and social card.
- JSON-LD links each post to one `Person` entity, defined in `schema.js`.
- `/sitemap.xml` gives `lastmod` only where the real date is known.
- Topics with a single post are `noindex` and left out of the sitemap.
- `/rss.xml` carries full text. `/llms.txt` indexes the site for AI agents, and
  each post is also available as markdown at `/posts/<slug>.md`.

Cloudflare can prepend its own rules to `static/robots.txt` and block AI crawlers
at the edge. Check the live `/robots.txt`, not only the file here.

## Theming

Colors are CSS custom properties in `src/app.css`, defined once for `:root` and
overridden under `[data-theme='dark']`. Fonts are system stacks — no web fonts.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes `build/` to GitHub Pages. `static/CNAME` holds the custom domain.

## License

MIT
