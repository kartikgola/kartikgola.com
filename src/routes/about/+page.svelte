<script>
	import SEO from '$lib/components/SEO.svelte';
	import { PAGE_META } from '$lib/config/site.js';
	import { person, profilePage, website } from '$lib/utils/schema.js';

	export let data;
</script>

<SEO
	title={PAGE_META.about.title}
	description={data.page.description || PAGE_META.about.description}
	path="/about/"
	schema={[profilePage, person, website]}
/>

<h1 class="page-title">{data.page.title}</h1>

<div class="prose">
	{@html data.page.content}
</div>
