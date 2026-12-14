import { LANGS, type Lang } from './content';

const KEY = 'ag-lang';

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}

const isLang = (v: unknown): v is Lang => LANGS.some(l => l.code === v);

/** ?lang=… first, then the saved choice, then the browser language, then English. */
export function initialLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (isLang(q)) return q;
  try { const s = localStorage.getItem(KEY); if (isLang(s)) return s; } catch { /* storage blocked */ }
  for (const n of navigator.languages ?? [navigator.language]) {
    const c = n?.slice(0, 2).toLowerCase();
    if (isLang(c)) return c;
  }
  return 'en';
}

export function saveLang(l: Lang) {
  try { localStorage.setItem(KEY, l); } catch { /* storage blocked */ }
  try {
    const u = new URL(location.href);
    u.searchParams.set('lang', l);
    history.replaceState(null, '', u);
  } catch { /* sandboxed frame */ }
}

export function applyLangAttrs(l: Lang) {
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
}

export const cvHref = (l: Lang) => `cv.html?lang=${l}`;
export const homeHref = (l: Lang) => `index.html?lang=${l}`;
