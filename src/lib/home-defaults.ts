/**
 * The home page as it was when it moved into the CMS: the content of the
 * `pages` entry "home". `pnpm schema:sync` creates the entry from this, and
 * the site falls back to it while the entry doesn't exist. After that, edit
 * the home page in the CMS, not here.
 */
export const HOME_SLUG = "home";
export const HOME_TITLE = "Valeria Viana Gusmao";
export const HOME_DESCRIPTION =
	"Engineering leader, builder, writer and speaker with over 18 years of experience in the tech industry.";

let key = 0;
const k = () => `home${++key}`;
const span = (text: string) => ({ _type: "span", _key: k(), text, marks: [] });
const block = (style: string, ...lines: string[]) => ({
	_type: "block",
	_key: k(),
	style,
	markDefs: [],
	// Line breaks inside a paragraph are "\n" spans, as the editor stores them.
	children: lines.flatMap((line, i) => (i ? [span("\n"), span(line)] : [span(line)])),
});

export const HOME_CONTENT = [
	{
		_type: "hero",
		_key: k(),
		image: "/valeria.png",
		alt: "Valeria Viana Gusmao",
		badge: "/logo.svg",
		badgeAlt: "Female behind a laptop with a heart",
		eyebrow: "Hi, I'm Valeria",
		text: "Engineering leader, builder, writer and speaker with 18+ years in tech.\nHead of Web at Strawberry, CTO at Fynn.",
	},
	block("h2", "Engineer → Leader → Human"),
	block(
		"normal",
		"The part that I like the most is the moment everything finally makes sense.",
		"Early in my career it used to be about solving a tricky coding problem.",
	),
	block("normal", "Nowadays it's almost entirely about matching the right problem with the right person, and nudging both in the right direction."),
	block("normal", "This website is where I write about these moments."),
	{ _type: "postList", _key: k(), title: "Recent Thoughts", count: 3, featured: true, showAll: true },
	{
		_type: "talkList",
		_key: k(),
		title: "Speaking",
		intro: "Talks and podcast panels on engineering leadership, delegation, scaling teams and AI productivity.",
	},
	{
		_type: "newsletter",
		_key: k(),
		title: "Subscribe",
		text: "Get a digest of new and trending articles, tips & tricks straight to your inbox.\nNo more than once a week.",
	},
];
