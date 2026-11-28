import { getArticlesByPubDate } from "lib/content";
import { html } from "hono/html";
export const generateFeed = async () =>
	`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
	<title>ValeriaVG</title>
	<subtitle>Collection of tutorials, essays and articles about things I've learned along the way.</subtitle>
	<link href="https://valeriavg.dev/feed.xml" rel="self" />
	<link href="https://valeriavg.dev/" />
	<id>urn:uuid:0623df77-4f14-442d-a72b-e7fd2f4ac96a</id>
	<updated>${new Date().toISOString()}</updated>
	${(await getArticlesByPubDate()).filter(a => !a.draft)
		.map(
			(article) => `<entry>
		<title>${html`${article.title}`}</title>
		<link href="https://valeriavg.dev${article.url}" />
		<id>urn:uuid:${article.id}</id>
        <published>${new Date(article.date).toISOString()}</published>
		<updated>${article.updatedAt ? new Date(article.updatedAt).toISOString() : new Date(article.date).toISOString()}</updated>
		<summary>${html`${article.summary}`}</summary>
		<author>
			<name>Valeria Viana Gusmao</name>
			<email>mail@valeriavg.dev</email>
		</author>
	</entry>`
		)
		.join("\n")}
</feed>
`;
