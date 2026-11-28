import { describe, it, expect } from 'vitest'
import { createCssContext } from 'hono/css'
import { html, } from 'hono/html'
import { HtmlEscapedCallbackPhase, resolveCallback } from 'hono/utils/html'
import { createElement } from 'hono/jsx'

describe('Custom CSS', () => {
    it('can render styles in custom CSS', async () => {
        const ctx = createCssContext({ id: 'example' })
        const styles = {
            header: ctx.css`
            h1{
                color:red;
            }`
        }
        const txt = await resolveCallback(
            html`
    ${createElement(ctx.Style, {})}
    <header class=${styles.header}>
    <h1>Heading</h1>
    </header>
        `, HtmlEscapedCallbackPhase.Stringify, false, {});

        expect(txt).toMatchInlineSnapshot(`
          "
              <style id="example">.css-1986234764{h1{color:red}}</style>
              <header class=css-1986234764>
              <h1>Heading</h1>
              </header>
                  "
        `)
    })
})