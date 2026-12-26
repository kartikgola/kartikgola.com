<script>
	import SEO from '$lib/components/SEO.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import { PAGE_META } from '$lib/config/site.js';
	import { blog, person, website } from '$lib/utils/schema.js';

	export let data;
</script>

<SEO
	title={PAGE_META.posts.title}
	description={PAGE_META.posts.description}
	path="/posts/"
	schema={[blog, website, person]}
/>

<h1 class="page-title">Log</h1>

<PostList posts={data.posts} head />
