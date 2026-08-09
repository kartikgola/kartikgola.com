<script>
	import '../app.css';
	import { onMount } from 'svelte';
	import KeyHelp from '$lib/components/KeyHelp.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { theme } from '$lib/stores/theme.js';
	import {
		handleKeydown,
		lineStep,
		register,
		scrollByPx,
		scrollToY,
		shortcutsEnabled
	} from '$lib/keys.js';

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

<!-- No header or footer: the page is the terminal session. Navigation lives in
     each page's CommandMenu; these are the only persistent controls. -->
<div class="controls">
	<div class="container inner">
		<KeyHelp />
		<ThemeToggle />
	</div>
</div>

<main class="container">
	<slot />
</main>

<style>
	/* Fixed so both stay reachable on a long post. The bar ignores the pointer so
	   it cannot swallow clicks on the content beneath it, and it borrows
	   .container to line up with the page's right edge. */
	.controls {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 20;
		padding-top: 14px;
		pointer-events: none;
	}

	.inner {
		display: flex;
		justify-content: flex-end;
		gap: 6px;
	}
</style>
