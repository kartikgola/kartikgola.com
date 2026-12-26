<script>
	import { formatDate, formatOffset } from '$lib/utils/date.js';

	/** Post summaries, newest first. */
	export let posts;
	/** Draw the line marking the head of the log. */
	export let head = false;
	/** Heading level for titles, so the outline stays valid on each page. */
	export let level = 2;
</script>

{#if head}
	<div class="head" aria-hidden="true"><span>head</span><i /></div>
{/if}

<ol reversed>
	{#each posts as post}
		<li class:article={post.type === 'article'}>
			<span class="offset">{formatOffset(post.offset)}</span>
			<div>
				<svelte:element this={`h${level}`}>
					<a href="/posts/{post.slug}/">{post.title}</a>
				</svelte:element>
				{#if post.type === 'article'}
					<p>{post.excerpt} <span class="time">{post.minutes} min</span></p>
				{/if}
			</div>
			<time datetime={post.date}>{formatDate(post.date)}</time>
		</li>
	{:else}
		<li>
			<span class="offset">0000</span>
			<p>Nothing written yet. The first post will appear here.</p>
		</li>
	{/each}
</ol>

<style>
	.head,
	li {
		display: grid;
		grid-template-columns: 3.25rem minmax(0, 1fr) auto;
		gap: 0 0.9rem;
	}

	.head {
		align-items: center;
		grid-template-columns: 3.25rem minmax(0, 1fr);
		color: var(--accent);
		font-family: var(--font-mono);
		font-size: 13px;
		margin-bottom: 0.4rem;
	}

	.head i {
		height: 2px;
		background: var(--accent);
	}

	ol {
		list-style: none;
	}

	li {
		align-items: baseline;
		padding: 0.7rem 0;
	}

	.offset {
		color: var(--accent);
		font-family: var(--font-mono);
		font-size: 14px;
	}

	li :global(h2),
	li :global(h3) {
		font-size: 1rem;
		font-weight: 400;
		line-height: 1.45;
	}

	.article :global(h2),
	.article :global(h3) {
		font-size: 1.2rem;
		font-weight: 650;
		line-height: 1.3;
	}

	a {
		color: var(--text);
	}

	a:hover {
		color: var(--accent);
	}

	p,
	time {
		color: var(--text-dim);
		font-size: 14px;
	}

	p {
		margin-top: 0.2rem;
	}

	.time,
	time {
		white-space: nowrap;
	}

	@media (max-width: 560px) {
		li {
			grid-template-columns: 2.6rem minmax(0, 1fr);
		}

		.head {
			grid-template-columns: 2.6rem minmax(0, 1fr);
		}

		time {
			grid-column: 2;
			font-size: 13px;
		}
	}
</style>
