<script>
	import SEO from '$lib/components/SEO.svelte';
	import Prompt from '$lib/components/Prompt.svelte';
	import CommandMenu from '$lib/components/CommandMenu.svelte';
	import Pager from '$lib/components/Pager.svelte';
	import { formatShortDate } from '$lib/utils/date.js';
	import { SITE_CONFIG } from '$lib/config/site.js';
	import { TRAILS } from '$lib/config/nav.js';

	export let data;

	const commands = [
		{ cmd: 'ls -l', hint: 'all posts', href: '/posts' },
		{ cmd: 'cd ~', hint: 'back home', href: '/' }
	];
</script>

<SEO
	title="#{data.tag} — {SITE_CONFIG.title}"
	description="Posts tagged {data.tag} by {SITE_CONFIG.author}."
	url="{SITE_CONFIG.url}/tags/{data.tag.toLowerCase()}"
/>

<Prompt trail={TRAILS.tag} cwd="~/posts" command="grep -l '#{data.tag}' *.md" />

<h1 class="sr-only">Posts tagged {data.tag}</h1>

<div class="listing">
	<ul>
		{#each data.posts as post}
			<li>
				<span class="size">{post.lines}</span>
				<span class="date">{post.date ? formatShortDate(post.date) : ''}</span>
				<a class="file" href="/posts/{post.slug}">{post.slug}.md</a>
			</li>
		{/each}
	</ul>
</div>

<CommandMenu cwd="~/posts" items={commands} />

<Pager file="#{data.tag}" href="/posts" target="~/posts" />

<style>
	.listing {
		font-family: var(--font-mono);
		font-size: 12.5px;
		line-height: 1.9;
	}

	ul {
		list-style: none;
	}

	li {
		display: grid;
		grid-template-columns: 3rem 4rem minmax(0, 1fr);
		gap: 1rem;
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
	}
</style>
