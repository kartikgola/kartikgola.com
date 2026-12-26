import { getPage } from '$lib/utils/blog.js';
import { error } from '@sveltejs/kit';

export function load() {
	const page = getPage('about');
	if (!page) throw error(404, 'about.md not found');
	return { page };
}
