import { getTags } from '$lib/utils/blog.js';

export function load() {
	return { tags: getTags().map(({ tag, posts }) => ({ tag, count: posts.length })) };
}
