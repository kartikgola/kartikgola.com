<script>
	import '../app.css';
	import { onMount } from 'svelte';
	import { theme } from '$lib/stores/theme.js';

	onMount(theme.initialize);
</script>

<!-- No header or footer: the page is the terminal session. Navigation lives in
     each page's CommandMenu. -->
<main class="container">
	<slot />
</main>
