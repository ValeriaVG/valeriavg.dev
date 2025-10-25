import * as Marked from "marked";
import { createElement } from "hono/jsx";
import path from "path";
import { HtmlEscapedCallbackPhase, resolveCallback } from "hono/utils/html";

export default class Renderer extends Marked.Renderer {

  constructor(private baseUrl: string, options?: Marked.MarkedOptions) {
    super(options);
  }

  override link(link: Marked.Tokens.Link) {
    if (link.href.startsWith("http")) {
      return `<a href="${link.href}"${link.title ? ` title="${link.title}"` : ""
        } rel="noopener noreferrer" target="_blank">${link.text}</a>`;
    }
    return super.link(link);
  }

  override image(image: Marked.Tokens.Image): string {
    if (image.href.startsWith(".")) {
      image.href = this.baseUrl + image.href.slice(1);
    }
    return super.image(image);
  }

  override code(code: Marked.Tokens.Code) {
    // a language of `ts, ignore` should really be `ts`
    let language = code.lang?.split(",")?.[0];
    if (language === "sh") {
      language = "bash";
    }
    if (language === "rs") {
      language = "rust";
    }
    return ``;
  }
}

export const walkTokens = (options: { path: string, url: string }) => async (token: Marked.Token) => {



  if (token.type === 'html') {
    // if matches <render src="{path}" />
    const renderMatch = /<!--render:(.+)-->/.exec(token.raw);
    // console.log(renderMatch, token)
    if (!renderMatch) return;
    const filename = renderMatch[1].trim();

    const component = await import(/* @vite-ignore */`${path.join(options.path, filename)}.tsx`)

    token.raw = `<script type="module" src="${path.join('/content', options.url, filename) + '.tsx'}"></script>${await resolveCallback(component.ssr(), HtmlEscapedCallbackPhase.Stringify, false, {})}`
    token.text = token.raw
  }

};