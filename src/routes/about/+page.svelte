<script>
	import SEO from '$lib/components/SEO.svelte';
	import Prompt from '$lib/components/Prompt.svelte';
	import CommandMenu from '$lib/components/CommandMenu.svelte';
	import Pager from '$lib/components/Pager.svelte';
	import { PAGE_META, SITE_CONFIG } from '$lib/config/site.js';
	import { TRAILS } from '$lib/config/nav.js';

	export let data;

	const commands = [
		{ cmd: 'cd posts && ls -l', hint: 'writing', href: '/posts' },
		{ cmd: 'cd ~', hint: 'back home', href: '/' }
	];
</script>

<SEO
	title={PAGE_META.about.title}
	description={data.page.description || PAGE_META.about.description}
	url="{SITE_CONFIG.url}/about"
/>

<Prompt trail={TRAILS.about} cwd="~" command="cat about.md" />

<article>
	<pre class="frontmatter">{data.page.frontmatter}</pre>

	<div class="prose">
		{@html data.page.content}
	</div>
</article>

<CommandMenu cwd="~" items={commands} />

<Pager file="about.md" href="/" target="~" />
