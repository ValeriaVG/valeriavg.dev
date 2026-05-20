import { fileURLToPath } from 'url'
import path from 'path'
import build from '@hono/vite-build/cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig((env) => {
  return ({
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
      build(),
      devServer({
        adapter,
        entry: 'src/index.ts'

      })
    ], esbuild: {
      jsxImportSource: env.isPreview ? 'hono/jsx/dom' : 'hono/jsx',
    },
    server: {
      fs: {
        allow: [path.resolve(__dirname, 'content')]
      }
    }
  })
})
