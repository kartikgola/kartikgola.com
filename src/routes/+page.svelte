<script>
	import SEO from '$lib/components/SEO.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import { PAGE_META } from '$lib/config/site.js';
	import { person, website } from '$lib/utils/schema.js';

	export let data;
</script>

<SEO
	title={PAGE_META.home.title}
	description={PAGE_META.home.description}
	path="/"
	schema={[website, person]}
/>

<h1>
	I’m Kartik Gola, a software engineer building large-scale distributed systems. This is what I
	learn along the way.
</h1>

<PostList posts={data.posts} head />

{#if data.total > data.posts.length}
	<p><a href="/posts/">All {data.total} posts</a></p>
{/if}

<style>
	h1 {
		font-size: clamp(1.3rem, 1.1rem + 0.9vw, 1.6rem);
		font-weight: 400;
		letter-spacing: -0.01em;
		line-height: 1.35;
		max-width: 27em;
		margin-bottom: 2.25rem;
		text-wrap: pretty;
	}

	p {
		margin-top: 1.25rem;
	}
</style>
