<script>
	import { onMount } from 'svelte';
	import { bindings, register, shortcutsEnabled } from '$lib/keys.js';

	let dialog;

	function open() {
		dialog?.showModal();
	}

	// Native <dialog> gives focus trapping, Escape-to-close, and focus restore
	// for free — worth more than a hand-rolled modal.
	onMount(() => register([{ keys: ['?'], hint: 'this list', group: 'Help', run: open }]));

	// Grouped straight from the registry: a key that is not bound cannot appear.
	$: groups = $bindings.reduce((acc, b) => {
		(acc[b.group] ??= []).push(b);
		return acc;
	}, {});
</script>

<button class="control open" on:click={open} aria-label="Keyboard shortcuts" aria-haspopup="dialog">
	?
</button>

<dialog bind:this={dialog} aria-label="Keyboard shortcuts">
	<div class="head">
		<span class="title">Keyboard shortcuts</span>
		<button class="close" on:click={() => dialog.close()} aria-label="Close">esc</button>
	</div>

	{#each Object.entries(groups) as [group, items]}
		<p class="group">{group}</p>
		<dl>
			{#each items as item}
				<dt>
					{#each item.keys as key}<kbd>{key === 'Escape' ? 'esc' : key}</kbd>{/each}
				</dt>
				<dd>{item.hint}</dd>
			{/each}
		</dl>
	{/each}

	<div class="foot">
		<span>Single-key shortcuts</span>
		<button class="control" on:click={shortcutsEnabled.toggle}>
			{$shortcutsEnabled ? 'on' : 'off'}
		</button>
	</div>
</dialog>

<style>
	/* No keyboard, nothing to help with. */
	@media (hover: none) and (pointer: coarse) {
		.open {
			display: none;
		}
	}

	dialog {
		width: min(26rem, calc(100vw - 2rem));
		/* The global `* { margin: 0 }` reset kills <dialog>'s default margin:auto,
		   which is what centres a modal — put it back explicitly. */
		margin: auto;
		max-height: calc(100vh - 4rem);
		overflow-y: auto;
		padding: 16px 18px;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--text);
		font-size: 14px;
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 0.45);
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 14px;
	}

	.title {
		color: var(--accent);
		font-weight: 700;
	}

	.close {
		font-family: inherit;
		font-size: 12px;
		color: var(--text-faint);
		background: none;
		border: 1px solid var(--border);
		border-radius: 5px;
		padding: 2px 7px;
		cursor: pointer;
	}

	.close:hover,
	.close:focus-visible {
		color: var(--accent);
		border-color: var(--accent);
	}

	.group {
		color: var(--text-faint);
		font-size: 12px;
		margin: 14px 0 6px;
	}

	.group:first-of-type {
		margin-top: 0;
	}

	dl {
		display: grid;
		grid-template-columns: 5.5rem 1fr;
		gap: 5px 12px;
		align-items: baseline;
	}

	dt {
		display: flex;
		gap: 4px;
	}

	dd {
		color: var(--text-dim);
	}

	kbd {
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--text);
		background: var(--bg);
		border: 1px solid var(--border-strong);
		border-bottom-width: 2px;
		border-radius: 4px;
		padding: 0 5px;
	}

	.foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-top: 18px;
		padding-top: 12px;
		border-top: 1px solid var(--border);
		color: var(--text-faint);
		font-size: 13px;
	}
</style>
