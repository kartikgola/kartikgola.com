import { getAllPosts } from '$lib/utils/blog.js';

export function load() {
	return { posts: getAllPosts() };
}
