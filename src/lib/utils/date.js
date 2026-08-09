// Kept separate from blog.js so components can format dates without pulling the
// markdown pipeline (marked + Prism) into the client bundle.

export function formatShortDate(date) {
	return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
