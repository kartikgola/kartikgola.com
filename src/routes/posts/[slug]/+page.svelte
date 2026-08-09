<script>
	import SEO from '$lib/components/SEO.svelte';
	import Prompt from '$lib/components/Prompt.svelte';
	import CommandMenu from '$lib/components/CommandMenu.svelte';
	import Pager from '$lib/components/Pager.svelte';
	import { SITE_CONFIG } from '$lib/config/site.js';
	import { TRAILS } from '$lib/config/nav.js';

	export let data;

	$: post = data.post;
	$: commands = [
		...(data.next
			? [{ cmd: `cat ${data.next.slug}.md`, hint: 'next post', href: `/posts/${data.next.slug}` }]
			: []),
		{ cmd: 'cd ..', hint: 'back to ~/posts', href: '/posts' }
	];
</script>

<SEO
	title="{post.title} — {SITE_CONFIG.title}"
	description={post.excerpt}
	url="{SITE_CONFIG.url}/posts/{post.slug}"
	type="article"
	publishedDate={post.date}
	tags={post.tags}
/>

<Prompt trail={TRAILS.post} cwd="~/posts" command="cat {post.slug}.md" />

<article>
	<!-- `cat` prints the frontmatter too, which is how the date and tags stay
	     visible without the page adding any chrome of its own. -->
	<pre class="frontmatter">{post.frontmatter}</pre>

	<div class="prose">
		{@html post.content}
	</div>
</article>

<CommandMenu cwd="~/posts" items={commands} />

<Pager file="{post.slug}.md" href="/posts" target="~/posts" />
