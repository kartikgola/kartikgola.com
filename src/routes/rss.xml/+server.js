import { getFullPosts } from '$lib/utils/blog.js';
import { SITE_CONFIG, absolute } from '$lib/config/site.js';

export const prerender = true;

const escapeXml = (text) =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cdata = (html) => `<![CDATA[${html.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

/** Feed readers show the HTML away from the site, so links must be absolute. */
const absolutise = (html, url) =>
	html
		.replace(/(href|src)="\/(?!\/)/g, `$1="${SITE_CONFIG.url}/`)
		.replace(/href="#/g, `href="${url}#`);

function item(post) {
	const url = absolute(`/posts/${post.slug}/`);
	return [
		'<item>',
		`<title>${escapeXml(post.title)}</title>`,
		`<link>${url}</link>`,
		`<guid>${url}</guid>`,
		`<pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
		`<description>${escapeXml(post.excerpt)}</description>`,
		...post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`),
		`<content:encoded>${cdata(absolutise(post.content, url))}</content:encoded>`,
		'</item>'
	].join('\n');
}

export function GET() {
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(SITE_CONFIG.title)}</title>
<link>${absolute('/')}</link>
<atom:link href="${absolute('/rss.xml')}" rel="self" type="application/rss+xml" />
<description>${escapeXml(SITE_CONFIG.description)}</description>
<language>en</language>
${getFullPosts().map(item).join('\n')}
</channel>
</rss>`;

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
