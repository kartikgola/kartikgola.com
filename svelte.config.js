import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: null,
			precompress: false,
			// posts/[slug] and tags/[tag] turn themselves off when there is nothing
			// to prerender (see their +page.server.js). strict would then fail the
			// build for those routes being "dynamic", which is the state we want.
			strict: false
		})
	}
};

export default config;
