import './style.css';
import { CONFIG } from './config';
import { ART } from './art';
import {
  TEXT, LANGS, NAME, STATS, PROJECTS, JOBS, EDU_PERIODS, PUBS, SKILL_ITEMS, type Lang, type Text
} from './content';
import { esc, initialLang, saveLang, applyLangAttrs, cvHref } from './shared';

const ICONS = [
  // viewfinder / vision
  '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="12" r="3.2"/>',
  // graph / knowledge
  '<circle cx="6" cy="7" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="12" cy="17" r="2.6"/><path d="M8.2 8.2 10.6 15M15.9 7.6 13.4 14.8M8.4 6.8h7.2"/>',
  // platform / chip
  '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>'
];
const icon = (p: string) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ARROW = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DL = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 2v8M4.5 6.8 8 10.3l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

let lang: Lang = initialLang();

function langSwitch(t: Text, cls: string) {
  return `<div class="lang ${cls}" role="group" aria-label="${esc(t.nav.lang)}">${LANGS.map(l =>
    `<button type="button" data-lang="${l.code}" lang="${l.code}" aria-pressed="${l.code === lang}">${esc(l.label)}</button>`).join('')}</div>`;
}

function portrait() {
  if (CONFIG.photo) return `<img src="${esc(import.meta.env.BASE_URL + CONFIG.photo)}" alt="${esc(NAME)}" width="480" height="600">`;
  return `<div class="avatar" role="img" aria-label="${esc(NAME)}"><span>AG</span>
    <svg class="avatar-mark" viewBox="0 0 120 120" aria-hidden="true"><path d="M8 34V8h26M86 8h26v26M112 86v26H86M34 112H8V86" fill="none" stroke="currentColor" stroke-width="3"/></svg></div>`;
}

