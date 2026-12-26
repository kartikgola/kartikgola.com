<script>
	import { SITE_CONFIG, absolute } from '$lib/config/site.js';

	/** Text of the <title> element. */
	export let title;
	export let description;
	/** Site path of this page, with its trailing slash, e.g. `/posts/`. */
	export let path;
	/** Title for social cards, when it should differ from <title>. */
	export let shareTitle = title;
	/** Set on post pages; adds the article:* tags and the markdown alternate. */
	export let post = null;
	/** schema.org nodes for this page, from utils/schema.js. */
	export let schema = [];
	export let noindex = false;

	$: url = absolute(path);

	// Emitted as one @html string rather than a real <script> element: Svelte
	// tooling tries to parse expressions inside <script> tags as JavaScript.
	// Escaping `<` in the payload stops a title or tag from closing the tag
	// early, and the closing tag is split so it is not literal in this file.
	$: jsonLdTag = schema.length
		? `<script type="application/ld+json">${JSON.stringify({
				'@context': 'https://schema.org',
				'@graph': schema
		  }).replace(/</g, '\\u003c')}</${'script'}>`
		: '';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={SITE_CONFIG.author} />
	<meta
		name="robots"
		content={noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large'}
	/>
	<link rel="canonical" href={url} />

	<meta property="og:type" content={post ? 'article' : 'website'} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={shareTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content={SITE_CONFIG.title} />
	<meta property="og:image" content={absolute(SITE_CONFIG.ogImage)} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="{SITE_CONFIG.author}, {SITE_CONFIG.jobTitle}" />

	{#if post}
		<meta property="article:published_time" content={post.date} />
		<meta property="article:modified_time" content={post.updated} />
		<meta property="article:author" content={absolute('/about/')} />
		{#each post.tags as tag}
			<meta property="article:tag" content={tag} />
		{/each}
		<link rel="alternate" type="text/markdown" href={absolute(`/posts/${post.slug}.md`)} />
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:creator" content={SITE_CONFIG.twitterHandle} />

	{@html jsonLdTag}
</svelte:head>
