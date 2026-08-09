// Scrollback shown above each page's own prompt.
//
// Every entry is the command that ancestor page runs for itself, so clicking a
// line simply re-runs it — the same thing shell history recall does — and the
// command text always describes exactly where the click lands. (Listing the
// command you'd have typed to *leave* a directory reads backwards: a line
// saying `cd posts` that navigates home.)
//
// Derived from the route rather than real session history, so a refresh or a
// shared deep link shows exactly the same trail.

const HOME = { cwd: '~', command: 'cd ~', href: '/' };
// Run from ~, so the prompt is still ~ — the cd is part of the command, and the
// working directory only becomes ~/posts afterwards.
const POSTS = { cwd: '~', command: 'cd posts && ls -l', href: '/posts' };

export const TRAILS = {
	home: [],
	about: [HOME],
	posts: [HOME],
	post: [HOME, POSTS],
	tag: [HOME, POSTS]
};
