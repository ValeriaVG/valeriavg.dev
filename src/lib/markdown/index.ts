import * as Marked from "marked";
import path from "path";
import { HtmlEscapedCallbackPhase, resolveCallback } from "hono/utils/html";
import { highlightText, ShjLanguage, } from "@speed-highlight/core";
import './code.css'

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

  if (token.type === 'code') {
    const alias: Record<string, ShjLanguage> = {
      tsx: 'ts',
      'sh': 'bash',
    }

    token.raw = await highlightText(token.text, alias[token.lang] || token.lang, true, {
      hideLineNumbers: true,


    })
    token.text = token.raw
    token.escaped = true
  }

};