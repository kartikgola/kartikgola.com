<script>
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import SEO from '$lib/components/SEO.svelte';
	import SectionTrace from '$lib/components/SectionTrace.svelte';
	import { SITE_CONFIG } from '$lib/config/site.js';
	import { register } from '$lib/keys.js';
	import { formatDate, formatOffset } from '$lib/utils/date.js';
	import { blog, blogPosting, breadcrumbs, person, website } from '$lib/utils/schema.js';

	export let data;

	$: post = data.post;

	onMount(() =>
		register([
			{ keys: ['q', 'Escape'], hint: 'back to the log', group: 'Go', run: () => goto('/posts/') }
		])
	);
</script>

<SEO
	title="{post.title} — {SITE_CONFIG.title}"
	shareTitle={post.title}
	description={post.excerpt}
	path="/posts/{post.slug}/"
	{post}
	schema={[
		blogPosting(post),
		breadcrumbs([
			['Log', '/posts/'],
			[post.title, `/posts/${post.slug}/`]
		]),
		person,
		blog,
		website
	]}
/>

<article>
	<header>
		<p class="offset">{formatOffset(post.offset)}</p>
		<h1 class="page-title">{post.title}</h1>
		<p class="meta">
			<a href="/about/" rel="author">{SITE_CONFIG.author}</a>
			<time datetime={post.date}>{formatDate(post.date)}</time>
			{#if post.updated !== post.date}
				<span>Updated <time datetime={post.updated}>{formatDate(post.updated)}</time></span>
			{/if}
			<span>{post.minutes} min read</span>
		</p>
	</header>

	{#if data.supersededBy}
		<p class="notice">
			This is out of date. Read
			<a href="/posts/{data.supersededBy.slug}/"
				>{formatOffset(data.supersededBy.offset)}: {data.supersededBy.title}</a
			> instead.
		</p>
	{/if}
	{#if data.supersedes}
		<p class="notice">
			Replaces
			<a href="/posts/{data.supersedes.slug}/"
				>{formatOffset(data.supersedes.offset)}: {data.supersedes.title}</a
			>.
		</p>
	{/if}

	{#if post.type === 'article' && post.sections.length > 2}
		<SectionTrace sections={post.sections} />
	{/if}

	<div class="prose">
		{@html post.content}
	</div>

	{#if post.tags.length}
		<ul class="tags" aria-label="Topics">
			{#each post.tags as tag}
				<li><a href="/tags/{tag}/">{tag}</a></li>
			{/each}
		</ul>
	{/if}
</article>

{#if data.older || data.newer}
	<nav aria-label="Adjacent posts">
		{#if data.older}
			<a href="/posts/{data.older.slug}/">
				<span>Older, {formatOffset(data.older.offset)}</span>
				{data.older.title}
			</a>
		{/if}
		{#if data.newer}
			<a class="newer" href="/posts/{data.newer.slug}/">
				<span>Newer, {formatOffset(data.newer.offset)}</span>
				{data.newer.title}
			</a>
		{/if}
	</nav>
{/if}

<style>
	header {
		margin-bottom: 2.25rem;
	}

	.offset {
		color: var(--accent);
		font-family: var(--font-mono);
		font-size: 15px;
		margin-bottom: 0.5rem;
	}

	h1.page-title {
		margin-bottom: 0.9rem;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.1rem 1.1rem;
		color: var(--text-dim);
		font-size: 14px;
	}

	.meta a {
		color: var(--text);
	}

	.notice {
		background: var(--surface);
		border-radius: var(--radius);
		padding: 0.8rem 1rem;
		margin-bottom: 1.75rem;
		font-size: 15px;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.1rem;
		list-style: none;
		margin-top: 2.5rem;
		font-size: 15px;
	}

	nav {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 1.5rem;
		margin-top: 2.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--border);
	}

	nav a {
		color: var(--text);
		line-height: 1.4;
	}

	nav a:hover {
		color: var(--accent);
	}

	nav span {
		display: block;
		color: var(--text-dim);
		font-size: 14px;
		margin-bottom: 0.2rem;
	}

	.newer {
		grid-column: 2;
		text-align: right;
	}
</style>
