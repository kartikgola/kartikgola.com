// npm run new "Title of the post" [article]
// Creates a draft in src/posts with the next free offset.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const [title, type = 'note'] = process.argv.slice(2);
if (!title || !['note', 'article'].includes(type)) {
	console.error('Usage: npm run new "Title of the post" [article]');
	process.exit(1);
}

const slug = title
	.toLowerCase()
	.replace(/['’]/g, '')
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/^-|-$/g, '');
if (!slug) {
	console.error('The title needs at least one letter or digit for its URL.');
	process.exit(1);
}

const dir = new URL('../src/posts/', import.meta.url);
const offsets = readdirSync(dir)
	.filter((name) => name.endsWith('.md'))
	.map((name) => Number(readFileSync(new URL(name, dir), 'utf8').match(/^offset:\s*(\d+)/m)?.[1]))
	.filter(Boolean);

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
	.map((n) => String(n).padStart(2, '0'))
	.join('-');

const content = `---
offset: ${Math.max(0, ...offsets) + 1}
type: ${type}
title: ${title}
date: ${date}
excerpt: One sentence that answers what the reader came for.
tags: []
draft: true
---

`;

// wx: never overwrite a post that already has this slug.
writeFileSync(new URL(`${slug}.md`, dir), content, { flag: 'wx' });
console.log(`Created src/posts/${slug}.md`);
