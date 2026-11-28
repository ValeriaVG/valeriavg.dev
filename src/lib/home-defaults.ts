/**
 * Home page copy as it was when it moved into the CMS. Used to create the
 * `home` entry (`pnpm schema:sync`) and as a fallback while it doesn't exist.
 * After that, edit the copy in the CMS, not here.
 */
export const HOME_SLUG = "home";

export const HOME_DEFAULTS = {
	greeting: "Hi, I'm Valeria",
	tagline: "Engineering leader, builder, writer and speaker with 18+ years in tech.",
	roles: "Head of Web at Strawberry, CTO at Fynn.",
	description: "Engineering leader, builder, writer and speaker with over 18 years of experience in the tech industry.",
	philosophy_title: "Engineer → Leader → Human",
	/** Markdown; stored in the CMS as Portable Text. */
	philosophy: [
		"The part that I like the most is the moment everything finally makes sense.\\",
		"Early in my career it used to be about solving a tricky coding problem.",
		"",
		"Nowadays it's almost entirely about matching the right problem with the right person, and nudging both in the right direction.",
		"",
		"This website is where I write about these moments.",
	].join("\n"),
	talks_intro: "Talks and podcast panels on engineering leadership, delegation, scaling teams and AI productivity.",
};
