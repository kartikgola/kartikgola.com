// schema.org nodes. Entities reference each other by @id so search engines and
// answer engines resolve every post to the same author and site.
import { SITE_CONFIG, absolute } from '$lib/config/site.js';

const PERSON_ID = absolute('/#person');
const SITE_ID = absolute('/#website');
const BLOG_ID = absolute('/posts/#blog');

export const person = {
	'@type': 'Person',
	'@id': PERSON_ID,
	name: SITE_CONFIG.author,
	url: absolute('/'),
	jobTitle: SITE_CONFIG.jobTitle,
	knowsAbout: SITE_CONFIG.knowsAbout,
	sameAs: Object.values(SITE_CONFIG.social)
};

export const website = {
	'@type': 'WebSite',
	'@id': SITE_ID,
	name: SITE_CONFIG.title,
	url: absolute('/'),
	description: SITE_CONFIG.description,
	inLanguage: 'en',
	publisher: { '@id': PERSON_ID }
};

export const blog = {
	'@type': 'Blog',
	'@id': BLOG_ID,
	name: `${SITE_CONFIG.title} — Log`,
	url: absolute('/posts/'),
	inLanguage: 'en',
	author: { '@id': PERSON_ID },
	isPartOf: { '@id': SITE_ID }
};

export const profilePage = {
	'@type': 'ProfilePage',
	'@id': absolute('/about/'),
	url: absolute('/about/'),
	name: `About ${SITE_CONFIG.author}`,
	mainEntity: { '@id': PERSON_ID },
	isPartOf: { '@id': SITE_ID }
};

export function blogPosting(post) {
	const url = absolute(`/posts/${post.slug}/`);

	return {
		'@type': 'BlogPosting',
		'@id': `${url}#post`,
		headline: post.title,
		description: post.excerpt,
		url,
		mainEntityOfPage: url,
		image: absolute(SITE_CONFIG.ogImage),
		datePublished: post.date,
		dateModified: post.updated,
		inLanguage: 'en',
		wordCount: post.words,
		keywords: post.tags,
		author: { '@id': PERSON_ID },
		publisher: { '@id': PERSON_ID },
		isPartOf: { '@id': BLOG_ID }
	};
}

/** @param {[string, string][]} trail name and path pairs, outermost first */
export function breadcrumbs(trail) {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: trail.map(([name, path], i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name,
			item: absolute(path)
		}))
	};
}
