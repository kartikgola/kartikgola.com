<script>
	import SEO from '$lib/components/SEO.svelte';
	import { PAGE_META } from '$lib/config/site.js';

	export let data;
</script>

<SEO
	title={PAGE_META.tags.title}
	description={PAGE_META.tags.description}
	path="/tags/"
	noindex={!data.tags.length}
/>

<h1 class="page-title">Topics</h1>

<ul>
	{#each data.tags as { tag, count }}
		<li><a href="/tags/{tag}/">{tag}</a> <span>{count}</span></li>
	{:else}
		<li>Topics will appear here with the first post.</li>
	{/each}
</ul>

<style>
	ul {
		list-style: none;
	}

	li {
		padding: 0.35rem 0;
	}

	span {
		color: var(--text-dim);
		font-size: 14px;
		margin-left: 0.4rem;
	}
</style>
