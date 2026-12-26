import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			// GitHub Pages serves this, with a 404 status, for unknown paths.
			fallback: '404.html',
			precompress: false,
			// posts/[slug] and tags/[tag] turn themselves off when there is nothing
			// to prerender (see their +page.server.js). strict would then fail the
			// build for those routes being "dynamic", which is the state we want.
			strict: false
		})
	}
};

export default config;
