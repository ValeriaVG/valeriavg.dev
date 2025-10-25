import { readdir, readFile, stat } from 'fs/promises'
import fm from 'front-matter';
import { Article } from 'types';
import path from 'path';
import { marked } from 'marked';
import Renderer, { walkTokens } from './markdown';

export const getArticlesByPubDate = async () => {
    const contentDir = path.resolve(import.meta.dirname, '../../content');
    const files = await readdir(contentDir)
    const articles = await Promise.all(
        files.map(async (pathName) => {
            const content = await readFile(pathName.endsWith('.md') ? path.join(contentDir, pathName) : path.join(contentDir, pathName, 'index.md'))
            const { attributes } = fm<Omit<Article, "url" | "content"> & { draft: boolean }>(content.toString())
            return {
                ...attributes,
                url: `/${pathName.replace(/\.md$/, '')}`,
            }
        })
    )
    return articles
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getArticlesByTag = async (tag: string) => {
    const articles = await getArticlesByPubDate();
    const filtered = articles.filter((article) => article.tags.includes(tag));
    return filtered.length > 0 ? filtered : null;
};

export const getArticleBySlug = async (slug: string) => {
    const contentDir = path.resolve(import.meta.dirname, '../../content');
    try {
        const mdExists = await stat(path.join(contentDir, slug + '.md')).catch(() => null);
        const content = await readFile(mdExists ? path.join(contentDir, slug + '.md') : path.join(contentDir, slug, 'index.md'))
        const { attributes, body } = fm<Omit<Article, "url"> & { draft: boolean }>(content.toString())
        const url = `/${slug}`;
        return {
            ...attributes,
            url,
            content: await marked(body, {
                renderer: new Renderer(
                    url
                ),
                async: true,
                walkTokens: walkTokens({
                    url,
                    path: path.join(contentDir, slug)
                })
            }),
        } as Article
    } catch (err) {
        console.error(err);
        return null;
    }
};

export const getRelatedArticles = async (article: Article) => {
    const articles = await getArticlesByPubDate();
    const related = articles.filter((a) =>
        a.url !== article.url &&
        a.tags.some((tag) => article.tags.includes(tag))
    );
    return related.slice(0, 3);
}