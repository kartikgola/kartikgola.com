import { getPost, getAllPosts } from '$lib/utils/blog.js';
import { error } from '@sveltejs/kit';

// SvelteKit 1 fails the build if a route is marked prerenderable but yields no
// pages, so an empty src/posts would break `npm run build`. Only claim to be
// prerenderable when there is something to prerender.
export const prerender = getAllPosts().length > 0;

export function entries() {
	return getAllPosts().map(({ slug }) => ({ slug }));
}

export function load({ params }) {
	const result = getPost(params.slug);
	if (!result) throw error(404, 'Post not found');
	return result;
}
