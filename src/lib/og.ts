import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { readFile } from 'fs/promises'
import path from 'path'

const WIDTH = 1200
const HEIGHT = 630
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

let fontCache: { regular: Buffer; bold: Buffer; italic: Buffer } | null = null
async function loadFonts() {
  if (fontCache) return fontCache
  const fontsDir = path.resolve(import.meta.dirname, '../../static/fonts')
  fontCache = {
    regular: await readFile(path.join(fontsDir, 'Inter-Regular.woff')),
    italic: await readFile(path.join(fontsDir, 'Inter-Italic.woff')),
    bold: await readFile(path.join(fontsDir, 'Inter-Bold.woff')),
  }
  return fontCache
}

let logoCache: string | null = null
async function loadLogoDataUri() {
  if (logoCache) return logoCache
  const logoPath = path.resolve(import.meta.dirname, '../../static/logo.svg')
  const svg = await readFile(logoPath, 'utf-8')
  logoCache = `data:image/svg+xml,${encodeURIComponent(svg)}`
  return logoCache
}

/** Truncate text on a word boundary with an ellipsis (safety net for long summaries). */
function truncate(text: string, max: number): string {
  const trimmed = text.trim()
  if (trimmed.length <= max) return trimmed
  const cut = trimmed.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…'
}

/** Wrap text for display — adds quotes if not already quoted. */
function asQuote(text: string): string {
  const trimmed = text.trim()
  if (trimmed.startsWith('"') || trimmed.startsWith('"')) return trimmed
  return `"${trimmed}"`
}

/**
 * Generate a black-and-white OG image PNG for an article.
 * Layout: logo + quote at top-left, title + byline at bottom-right.
 */
export async function generateOgImage(article: {
  title: string
  summary?: string
  quote?: string
}): Promise<Buffer> {
  const { regular, bold, italic } = await loadFonts()
  const logoUri = await loadLogoDataUri()
  const quote = article.quote ? truncate(article.quote, 120) : ''

  const tree = el('div', {
    style: {
      width: '100%',
      height: '100%',
      backgroundColor: 'white',
      display: 'flex',
      flexDirection: 'column',
      padding: '70px 80px',
      fontFamily: 'Inter',
      color: '#000000',
    },
  },
    // Top-left: logo
    el('div', {
      style: { display: 'flex', alignItems: 'center' },
    },
      el('img', { src: logoUri, style: { width: '52px', height: '56px' } }),
    ),
    // Middle: quote (italic, centered vertically by flex: 1)
    ...(quote
      ? [el('div', {
          style: { display: 'flex', flex: 1, alignItems: 'center' },
        },
          el('span', {
            style: {
              fontSize: '44px',
              fontStyle: 'italic',
              fontWeight: 400,
              lineHeight: 1.3,
              maxWidth: '75%',
            },
          }, asQuote(quote)),
        )]
      : []),
    // Bottom: title + byline, right-aligned
    el('div', {
      style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' },
    },
      el('span', { style: { fontSize: '32px', fontWeight: 700, lineHeight: 1.2, textAlign: 'right' } }, article.title),
      el('span', { style: { fontSize: '18px', fontWeight: 400, color: '#666666' } }, `by ${AUTHOR}`),
    ),
  )

  const svg = await satori(tree as any, {
    width: WIDTH,
    height: HEIGHT,
    fonts: [
      { name: 'Inter', data: regular, weight: 400, style: 'normal' as const },
      { name: 'Inter', data: bold, weight: 700, style: 'normal' as const },
      { name: 'Inter', data: italic, weight: 400, style: 'italic' as const },
    ],
  })

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: WIDTH },
  })
  return Buffer.from(resvg.render().asPng())
}
