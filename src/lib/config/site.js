export const SITE_CONFIG = {
	title: 'Kartik Gola',
	author: 'Kartik Gola',
	jobTitle: 'Software Engineer',
	description:
		'Kartik Gola is a software engineer with 9+ years of experience building distributed systems and backend infrastructure. Notes and articles from day-to-day engineering work.',
	url: 'https://kartikgola.com',
	email: 'kg@kartikgola.com',
	ogImage: '/og.png',
	twitterHandle: '@iamkartikgola',
	// Topics listed on the Person entity in structured data.
	knowsAbout: [
		'Distributed systems',
		'Backend engineering',
		'Data systems',
		'Observability',
		'Go',
		'Java',
		'Python',
		'JavaScript'
	],
	social: {
		github: 'https://github.com/kartikgola',
		linkedin: 'https://linkedin.com/in/kartikgola',
		twitter: 'https://twitter.com/iamkartikgola'
	}
};

export const PAGE_META = {
	home: {
		title: `${SITE_CONFIG.title} — Software Engineer, Distributed Systems`,
		description: SITE_CONFIG.description
	},
	about: {
		title: `About — ${SITE_CONFIG.title}`,
		description: `About ${SITE_CONFIG.author}, a software engineer building large-scale backend and distributed systems.`
	},
	posts: {
		title: `Log — ${SITE_CONFIG.title}`,
		description: `Every note and article by ${SITE_CONFIG.author} on distributed systems, backend engineering, data and observability.`
	},
	tags: {
		title: `Topics — ${SITE_CONFIG.title}`,
		description: `Notes and articles by ${SITE_CONFIG.author}, grouped by topic.`
	}
};

/** Absolute URL for a site path. Pages end in a slash; files do not. */
export const absolute = (path) => `${SITE_CONFIG.url}${path}`;
