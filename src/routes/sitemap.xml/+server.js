import { getAllPosts, getTags } from '$lib/utils/blog.js';
import { absolute } from '$lib/config/site.js';

export const prerender = true;

const newest = (posts) =>
	posts
		.map((post) => post.updated)
		.sort()
		.at(-1);

// lastmod is only given where it is true. Stamping the build time on every page
// teaches crawlers to ignore it.
export function GET() {
	const posts = getAllPosts();
	const tags = getTags();

	const urls = [
		{ path: '/', lastmod: newest(posts) },
		{ path: '/about/' },
		{ path: '/posts/', lastmod: newest(posts) },
		...(tags.length ? [{ path: '/tags/', lastmod: newest(posts) }] : []),
		...posts.map((post) => ({ path: `/posts/${post.slug}/`, lastmod: post.updated })),
		...tags
			.filter((tag) => tag.posts.length > 1)
			.map(({ tag, posts }) => ({ path: `/tags/${tag}/`, lastmod: newest(posts) }))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		({ path, lastmod }) =>
			`\t<url><loc>${absolute(path)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
