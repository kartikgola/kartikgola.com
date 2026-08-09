<script>
	import SEO from '$lib/components/SEO.svelte';
	import Prompt from '$lib/components/Prompt.svelte';
	import CommandMenu from '$lib/components/CommandMenu.svelte';
	import Pager from '$lib/components/Pager.svelte';
	import { formatShortDate } from '$lib/utils/date.js';
	import { PAGE_META, SITE_CONFIG } from '$lib/config/site.js';
	import { TRAILS } from '$lib/config/nav.js';

	export let data;

	$: commands = [
		...(data.posts.length
			? [
					{
						cmd: `cat ${data.posts[0].slug}.md`,
						hint: 'newest',
						href: `/posts/${data.posts[0].slug}`
					}
			  ]
			: []),
		{ cmd: 'cd ..', hint: 'back to ~', href: '/' }
	];
</script>

<SEO
	title={PAGE_META.posts.title}
	description={PAGE_META.posts.description}
	url="{SITE_CONFIG.url}/posts"
/>

<Prompt trail={TRAILS.posts} cwd="~" command="cd posts && ls -l" />

<h1 class="sr-only">Posts</h1>

{#if data.posts.length}
	<div class="listing">
		<p class="total">total {data.posts.length}</p>
		<ul>
			{#each data.posts as post}
				<li>
					<span class="perms" aria-hidden="true">-rw-r--r--</span>
					<span class="size">{post.lines}</span>
					<span class="date">{post.date ? formatShortDate(post.date) : ''}</span>
					<a class="file" href="/posts/{post.slug}">{post.slug}.md</a>
				</li>
			{/each}
		</ul>
	</div>
{:else}
	<p class="empty">total 0</p>
{/if}

<CommandMenu cwd="~/posts" items={commands} />

<Pager file="~/posts" href="/" target="~" />

<style>
	.listing,
	.empty {
		font-family: var(--font-mono);
		font-size: 12.5px;
		line-height: 1.9;
	}

	.total,
	.empty {
		color: var(--text-faint);
	}

	ul {
		list-style: none;
	}

	/* A fixed template is what keeps the columns aligned from row to row. */
	li {
		display: grid;
		grid-template-columns: 6.5rem 3rem 4rem minmax(0, 1fr);
		gap: 1rem;
	}

	.perms {
		color: var(--text-faint);
	}

	.size {
		color: var(--text-dim);
		text-align: right;
	}

	.date {
		color: var(--text-dim);
	}

	.file {
		color: var(--accent);
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	@media (max-width: 640px) {
		li {
			grid-template-columns: 2.5rem 3.5rem minmax(0, 1fr);
			gap: 0.75rem;
		}

		.perms {
			display: none;
		}
	}
</style>
