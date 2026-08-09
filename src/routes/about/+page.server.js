import { getPage } from '$lib/utils/blog.js';
import { error } from '@sveltejs/kit';

export async function load() {
	const page = await getPage('about');

	if (!page) {
		throw error(404, 'about.md not found');
	}

	return { page };
}
