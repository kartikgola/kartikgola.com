<script>
	import { SITE_CONFIG } from '$lib/config/site.js';

	export let title = SITE_CONFIG.title;
	export let description = SITE_CONFIG.description;
	export let url = SITE_CONFIG.url;
	export let type = 'website';
	export let publishedDate = null;
	export let tags = [];

	$: jsonLd =
		type === 'article'
			? {
					'@context': 'https://schema.org',
					'@type': 'BlogPosting',
					headline: title,
					description,
					url,
					datePublished: publishedDate,
					keywords: tags.join(', '),
					author: {
						'@type': 'Person',
						name: SITE_CONFIG.author,
						url: SITE_CONFIG.url
					}
			  }
			: null;

	// Emitted as one @html string rather than a real <script> element: Svelte
	// tooling tries to parse expressions inside <script> tags as JavaScript.
	// Escaping `<` in the payload stops a title or tag from closing the tag
	// early, and the closing tag is split so it is not literal in this file.
	$: jsonLdTag = jsonLd
		? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(
				/</g,
				'\\u003c'
		  )}</${'script'}>`
		: '';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={SITE_CONFIG.author} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content={type} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content={SITE_CONFIG.title} />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />

	{@html jsonLdTag}
</svelte:head>