function render() {
  const t = TEXT[lang];
  const nav = [['work', t.nav.work], ['experience', t.nav.experience], ['research', t.nav.research], ['skills', t.nav.skills], ['contact', t.nav.contact]];
  const cv = cvHref(lang);

  const contactBtns = [
    CONFIG.email ? `<a class="btn btn-light" href="mailto:${esc(CONFIG.email)}">${esc(t.contact.email)}</a>` : '',
    `<a class="btn btn-ghost-light" href="${esc(CONFIG.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    `<a class="btn btn-ghost-light" href="${esc(CONFIG.github)}" target="_blank" rel="noopener">GitHub</a>`
  ].join('');

  document.getElementById('app')!.innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header" id="top">
    <div class="wrap header-inner">
      <a class="brand" href="#main"><span class="brand-mark" aria-hidden="true"></span>${esc(NAME)}</a>
      <nav class="nav" aria-label="Main">${nav.map(([id, l]) => `<a href="#${id}" data-spy="${id}">${esc(l)}</a>`).join('')}</nav>
      <div class="header-actions">
        ${langSwitch(t, 'lang-desktop')}
        <a class="btn btn-dark btn-sm" href="${cv}">${DL}<span>${esc(t.nav.cv)}</span></a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${esc(t.nav.menu)}"><span></span><span></span></button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <nav aria-label="Mobile">${nav.map(([id, l]) => `<a href="#${id}">${esc(l)}</a>`).join('')}<a href="${cv}">${esc(t.nav.cv)}</a></nav>
      ${langSwitch(t, 'lang-mobile')}
    </div>
  </header>

  <main id="main">
    <section class="hero wrap">
      <div class="hero-text reveal">
        <p class="badge"><span class="dot" aria-hidden="true"></span>${esc(t.hero.role)}</p>
        <h1>${esc(t.hero.title)}</h1>
        <p class="lead">${esc(t.hero.intro)}</p>
        <div class="actions">
          <a class="btn btn-primary" href="#work">${esc(t.hero.ctaWork)}${ARROW}</a>
          <a class="btn btn-outline" href="#contact">${esc(t.hero.ctaContact)}</a>
        </div>
        <dl class="stats">${STATS.map((n, i) => `<div><dt><span dir="ltr">${esc(n)}</span></dt><dd>${esc(t.stats[i])}</dd></div>`).join('')}</dl>
      </div>
      <div class="hero-photo reveal">
        <div class="photo">${portrait()}</div>
        <div class="float-card"><span class="pin" aria-hidden="true"></span><div><strong>${esc(t.hero.based)}</strong><span>${esc(t.hero.basedSub)}</span></div></div>
      </div>
    </section>

    <section class="section" aria-labelledby="focus-h">
      <div class="wrap">
        <div class="section-head reveal"><h2 id="focus-h">${esc(t.focus.title)}</h2><p>${esc(t.focus.sub)}</p></div>
        <div class="grid-3">${t.focus.items.map((f, i) => `
          <article class="card focus reveal"><div class="icon">${icon(ICONS[i])}</div><h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section alt" id="work" aria-labelledby="work-h">
      <div class="wrap">
        <div class="section-head reveal"><h2 id="work-h">${esc(t.work.title)}</h2><p>${esc(t.work.sub)}</p></div>
        <div class="grid-projects">${t.work.items.map((p, i) => `
          <article class="card project reveal">
            <div class="project-art" dir="ltr">${ART[PROJECTS[i].art]}</div>
            <div class="project-body">
              <p class="meta">${esc(p.meta)}</p>
              <h3>${esc(p.t)}</h3>
              <p>${esc(p.d)}</p>
              <ul class="chips">${PROJECTS[i].tags.map(tag => `<li>${esc(tag)}</li>`).join('')}</ul>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section dark" id="experience" aria-labelledby="exp-h">
      <div class="wrap">
        <div class="section-head reveal"><h2 id="exp-h">${esc(t.exp.title)}</h2><p>${esc(t.exp.sub)}</p></div>
        <ol class="timeline">${t.exp.items.map((e, i) => `
          <li class="job reveal">
            <div class="job-when"><span class="period" dir="ltr">${esc(JOBS[i].period)}${i === 0 ? ' ' + esc(t.exp.current) : ''}</span><span class="org">${esc(JOBS[i].org)}</span></div>
            <div class="job-what"><h3>${esc(e.role)}</h3><p>${esc(e.d)}</p></div>
          </li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="section" id="research" aria-labelledby="research-h">
      <div class="wrap two-col">
        <div class="reveal">
          <h2 class="h-sm">${esc(t.edu.title)}</h2>
          <ul class="list">${t.edu.items.slice(0, 3).map((e, i) => `
            <li><span class="when" dir="ltr">${esc(EDU_PERIODS[i])}${i === 0 ? ' ' + esc(t.exp.current) : ''}</span><h3>${esc(e.degree)}</h3><p>${esc(e.detail)}</p><span class="grade">${esc(e.grade)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="reveal">
          <h2 class="h-sm" id="research-h">${esc(t.research.title)}</h2>
          <ul class="list pubs">${PUBS.map(p => `
            <li><span class="when"><bdi dir="ltr">${esc(p.venue)}</bdi>${p.status ? ` · <em>${esc(t.research.submitted)}</em>` : ''}</span><h3 lang="${/Menschen/.test(p.title) ? 'de' : 'en'}" dir="ltr">${esc(p.title)}</h3><p dir="ltr">${esc(p.authors)}</p></li>`).join('')}
          </ul>
          <ul class="awards">${t.research.awards.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <section class="section alt" id="skills" aria-labelledby="skills-h">
      <div class="wrap">
        <div class="section-head reveal"><h2 id="skills-h">${esc(t.skills.title)}</h2></div>
        <div class="grid-3">${t.skills.groups.map((g, i) => {
          const raw = i === 1 ? t.skills.programming : i === 5 ? t.skills.languages : SKILL_ITEMS[i];
          return `<div class="card skill reveal"><h3>${esc(g)}</h3><ul class="chips">${raw.split(' · ').map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
        }).join('')}
        </div>
      </div>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-h">
      <div class="wrap contact-inner reveal">
        <h2 id="contact-h">${esc(t.contact.title)}</h2>
        <p>${esc(t.contact.sub)}</p>
        <div class="actions">${contactBtns}</div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap footer-inner">
      <span>© ${new Date().getFullYear()} ${esc(NAME)} · ${esc(t.footer.city)}</span>
      <a href="${cv}">${esc(t.footer.cv)}</a>
    </div>
  </footer>`;

  document.title = t.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  bind();
}

/* ---------- behaviour ---------- */
let observers: IntersectionObserver[] = [];

function bind() {
  observers.forEach(o => o.disconnect());
  observers = [];

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach(b =>
    b.addEventListener('click', () => setLang(b.dataset.lang as Lang)));

  // mobile menu
  const btn = document.querySelector<HTMLButtonElement>('.menu-btn')!;
  const menu = document.getElementById('mobile-menu')!;
  const close = () => { btn.setAttribute('aria-expanded', 'false'); menu.hidden = true; document.body.classList.remove('menu-open'); };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open)); menu.hidden = !open; document.body.classList.toggle('menu-open', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // header shadow
  const header = document.querySelector('.site-header')!;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.removeEventListener('scroll', onScrollRef);
  onScrollRef = onScroll;
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // scroll spy
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-spy]');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.dataset.spy === en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'experience', 'research', 'skills', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
  observers.push(spy);

  // reveal
  const els = document.querySelectorAll('.reveal');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('in'));
  } else {
    const rev = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(e => rev.observe(e));
    observers.push(rev);
  }
}
let onScrollRef: () => void = () => {};

function setLang(l: Lang) {
  if (l === lang) return;
  lang = l;
  saveLang(l);
  applyLangAttrs(l);
  const y = window.scrollY;
  render();
  document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
  window.scrollTo(0, y);
}

applyLangAttrs(lang);
render();
