<script>
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import KeyHelp from '$lib/components/KeyHelp.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { SITE_CONFIG } from '$lib/config/site.js';
	import { theme } from '$lib/stores/theme.js';
	import {
		handleKeydown,
		lineStep,
		register,
		scrollByPx,
		scrollToY,
		shortcutsEnabled
	} from '$lib/keys.js';

	const NAV = [
		{ label: 'Log', href: '/posts/', match: /^\/posts/ },
		{ label: 'Topics', href: '/tags/', match: /^\/tags/ },
		{ label: 'About', href: '/about/', match: /^\/about/ }
	];

	onMount(() => {
		theme.initialize();
		shortcutsEnabled.initialize();

		// less/vim motions — the muscle memory this site's readers already have.
		return register([
			{ keys: ['j'], hint: 'line down', group: 'Move', run: () => scrollByPx(lineStep()) },
			{ keys: ['k'], hint: 'line up', group: 'Move', run: () => scrollByPx(-lineStep()) },
			{
				keys: ['d'],
				hint: 'half page down',
				group: 'Move',
				run: () => scrollByPx(window.innerHeight / 2)
			},
			{
				keys: ['u'],
				hint: 'half page up',
				group: 'Move',
				run: () => scrollByPx(-window.innerHeight / 2)
			},
			{
				keys: ['f'],
				hint: 'page down',
				group: 'Move',
				run: () => scrollByPx(window.innerHeight * 0.9)
			},
			{
				keys: ['b'],
				hint: 'page up',
				group: 'Move',
				run: () => scrollByPx(-window.innerHeight * 0.9)
			},
			{ keys: ['g'], hint: 'top', group: 'Move', run: () => scrollToY(0) },
			{
				keys: ['G'],
				hint: 'bottom',
				group: 'Move',
				run: () => scrollToY(document.documentElement.scrollHeight)
			}
		]);
	});
</script>

<svelte:window on:keydown={handleKeydown} />

<svelte:head>
	<link rel="alternate" type="application/rss+xml" title={SITE_CONFIG.title} href="/rss.xml" />
</svelte:head>

<a class="skip" href="#content">Skip to content</a>

<header class="container">
	<a class="name" href="/">{SITE_CONFIG.title}</a>
	<nav aria-label="Main">
		{#each NAV as { label, href, match }}
			<a {href} aria-current={match.test($page.url.pathname) ? 'page' : undefined}>{label}</a>
		{/each}
	</nav>
	<div class="controls">
		<KeyHelp />
		<ThemeToggle />
	</div>
</header>

<main id="content" class="container">
	<slot />
</main>

<footer class="container">
	<a href={SITE_CONFIG.social.github} rel="me">GitHub</a>
	<a href={SITE_CONFIG.social.linkedin} rel="me">LinkedIn</a>
	<a href={SITE_CONFIG.social.twitter} rel="me">X</a>
	<a href="mailto:{SITE_CONFIG.email}">Email</a>
	<a href="/rss.xml" data-sveltekit-reload>RSS</a>
</footer>

<style>
	header {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem 1.25rem;
		padding-top: 1.75rem;
	}

	.name {
		color: var(--text);
		font-weight: 650;
		font-size: 1.05rem;
		margin-right: auto;
	}

	nav {
		display: flex;
		gap: 1.25rem;
	}

	nav a,
	footer a {
		color: var(--text-dim);
		font-size: 15px;
		padding: 0.35rem 0;
	}

	nav a:hover,
	footer a:hover {
		color: var(--accent);
	}

	nav a[aria-current] {
		color: var(--text);
		box-shadow: 0 2px 0 var(--accent);
	}

	.controls {
		display: flex;
		gap: 6px;
	}

	footer {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.25rem;
		padding-block: 1.25rem 2.5rem;
	}

	.skip {
		position: absolute;
		left: -999px;
	}

	.skip:focus {
		left: 1rem;
		top: 0.5rem;
		padding: 0.4rem 0.8rem;
		background: var(--bg);
		z-index: 30;
	}

	@media (max-width: 560px) {
		nav {
			order: 3;
			width: 100%;
		}
	}
</style>
