<script>
	import { page } from '$app/stores';

	/** Working directory, mirroring where you are in the site, e.g. `~/posts`. */
	export let cwd = '~';
	/** The command that produced this page, e.g. `ls -l`. */
	export let command;
	/**
	 * Scrollback, oldest first. Each entry is `{ cwd, command, href }` and is an
	 * ancestor page's own command, so clicking the line re-runs it and lands
	 * exactly where the command says.
	 */
	export let trail = [];

	// trailingSlash is 'always', so paths need normalising before comparison.
	const strip = (path) => (path.length > 1 ? path.replace(/\/$/, '') : path);

	// `~` is the site root; every segment after it maps onto a route, which makes
	// the path itself the breadcrumb.
	$: segments = cwd.split('/').map((label, i, all) => ({
		label,
		href: i === 0 ? '/' : `/${all.slice(1, i + 1).join('/')}`
	}));
</script>

<div class="session">
	{#each trail as step}
		<a class="history" href={step.href} aria-label="Run {step.command} again">
			<span class="cwd">{step.cwd}</span>
			<span class="sigil">$</span>
			<span class="cmd">{step.command}</span>
		</a>
	{/each}

	<p class="prompt">
		<span class="cwd">
			{#each segments as segment, i}
				{#if i > 0}
					<span class="sep" aria-hidden="true">/</span>
				{/if}
				{#if strip(segment.href) === strip($page.url.pathname)}
					<span class="seg here" aria-current="page">{segment.label}</span>
				{:else}
					<a class="seg" href={segment.href}>{segment.label}</a>
				{/if}
			{/each}
		</span>
		<span class="sigil">$</span>
		<span class="cmd">{command}</span>
	</p>
</div>

<style>
	.session {
		font-family: var(--font-mono);
		font-size: 12.5px;
		line-height: 1.9;
		margin-bottom: 1.5em;
	}

	/* Scrollback reads as spent output: dimmed until you reach for it. */
	.history {
		display: block;
		text-decoration: none;
		opacity: 0.45;
		padding: 0 8px;
		margin-left: -8px;
		border-radius: 5px;
	}

	.history:hover,
	.history:focus-visible {
		opacity: 1;
		background: var(--surface);
		outline: none;
	}

	.history .cwd,
	.prompt .cwd {
		color: var(--ok);
		font-weight: 600;
	}

	/* inline-flex so the whitespace between segments in the markup is dropped and
	   the path renders as one unbroken string. */
	.prompt .cwd {
		display: inline-flex;
		align-items: baseline;
	}

	.seg,
	.sep {
		color: var(--ok);
		font-weight: 600;
	}

	a.seg {
		text-decoration: none;
		border-bottom: 1px dashed color-mix(in srgb, var(--ok) 45%, transparent);
	}

	a.seg:hover,
	a.seg:focus-visible {
		border-bottom-style: solid;
		background: color-mix(in srgb, var(--ok) 12%, transparent);
	}

	.sigil {
		color: var(--text-faint);
	}

	.cmd {
		color: var(--text);
	}

	.history:hover .cmd,
	.history:focus-visible .cmd {
		text-decoration: underline;
	}
</style>
