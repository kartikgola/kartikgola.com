import { getAllPosts } from '$lib/utils/blog.js';
import { SITE_CONFIG } from '$lib/config/site.js';

export const prerender = true;

export async function GET() {
	const posts = await getAllPosts();
	const tags = [...new Set(posts.flatMap((post) => post.tags))];
	const now = new Date().toISOString();

	const urls = [
		{ path: '', lastmod: now },
		{ path: '/about', lastmod: now },
		{ path: '/posts', lastmod: now },
		...posts.map((post) => ({
			path: `/posts/${post.slug}`,
			lastmod: new Date(post.date).toISOString()
		})),
		...tags.map((tag) => ({ path: `/tags/${tag.toLowerCase()}`, lastmod: now }))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		({ path, lastmod }) =>
			`\t<url><loc>${SITE_CONFIG.url}${path}</loc><lastmod>${lastmod}</lastmod></url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
