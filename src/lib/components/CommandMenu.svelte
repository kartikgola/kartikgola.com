<script>
	export let cwd = '~';
	/**
	 * Commands available from here, each `{ cmd, hint, href }`. With no site
	 * header, this is the only navigation — every page needs at least one item
	 * or it becomes a dead end.
	 */
	export let items = [];
</script>

<nav aria-label="Available commands">
	<p class="prompt">
		<span class="cwd">{cwd}</span>
		<span class="sigil">$</span>
		<span class="cursor" aria-hidden="true" />
	</p>

	<ul>
		{#each items as item}
			<li>
				<a href={item.href}>
					<span class="cmd">{item.cmd}</span>
					<span class="hint">{item.hint}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	nav {
		font-family: var(--font-mono);
		font-size: 12px;
		margin-top: 4em;
		padding-top: 1.5em;
		border-top: 1px solid var(--border);
	}

	.prompt {
		margin-bottom: 0.6em;
	}

	/* The real prompt is at the top of the page; this one is an affordance, so
	   it stays quiet rather than repeating the green cwd. */
	.cwd,
	.sigil {
		color: var(--text-faint);
	}

	/* Steady by default: a looping blink is the loudest thing on a page and was
	   pulling attention away from the output above it. It only animates once you
	   are actually looking at the menu. */
	.cursor {
		display: inline-block;
		width: 7px;
		height: 14px;
		vertical-align: -2px;
		background: var(--text-faint);
	}

	nav:hover .cursor,
	nav:focus-within .cursor {
		background: var(--accent);
		animation: blink 1.1s steps(1) infinite;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	ul {
		list-style: none;
	}

	a {
		display: grid;
		grid-template-columns: minmax(0, 18rem) minmax(0, 1fr);
		gap: 12px;
		width: 100%;
		padding: 4px 8px;
		margin-left: -8px;
		border-radius: 5px;
		text-decoration: none;
		color: inherit;
	}

	a:hover,
	a:focus-visible {
		background: var(--surface);
		outline: none;
	}

	/* At rest these sat at the same colour and weight as the filenames in the
	   output above, so they competed with the content. They earn the accent only
	   on hover. --text-dim still clears AA, unlike dimming with opacity. */
	.cmd {
		color: var(--text-dim);
		font-weight: 500;
	}

	a:hover .cmd,
	a:focus-visible .cmd {
		color: var(--accent);
		text-decoration: underline;
	}

	.hint {
		color: var(--text-faint);
	}

	@media (max-width: 640px) {
		a {
			grid-template-columns: minmax(0, 1fr);
			gap: 1px;
		}
	}
</style>
