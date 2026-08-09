<script>
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { register } from '$lib/keys.js';

	/** Name shown on the left, e.g. `raft-leader-election.md`. */
	export let file;
	/** Where `q` and the quit link go. */
	export let href;
	/** Destination described on the quit control, e.g. `~/posts`. */
	export let target;

	let scrollable = true;
	let percent = 0;

	// Rendered by default so it still works without JS; JS then hides it on pages
	// short enough not to scroll, the way `less` doesn't page a file that fits.
	function measure() {
		const max = document.documentElement.scrollHeight - window.innerHeight;
		scrollable = max > 40;
		percent = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 100;
	}

	// Registered even when the bar is hidden: a short page still has a parent to
	// go up to. Guards and the listener itself live in keys.js.
	onMount(() => {
		measure();
		return register([
			{ keys: ['q', 'Escape'], hint: `up to ${target}`, group: 'Navigate', run: () => goto(href) }
		]);
	});
</script>

<svelte:window on:scroll={measure} on:resize={measure} />

{#if scrollable}
	<!-- Spacer keeps the fixed bar from covering the end of the document. -->
	<div class="spacer" aria-hidden="true" />

	<div class="pager">
		<!-- Reuses .container so the bar lines up with the page content exactly,
		     rather than recomputing the same centring from 100vw. -->
		<div class="container inner">
			<span class="file">{file}</span>
			<span class="percent" aria-hidden="true">{percent === 100 ? 'END' : `${percent}%`}</span>
			<a class="quit" {href}>
				<span class="key">q</span>
				<span class="word">quit</span>
				<span class="sr-only">to {target}</span>
			</a>
		</div>
	</div>
{/if}

<style>
	.spacer {
		height: 3.25rem;
	}

	.pager {
		position: fixed;
		inset: auto 0 0 0;
		z-index: 10;
		padding: 8px 0;
		background: var(--surface);
		border-top: 1px solid var(--border);
		font-family: var(--font-mono);
		font-size: 11.5px;
	}

	.inner {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	.file {
		color: var(--accent);
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.percent {
		color: var(--text-dim);
		font-variant-numeric: tabular-nums;
	}

	.quit {
		margin-left: auto;
		display: flex;
		align-items: center;
		gap: 0.4em;
		color: var(--text-dim);
		text-decoration: none;
		padding: 2px 8px;
		margin-right: -8px;
		border-radius: 5px;
		white-space: nowrap;
	}

	.quit:hover,
	.quit:focus-visible {
		color: var(--accent);
		background: var(--bg);
	}

	.key {
		color: var(--text);
		font-weight: 700;
		border: 1px solid var(--border-strong);
		border-radius: 4px;
		padding: 0 5px;
	}

	.quit:hover .key,
	.quit:focus-visible .key {
		border-color: var(--accent);
		color: var(--accent);
	}

	@media (max-width: 640px) {
		/* Horizontal padding comes from .container, same as the page content. */
		.inner {
			gap: 0.85rem;
		}

		/* No keyboard on a phone, so the key cap is noise — the tap target stays. */
		.key {
			display: none;
		}
	}
</style>
