<script>
	import { theme } from '$lib/stores/theme.js';
</script>

<!-- Both labels are in the markup and CSS picks one from data-theme, which is set
     before first paint, so the button never changes width on hydration. -->
<button class="control" on:click={theme.toggle}>
	<span class="to-dark">Dark</span>
	<span class="to-light">Light</span>
	<span class="sr-only">theme</span>
</button>

<style>
	.to-light,
	:global([data-theme='dark']) .to-dark {
		display: none;
	}

	:global([data-theme='dark']) .to-light {
		display: inline;
	}
</style>
