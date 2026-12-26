import { getTags } from '$lib/utils/blog.js';
import { error } from '@sveltejs/kit';

// See the note in posts/[slug]: with no tagged posts there is nothing to
// prerender, and claiming otherwise fails the build.
export const prerender = getTags().length > 0;

export function entries() {
	return getTags().map(({ tag }) => ({ tag }));
}

export function load({ params }) {
	const match = getTags().find(({ tag }) => tag === params.tag);
	if (!match) throw error(404, `No posts about ${params.tag}`);
	return match;
}
