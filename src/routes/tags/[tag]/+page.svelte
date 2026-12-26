<script>
	import SEO from '$lib/components/SEO.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import { SITE_CONFIG } from '$lib/config/site.js';
	import { breadcrumbs } from '$lib/utils/schema.js';

	export let data;
</script>

<!-- A topic with one post only duplicates that post, so it stays out of search
     until there is a second. sitemap.xml applies the same rule. -->
<SEO
	title="{data.tag} — {SITE_CONFIG.title}"
	description="Notes and articles about {data.tag} by {SITE_CONFIG.author}."
	path="/tags/{data.tag}/"
	noindex={data.posts.length < 2}
	schema={[
		breadcrumbs([
			['Topics', '/tags/'],
			[data.tag, `/tags/${data.tag}/`]
		])
	]}
/>

<h1 class="page-title">{data.tag}</h1>

<PostList posts={data.posts} />
