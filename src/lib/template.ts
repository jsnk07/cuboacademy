import { translateHtml, type Lang } from '../i18n/index.ts';
import { url, asset, PAGES, type Page } from './paths.ts';

/** Fills @@url:page:#hash@@ and @@asset:path@@ placeholders, then translates the template text. */
export function prepareTemplate(raw: string, lang: Lang): string {
  const filled = raw
    .replace(/@@url:(\w+):([^@]*)@@/g, (_, page: string, extra: string) => {
      if (!(page in PAGES)) throw new Error(`Unknown page in template: ${page}`);
      return url(lang, page as Page, extra);
    })
    .replace(/@@asset:([^@]+)@@/g, (_, path: string) => asset(path));
  return translateHtml(filled, lang);
}
