import app from '../src'
import { mkdir, writeFile, cp, readdir, stat, copyFile } from 'fs/promises'
import { getArticlesByPubDate } from 'lib/content'
import { BOOK } from '../src/features/grounded-ai/config'
import { generateOgImage } from 'lib/og'
import PageNotFound from 'theme/PageNotFound'
import { join, relative, dirname } from 'path'
import { build } from 'vite'

/**
 * Recursively finds and copies all image files from source to destination
 * while preserving the directory structure
 */
async function copyImages(sourceDir: string, destDir: string) {
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.avif']

    async function walkDir(currentPath: string) {
        const entries = await readdir(currentPath, { withFileTypes: true })

        for (const entry of entries) {
            const sourcePath = join(currentPath, entry.name)

            if (entry.isDirectory()) {
                await walkDir(sourcePath)
            } else if (entry.isFile()) {
                const ext = entry.name.substring(entry.name.lastIndexOf('.')).toLowerCase()
                if (imageExtensions.includes(ext)) {
                    const relativePath = relative(sourceDir, sourcePath)
                    const destPath = join(destDir, relativePath).replace('/content', '')
                    const destDirPath = dirname(destPath)

                    await mkdir(destDirPath, { recursive: true })
                    await copyFile(sourcePath, destPath)
                }
            }
        }
    }

    await walkDir(sourceDir)
}

(async () => {
    const homePage = await app.request('/')
    await mkdir('./build', { recursive: true })
    await writeFile(`./build/index.html`, await homePage.text())

    // Copy static files
    await cp('./static', './build', { recursive: true })

    // Copy images from content folder
    await copyImages('./content', './build/content')


    await writeFile(`./build/404-page.html`, await PageNotFound().toString())

    // Build the Grounded AI preorder landing page
    const bookPage = await app.request(BOOK.path)
    await mkdir(`./build${BOOK.path}`, { recursive: true })
    await writeFile(`./build${BOOK.path}/index.html`, await bookPage.text())

    // Build the refund policy page
    const refundPolicyPage = await app.request(BOOK.refundPolicyUrl)
    await mkdir(`./build${BOOK.refundPolicyUrl}`, { recursive: true })
    await writeFile(`./build${BOOK.refundPolicyUrl}/index.html`, await refundPolicyPage.text())

    // Build blog list page
    const blogPage = await app.request('/blog')
    await mkdir('./build/blog', { recursive: true })
    await writeFile(`./build/blog/index.html`, await blogPage.text())


    // Build blog pagination pages
    let n = 2;
    while (true) {
        const paginated = await app.request(`/blog/${n}`)
        if (!paginated.ok) break;
        await writeFile(`./build/blog/${n}.html`, await paginated.text())
        n++;
    }
    // Build all published articles
    const articles = (await getArticlesByPubDate()).filter(a => !a.draft);
    const tagsBuilt = new Set<string>()
    // Ensure og directory exists
    await mkdir('./build/og', { recursive: true })
    for (const article of articles) {
        const page = await app.request(article.url)
        await writeFile(`./build/${article.url}.html`, await page.text())
        // Generate OG image (only if article has a curated quote)
        if (article.quote) {
            const ogImage = await generateOgImage(article)
            await writeFile(`./build/og/${article.url.slice(1)}.png`, ogImage)
        }
        for (const tag of article.tags) {
            if (tagsBuilt.has(tag)) continue;
            const page = await app.request(`/tags/${tag}`)
            await mkdir(`./build/tags`, { recursive: true })
            await writeFile(`./build/tags/${tag}.html`, await page.text())
            let n = 2;
            while (true) {
                const paginated = await app.request(`/tags/${tag}/${n}`)
                if (!paginated.ok) break;
                await mkdir(`./build/tags/${tag}`, { recursive: true })
                await writeFile(`./build/tags/${tag}/${n}.html`, await paginated.text())
                n++;
            }
            tagsBuilt.add(tag)
        }
    }
    // Feed
    const feed = await app.request('/feed.xml')
    await writeFile(`./build/feed.xml`, await feed.text())

    const sitemap = await app.request('/sitemap.xml')
    await writeFile(`./build/sitemap.xml`, await sitemap.text())

    // Build & write SSI files
    const { getSSIFiles } = await import('lib/markdown')
    const ssiFiles = getSSIFiles();
    if (ssiFiles.length > 0) {
        const result = await build({
            configFile: 'ssi.vite.config.ts',
            build: {
                outDir: './build/js/',
                rollupOptions: {
                    input: ssiFiles.reduce((acc, curr) => {
                        // Generate key that preserves directory structure
                        const key = curr.replace(/^\//, '').replace(/\.tsx$/, '')
                        const destPath = join(process.cwd(), 'content', curr.replace(/^\//, ''));
                        acc[key] = destPath
                        return acc
                    }, {} as Record<string, string>),
                    output: {
                        // Disable hashing for filenames
                        entryFileNames: '[name].js',
                        chunkFileNames: '[name].js',
                        assetFileNames: '[name].[ext]',
                        // Preserve directory structure
                        dir: './build/js/'
                    }
                }
            }
        })
    }
})()
