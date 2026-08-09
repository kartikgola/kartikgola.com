import { getPost, getAllPosts } from '$lib/utils/blog.js';
import { error } from '@sveltejs/kit';

// SvelteKit 1 fails the build if a route is marked prerenderable but yields no
// pages, so an empty src/posts would break `npm run build`. Only claim to be
// prerenderable when there is something to prerender.
export const prerender = (await getAllPosts()).length > 0;

export async function entries() {
	const posts = await getAllPosts();
	return posts.map((post) => ({
		slug: post.slug
	}));
}

export async function load({ params }) {
	const post = await getPost(params.slug);

	if (!post) {
		throw error(404, 'Post not found');
	}

	// The command menu offers the next post down the list, so a reader can keep
	// going without stepping back up to the directory.
	const posts = await getAllPosts();
	const index = posts.findIndex((p) => p.slug === params.slug);
	const next = posts[index + 1] ?? null;

	return {
		post,
		next: next && { slug: next.slug }
	};
}
