import { getAllPosts } from '$lib/utils/blog.js';

const LATEST = 10;

export function load() {
	const posts = getAllPosts();
	return { posts: posts.slice(0, LATEST), total: posts.length };
}
