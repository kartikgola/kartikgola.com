export const SITE_CONFIG = {
	title: 'Kartik Gola',
	author: 'Kartik Gola',
	description:
		'Kartik Gola — senior software engineer working on distributed systems and backend infrastructure.',
	url: 'https://kartikgola.com',
	email: 'kg@kartikgola.com',
	social: {
		github: 'https://github.com/kartikgola',
		linkedin: 'https://linkedin.com/in/kartikgola',
		twitter: 'https://twitter.com/iamkartikgola'
	}
};

// Drives the neofetch-style homepage. Edit these values, not the markup.
export const PROFILE = {
	user: 'kg',
	host: 'web',
	info: [
		['Role', 'Software Engineer'],
		['Focus', 'Distributed Systems · Data · Observability'],
		['Uptime', '9+ years'],
		['Stack', 'Go · Java · Python · JavaScript'],
		['Shell', 'zsh · bash'],
		['Status', 'open to interesting problems']
	]
};

export const PAGE_META = {
	home: {
		title: `${SITE_CONFIG.title} — Software Engineer`,
		description: SITE_CONFIG.description
	},
	about: {
		title: `About — ${SITE_CONFIG.title}`,
		description: `About ${SITE_CONFIG.author}, a senior software engineer building large-scale backend and distributed systems.`
	},
	posts: {
		title: `Posts — ${SITE_CONFIG.title}`,
		description: `Notes and write-ups by ${SITE_CONFIG.author} on distributed systems, backend engineering, and the occasional detour.`
	}
};
