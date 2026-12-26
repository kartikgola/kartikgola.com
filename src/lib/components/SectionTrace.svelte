<script>
	/**
	 * Table of contents drawn as a trace: each bar starts where the section
	 * starts and is as long as the section, as a share of the whole article.
	 * @type {{ id: string, title: string, start: number, width: number }[]}
	 */
	export let sections;
</script>

<nav aria-label="Sections">
	<ol>
		{#each sections as section}
			<li>
				<a href="#{section.id}">
					<span>{section.title}</span>
					<span class="lane" aria-hidden="true">
						<i style="margin-left: {section.start}%; width: {section.width}%" />
					</span>
				</a>
			</li>
		{/each}
	</ol>
</nav>

<style>
	nav {
		margin: 0 0 2.5rem;
		padding: 0.6rem 0;
		border-block: 1px solid var(--border);
	}

	ol {
		list-style: none;
	}

	a {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 1.25rem;
		align-items: center;
		padding: 0.3rem 0;
		color: var(--text-dim);
		font-size: 14px;
	}

	a:hover {
		color: var(--accent);
	}

	i {
		display: block;
		height: 8px;
		min-width: 4px;
		border-radius: 2px;
		background: var(--accent);
		opacity: 0.55;
	}

	a:hover i {
		opacity: 1;
	}
</style>
