import type { Lang } from '../i18n/index.ts';

export const PAGES = {
  home: '',
  cursos: 'cursos/',
  curso: 'curso/',
  aula: 'aula/',
  panel: 'panel/',
  verificar: 'verificar/',
  certificado: 'certificado/',
  eventos: 'eventos/',
} as const;

export type Page = keyof typeof PAGES;

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';

/** Link to a page of the site in the given language, with an optional #hash or sub-path. */
export function url(lang: Lang, page: Page, extra = ''): string {
  return BASE + (lang === 'en' ? 'en/' : '') + PAGES[page] + extra;
}

/** Path to a file in public/ (images, data, the verifier). */
export function asset(path: string): string {
  return BASE + path.replace(/^\//, '');
}
