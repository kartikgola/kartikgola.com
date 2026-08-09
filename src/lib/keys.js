import { writable, get } from 'svelte/store';
import { browser } from '$app/environment';

const STORAGE_KEY = 'shortcuts';

/**
 * WCAG 2.1.4 (Character Key Shortcuts): single-character shortcuts must be
 * switchable off. The help dialog exposes this, and the `?` button next to it
 * stays clickable so the switch is always reachable without a keystroke.
 */
function createEnabled() {
	const { subscribe, set, update } = writable(true);

	return {
		subscribe,
		initialize: () => {
			if (browser) set(localStorage.getItem(STORAGE_KEY) !== 'off');
		},
		toggle: () =>
			update((on) => {
				if (browser) localStorage.setItem(STORAGE_KEY, on ? 'off' : 'on');
				return !on;
			})
	};
}

export const shortcutsEnabled = createEnabled();

/** @typedef {{ keys: string[], hint: string, group: string, run: () => void }} Binding */

const registry = writable(/** @type {Binding[]} */ ([]));

/** Read-only view, used by the help dialog so it can never list a key that is
 *  not actually bound. */
export const bindings = { subscribe: registry.subscribe };

/**
 * Registers bindings and returns an unregister function, so a component can
 * clean up in onMount's teardown.
 * @param {Binding[]} items
 */
export function register(items) {
	registry.update((all) => [...all, ...items]);
	return () => registry.update((all) => all.filter((item) => !items.includes(item)));
}

/** Single global handler. Every guard lives here rather than in each component. */
export function handleKeydown(event) {
	// Let browser and OS chords through untouched.
	if (event.metaKey || event.ctrlKey || event.altKey) return;

	const el = event.target;
	if (
		el instanceof HTMLElement &&
		(el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
	) {
		return;
	}

	// A modal owns the keyboard while it is open; <dialog> handles Escape itself.
	if (document.querySelector('dialog[open]')) return;

	// Escape is not a character key, so 2.1.4 does not cover it and it keeps
	// working as an escape hatch even with shortcuts switched off.
	if (!get(shortcutsEnabled) && event.key !== 'Escape') return;

	const match = get(registry).find((item) => item.keys.includes(event.key));
	if (!match) return;

	event.preventDefault();
	match.run();
}

/**
 * Scrolling helpers shared by the motion keys.
 *
 * Deliberately instant rather than smooth: a pager jumps, and smooth scrolling
 * queues an animation per keypress, so holding `j` lags behind the keyboard.
 * Being instant also means there is no motion to reduce.
 */
export function scrollByPx(px) {
	window.scrollBy({ top: px, behavior: 'auto' });
}

export function scrollToY(y) {
	window.scrollTo({ top: y, behavior: 'auto' });
}

/** One `line` for j/k, derived from the body's own line-height. */
export function lineStep() {
	const lh = parseFloat(getComputedStyle(document.body).lineHeight);
	return Math.round((Number.isFinite(lh) ? lh : 25) * 2);
}
