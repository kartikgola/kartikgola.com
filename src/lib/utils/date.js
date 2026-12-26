// Kept separate from blog.js so components can format without pulling the
// markdown pipeline (marked + Prism) into the client bundle.

// Dates are date-only strings, which parse as UTC. Formatting in UTC too keeps
// the day from slipping for readers west of Greenwich.
export function formatDate(date) {
	return new Date(date).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	});
}

/** Log offset as printed, e.g. 14 -> `0014`. */
export function formatOffset(offset) {
	return String(offset).padStart(4, '0');
}
