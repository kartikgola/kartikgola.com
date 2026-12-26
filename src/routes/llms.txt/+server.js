import { getAllPosts } from '$lib/utils/blog.js';
import { SITE_CONFIG, absolute } from '$lib/config/site.js';

export const prerender = true;

function section(title, posts) {
	if (!posts.length) return '';
	const lines = posts.map(
		(post) =>
			`- [${post.title}](${absolute(`/posts/${post.slug}.md`)}): ${post.excerpt} (${post.date})`
	);
	return `\n## ${title}\n\n${lines.join('\n')}\n`;
}

/** Plain-text index of the site for AI agents. See https://llmstxt.org. */
export function GET() {
	const posts = getAllPosts();
	const articles = posts.filter((post) => post.type === 'article');
	const notes = posts.filter((post) => post.type === 'note');

	const body = `# ${SITE_CONFIG.title}

> ${SITE_CONFIG.description}

## Site

- [About](${absolute('/about/')}): background and contact details
- [Log](${absolute('/posts/')}): every post, newest first
- [RSS](${absolute('/rss.xml')}): full-text feed
${section('Articles', articles)}${section('Notes', notes)}`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
