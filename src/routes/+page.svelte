<script>
	import SEO from '$lib/components/SEO.svelte';
	import Prompt from '$lib/components/Prompt.svelte';
	import CommandMenu from '$lib/components/CommandMenu.svelte';
	import { PAGE_META, PROFILE, SITE_CONFIG } from '$lib/config/site.js';

	const logo = `██╗  ██╗ ██████╗
██║ ██╔╝██╔════╝
█████╔╝ ██║  ███╗
██╔═██╗ ██║   ██║
██║  ██╗╚██████╔╝
╚═╝  ╚═╝ ╚═════╝`;

	const commands = [
		{ cmd: 'cd posts', hint: 'writing', href: '/posts' },
		{ cmd: 'cat about.md', hint: 'longer bio', href: '/about' },
		{ theme: true, hint: 'switch colours' }
	];
</script>

<SEO title={PAGE_META.home.title} description={PAGE_META.home.description} url={SITE_CONFIG.url} />

<Prompt cwd="~" command="cd ~" />

<!-- The banner a shell prints on login. -->
<section class="motd">
	<pre class="logo" aria-hidden="true">{logo}</pre>

	<div class="info">
		<h1 class="who">
			<span class="user">{PROFILE.user}</span><span class="at">@</span><span class="user"
				>{PROFILE.host}</span
			>
		</h1>
		<p class="rule" aria-hidden="true">───────────────</p>

		<dl>
			{#each PROFILE.info as [key, value]}
				<dt>{key}</dt>
				<dd>{value}</dd>
			{/each}

			<dt>Links</dt>
			<dd class="links">
				<a href={SITE_CONFIG.social.github}>github</a>
				<span aria-hidden="true">·</span>
				<a href={SITE_CONFIG.social.linkedin}>linkedin</a>
				<span aria-hidden="true">·</span>
				<a href={SITE_CONFIG.social.twitter}>x</a>
				<span aria-hidden="true">·</span>
				<a href="mailto:{SITE_CONFIG.email}">email</a>
			</dd>
		</dl>

		<div class="palette" aria-hidden="true">
			<span /><span /><span /><span /><span /><span /><span /><span />
		</div>
	</div>
</section>

<CommandMenu cwd="~" items={commands} />

<style>
	.motd {
		display: flex;
		gap: 2.25rem;
		align-items: flex-start;
		flex-wrap: wrap;
		font-family: var(--font-mono);
		font-size: 13px;
		line-height: 1.6;
	}

	.logo {
		font-family: inherit;
		font-size: 12px;
		/* Block rows must not be separated or the letterforms break apart. */
		line-height: 1;
		color: var(--accent);
		white-space: pre;
		flex: none;
		margin-top: 2px;
	}

	.info {
		flex: 1;
		min-width: 280px;
	}

	.who {
		font-size: inherit;
		font-family: inherit;
		font-weight: 700;
	}

	.who .user {
		color: var(--accent);
	}

	.who .at {
		color: var(--text-faint);
		font-weight: 400;
	}

	.rule {
		color: var(--text-faint);
		margin-bottom: 0.5em;
	}

	dl {
		display: grid;
		grid-template-columns: 4.75rem 1fr;
		column-gap: 0.75rem;
	}

	dt {
		color: var(--accent);
		font-weight: 600;
	}

	dd {
		color: var(--text);
		min-width: 0;
	}

	dd a {
		color: var(--text);
		border-bottom: 1px solid var(--border-strong);
	}

	dd a:hover {
		color: var(--accent);
		border-color: var(--accent);
		text-decoration: none;
	}

	.links span {
		color: var(--text-faint);
	}

	.palette {
		display: flex;
		gap: 5px;
		margin-top: 1.5em;
	}

	.palette span {
		width: 22px;
		height: 13px;
		border-radius: 3px;
	}

	.palette span:nth-child(1) {
		background: #e06c75;
	}
	.palette span:nth-child(2) {
		background: #d19a66;
	}
	.palette span:nth-child(3) {
		background: #e5c07b;
	}
	.palette span:nth-child(4) {
		background: #98c379;
	}
	.palette span:nth-child(5) {
		background: #56b6c2;
	}
	.palette span:nth-child(6) {
		background: #61afef;
	}
	.palette span:nth-child(7) {
		background: #c678dd;
	}
	.palette span:nth-child(8) {
		background: var(--text-faint);
	}

	@media (max-width: 640px) {
		.motd {
			gap: 1.5rem;
		}

		.logo {
			font-size: 10px;
		}

		.info {
			min-width: 0;
		}

		dl {
			grid-template-columns: 4.25rem 1fr;
		}
	}
</style>
