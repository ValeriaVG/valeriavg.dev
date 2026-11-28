import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { readFile, writeFile } from 'fs/promises'
import path from 'path'
import { talks, formatTalkDate } from 'lib/talks'

/**
 * Generates branded card images (black-and-white, Inter + logo, matching the
 * article OG images) for podcast appearances that have no card image yet.
 *
 * Only talks WITHOUT an `image` in src/lib/talks.ts get a card; real episode
 * artwork from the show's RSS feed (or a title-slide export) always wins.
 * Output: static/talks/:id.png (commit the generated PNGs).
 * Re-run with `npm run generate-talk-images` after adding a new podcast talk.
 * For talks with a slides PDF, export a title-slide thumbnail instead, e.g.:
 *   sips -s format png --resampleWidth 1280 slides.pdf --out static/talks/:id.png
 */

const WIDTH = 1200
const HEIGHT = 675
const AUTHOR = 'Valeria Viana Gusmao'

type VNode = {
  type: string
  props: Record<string, unknown>
}

/** Create a satori-compatible virtual DOM node without React. */
function el(
  type: string,
  props: Record<string, unknown> = {},
  ...children: unknown[]
): VNode {
  return {
    type,
    props: {
      ...props,
      children: children.length === 1 ? children[0] : children.length > 1 ? children : props.children,
    },
  }
}

async function loadFont(file: string): Promise<Buffer> {
  return readFile(path.resolve(import.meta.dirname, '../static/fonts', file))
}

let logoCache: string | null = null
async function loadLogoDataUri() {
  if (logoCache) return logoCache
  const svg = await readFile(path.resolve(import.meta.dirname, '../static/logo.svg'), 'utf-8')
  logoCache = `data:image/svg+xml,${encodeURIComponent(svg)}`
  return logoCache
}

/** Badge from the venue tail, e.g. "Evolution Exchange Nordics Podcast, Evo Nordics #705" → "EVO NORDICS #705". */
function venueBadge(venue: string): string {
  const tail = venue.split(', ').pop() ?? venue
  return tail.toUpperCase()
}

async function generateCard(talk: (typeof talks)[number]): Promise<Buffer> {
  const regular = await loadFont('Inter-Regular.woff')
  const bold = await loadFont('Inter-Bold.woff')
  const logoUri = await loadLogoDataUri()
  const show = talk.venue.split(', ')[0]

  const tree = el('div', {
    style: {
      width: '100%',
      height: '100%',
      backgroundColor: 'white',
      display: 'flex',
      flexDirection: 'column',
      padding: '60px 70px',
      fontFamily: 'Inter',
      color: '#000000',
    },
  },
    // Top row: logo left, episode badge right
    el('div', {
      style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    },
      el('img', { src: logoUri, style: { width: '44px', height: '48px' } }),
      el('span', {
        style: { fontSize: '24px', fontWeight: 600, color: '#666666', letterSpacing: '4px' },
      }, venueBadge(talk.venue)),
    ),
    // Middle: talk title
    el('div', {
      style: { display: 'flex', flex: 1, alignItems: 'center' },
    },
      el('span', {
        style: { fontSize: '52px', fontWeight: 700, lineHeight: 1.2, maxWidth: '920px' },
      }, talk.title),
    ),
    // Bottom: format + show, byline + date
    el('div', {
      style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' },
    },
      el('span', { style: { fontSize: '26px', color: '#666666' } }, `${talk.type} · ${show}`),
      el('span', { style: { fontSize: '26px', color: '#666666' } }, `${AUTHOR} · ${formatTalkDate(talk.date)}`),
    ),
  )

  const svg = await satori(tree as any, {
    width: WIDTH,
    height: HEIGHT,
    fonts: [
      { name: 'Inter', data: regular, weight: 400, style: 'normal' as const },
      { name: 'Inter', data: bold, weight: 700, style: 'normal' as const },
    ],
  })

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } })
  return Buffer.from(resvg.render().asPng())
}

;(async () => {
  for (const talk of talks) {
    const out = path.resolve(import.meta.dirname, '../static/talks', `${talk.id}.png`)
    if (talk.image) {
      console.log(`skip ${talk.id}: has an image (${talk.image})`)
      continue
    }
    if (talk.links?.some((link) => link.href.startsWith('/talks/'))) {
      console.log(`skip ${talk.id}: has slides, export a thumbnail instead`)
      continue
    }
    await writeFile(out, await generateCard(talk))
    console.log(`generated ${out}`)
  }
})()
