<script>
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>{$page.status}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<h1 class="page-title">
	{$page.status === 404 ? 'There’s no page at this address' : 'Something went wrong'}
</h1>
<p>Try <a href="/posts/">the log</a>, which lists everything on this site.</p>
