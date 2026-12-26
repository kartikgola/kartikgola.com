import { getAllPosts, getPostSource } from '$lib/utils/blog.js';
import { SITE_CONFIG, absolute } from '$lib/config/site.js';
import { error } from '@sveltejs/kit';

// See the note in posts/[slug]: an empty route cannot claim to prerender.
export const prerender = getAllPosts().length > 0;

export function entries() {
	return getAllPosts().map(({ slug }) => ({ slug }));
}

/** The post as plain markdown, for tools and agents that prefer it to HTML. */
export function GET({ params }) {
	const post = getPostSource(params.slug);
	if (!post) throw error(404, 'Post not found');

	const updated = post.updated === post.date ? '' : `\nUpdated: ${post.updated}`;
	const body = `# ${post.title}

> ${post.excerpt}

Author: ${SITE_CONFIG.author}
Published: ${post.date}${updated}
Canonical: ${absolute(`/posts/${post.slug}/`)}

${post.markdown}
`;

	return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
