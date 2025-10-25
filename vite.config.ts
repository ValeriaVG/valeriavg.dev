import build from '@hono/vite-build/cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import path from 'path'
import { defineConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig((env) => {
  return ({
    plugins: [
      tsconfigPaths(),
      build(),
      devServer({
        adapter,
        entry: 'src/index.ts'

      })
    ], esbuild: {
      jsxImportSource: env.isPreview ? 'hono/jsx/dom' : 'hono/jsx',
    }
  })
})
