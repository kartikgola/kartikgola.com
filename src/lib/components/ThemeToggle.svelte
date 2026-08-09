<script>
	import { theme } from '$lib/stores/theme.js';

	// Label names the theme you will get, not the one you are in.
	$: next = $theme === 'dark' ? 'light' : 'dark';
</script>

<button class="control" on:click={theme.toggle} aria-label="Switch to {next} theme">
	<span class="sigil" aria-hidden="true">$</span>
	{next}
</button>

<style>
	.sigil {
		color: var(--text-faint);
	}

	button:hover .sigil,
	button:focus-visible .sigil {
		color: var(--accent);
	}
</style>
