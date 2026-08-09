module.exports = {
	root: true,
	extends: ['eslint:recommended', 'plugin:svelte/recommended', 'prettier'],
	parserOptions: {
		sourceType: 'module',
		ecmaVersion: 2022
	},
	env: {
		browser: true,
		es2022: true,
		node: true
	},
	rules: {
		// Markdown is rendered to HTML at build time and injected with {@html}.
		'svelte/no-at-html-tags': 'off',

		// `const { body, ...rest } = post` is how fields get dropped from a
		// payload; the omitted key is deliberately unused.
		'no-unused-vars': ['error', { ignoreRestSiblings: true, argsIgnorePattern: '^_' }]
	}
};
