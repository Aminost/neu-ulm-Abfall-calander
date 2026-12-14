import './style.css';
import { CONFIG } from './config';
import { ART, SUBJECT } from './art';
import {
  TEXT, LANGS, NAME, STATS, PROJECTS, JOBS, EDU_PERIODS, PUBS, SKILL_ITEMS, VOLUNTEER_PERIODS, type Lang, type Text
} from './content';
import { esc, initialLang, saveLang, applyLangAttrs, cvHref } from './shared';

/* Detection labels are model class names, so they stay in English in every language. */
const FOCUS_CLASS = ['class:vision', 'class:llm', 'class:platform'];
const PROJECT_DET = [['ar_assembly', 0.97], ['rag_assistant', 0.96], ['fluid_plus', 0.95], ['llm_tutor', 0.94], ['pose_6dof', 0.93], ['driver_monitor', 0.93]] as const;
const SKILL_CLASS = ['ai_ml', 'programming', 'cloud_devops', 'industrial', 'tools', 'languages'];

const ARROW = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

let lang: Lang = initialLang();

/** A detection overlay: corner box + label with a confidence that counts up when seen. */
const tag = (label: string, conf?: number, cls = '') =>
  `<span class="tag ${cls}" dir="ltr" aria-hidden="true">${esc(label)}${conf ? ` <b data-conf="${conf}">${conf.toFixed(2)}</b>` : ''}</span>`;

/** Escape text, then box the organisations it names. */
function detectOrgs(text: string) {
  return esc(text).replace(/Bosch Rexroth|KIT\b/g, m =>
    `<span class="orgwrap"><span class="det det-inline org seen">${m}</span><span class="itag" dir="ltr" aria-hidden="true">${m === 'KIT' ? 'org:research 0.96' : 'org:industry 0.97'}</span></span>`);
}

function langSwitch(t: Text, cls: string) {
  return `<div class="lang ${cls}" role="group" aria-label="${esc(t.nav.lang)}">${LANGS.map(l =>
    `<button type="button" data-lang="${l.code}" lang="${l.code}" aria-pressed="${l.code === lang}">${esc(l.label)}</button>`).join('')}</div>`;
}

function subject() {
  if (!CONFIG.photo) return `<div class="subject-img">${SUBJECT}</div>`;
  return `<div class="subject-img photo">
    <img src="${esc(import.meta.env.BASE_URL + CONFIG.photo)}" alt="${esc(NAME)}" width="412" height="412">
    <span class="face det k-mint" aria-hidden="true">${tag('face', 0.99)}</span>
  </div>`;
}

function render() {
  const t = TEXT[lang];
  const nav = [['work', t.nav.work], ['experience', t.nav.experience], ['research', t.nav.research], ['skills', t.nav.skills], ['contact', t.nav.contact]];
  const cv = cvHref(lang);
  const [first, ...rest] = NAME.split(' ');

  const contactBtns = [
    CONFIG.email ? `<a class="btn btn-primary" href="mailto:${esc(CONFIG.email)}">${esc(t.contact.email)}${ARROW}</a>` : '',
    `<a class="btn btn-line" href="${esc(CONFIG.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    `<a class="btn btn-line" href="${esc(CONFIG.github)}" target="_blank" rel="noopener">GitHub</a>`
  ].join('');

  document.getElementById('app')!.innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <div class="reticle" aria-hidden="true"><span class="rx"></span><span class="ry"></span><i></i><em dir="ltr"></em></div>

  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="#main"><span class="rec" aria-hidden="true"></span>${esc(NAME)}</a>
      <nav class="nav" aria-label="Main">${nav.map(([id, l]) => `<a href="#${id}" data-spy="${id}">${esc(l)}</a>`).join('')}</nav>
      <div class="header-actions">
        ${langSwitch(t, 'lang-desktop')}
        <a class="btn btn-primary btn-sm" href="${cv}">${esc(t.nav.cv)}</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${esc(t.nav.menu)}"><span></span><span></span></button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <nav aria-label="Mobile">${nav.map(([id, l]) => `<a href="#${id}">${esc(l)}</a>`).join('')}<a href="${cv}">${esc(t.nav.cv)}</a></nav>
      ${langSwitch(t, 'lang-mobile')}
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="wrap">
        <div class="feed">
          <div class="hud hud-top" dir="ltr" aria-hidden="true">
            <span><i class="dot"></i>REC</span><span>cam_01 · Ulm, DE</span><span class="frame">frame 000000</span>
          </div>

          <div class="hero-grid">
            <figure class="subject det seen">
              ${subject()}
              ${tag('researcher', 0.98)}
            </figure>

            <div class="hero-text">
              <p class="role">${detectOrgs(t.hero.role)}</p>
              <h1><span>${esc(first)}</span> ${esc(rest.join(' '))}</h1>
              <p class="claim">${esc(t.hero.title)}</p>
              <p class="lead">${detectOrgs(t.hero.intro)}</p>
              <div class="actions">
                <a class="btn btn-primary" href="#work">${esc(t.hero.ctaWork)}${ARROW}</a>
                <a class="btn btn-line" href="#contact">${esc(t.hero.ctaContact)}</a>
              </div>
            </div>
          </div>

          <dl class="readout">${STATS.map((n, i) => `
            <div class="det k-mint"><dt dir="ltr">${esc(n)}</dt><dd>${esc(t.stats[i])}</dd>${tag(['papers', 'invention', 'theses', 'automation'][i])}</div>`).join('')}
          </dl>
          <div class="hud hud-bottom" dir="ltr" aria-hidden="true"><span>${esc(t.hero.based)} · ${esc(t.hero.basedSub)}</span><span class="coords">x 0000 · y 0000</span></div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="focus-h">
      <div class="wrap">
        <div class="section-head"><h2 id="focus-h">${esc(t.focus.title)}</h2><p>${esc(t.focus.sub)}</p></div>
        <div class="grid-3">${t.focus.items.map((f, i) => `
          <article class="focus det k-violet">${tag(FOCUS_CLASS[i])}<h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="work" aria-labelledby="work-h">
      <div class="wrap">
        <div class="section-head"><h2 id="work-h">${esc(t.work.title)}</h2><p>${esc(t.work.sub)}</p></div>
        <div class="grid-projects">${t.work.items.map((p, i) => `
          <article class="project">
            <div class="project-art det" dir="ltr">${ART[PROJECTS[i].art]}${tag(PROJECT_DET[i][0], PROJECT_DET[i][1])}</div>
            <p class="meta">${esc(p.meta)}</p>
            <h3>${esc(p.t)}</h3>
            <p>${esc(p.d)}</p>
            <ul class="chips">${PROJECTS[i].tags.map(tg => `<li>${esc(tg)}</li>`).join('')}</ul>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section band" id="experience" aria-labelledby="exp-h">
      <div class="wrap">
        <div class="section-head"><h2 id="exp-h">${esc(t.exp.title)}</h2><p>${esc(t.exp.sub)}</p></div>
        <ol class="track">
          <li class="tracker" aria-hidden="true">${tag('track #01')}</li>
          ${t.exp.items.map((e, i) => `
          <li class="job" data-id="${String(i + 1).padStart(2, '0')}">
            <div class="job-when"><span class="period" dir="ltr">${esc(JOBS[i].period)}${i === 0 ? ' ' + esc(t.exp.current) : ''}</span><span class="org">${esc(JOBS[i].org)}</span></div>
            <div class="job-what"><h3>${esc(e.role)}</h3><ul class="points">${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
          </li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="section" id="research" aria-labelledby="research-h">
      <div class="wrap two-col">
        <div>
          <h2 class="h-sm">${esc(t.edu.title)}</h2>
          <ul class="list">${t.edu.items.map((e, i) => `
            <li><span class="when" dir="ltr">${esc(EDU_PERIODS[i])}${i === 0 ? ' ' + esc(t.exp.current) : ''}</span><h3>${esc(e.degree)}</h3><p>${esc(e.detail)}</p><span class="grade">${esc(e.grade)}</span></li>`).join('')}
          </ul>
        </div>
        <div>
          <h2 class="h-sm" id="research-h">${esc(t.research.title)}</h2>
          <ul class="list">${PUBS.map(p => `
            <li><span class="when"><bdi dir="ltr">${esc(p.venue)}</bdi>${p.status ? ` · <em>${esc(t.research.submitted)}</em>` : ''}</span><h3 dir="ltr">${esc(p.title)}</h3><p dir="ltr">${esc(p.authors)}</p></li>`).join('')}
          </ul>
          <ul class="awards">${t.research.awards.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
          <h3 class="sub-h">${esc(t.cv.volunteering)}</h3>
          <ul class="list compact">${t.cv.volunteerItems.map((v, i) => `<li><span class="when" dir="ltr">${esc(VOLUNTEER_PERIODS[i])}</span><p>${esc(v)}</p></li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <section class="section" id="skills" aria-labelledby="skills-h">
      <div class="wrap">
        <div class="section-head"><h2 id="skills-h">${esc(t.skills.title)}</h2></div>
        <div class="grid-3">${t.skills.groups.map((g, i) => {
          const raw = i === 1 ? t.skills.programming : i === 5 ? t.skills.languages : SKILL_ITEMS[i];
          return `<div class="skill det k-mint">${tag(SKILL_CLASS[i])}<h3>${esc(g)}</h3><ul class="chips">${raw.split(' · ').map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
        }).join('')}
        </div>
      </div>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-h">
      <div class="wrap contact-inner">
        <div class="lock det" aria-hidden="true">${tag('collaborator?', 0.99, 'c2')}</div>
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
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cleanup: (() => void)[] = [];

function countUp(b: HTMLElement) {
  const target = Number(b.dataset.conf);
  if (reduce) { b.textContent = target.toFixed(2); return; }
  const t0 = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / 700);
    b.textContent = (target * (1 - (1 - k) ** 3)).toFixed(2);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function bind() {
  cleanup.forEach(f => f());
  cleanup = [];
  const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void) => {
    window.addEventListener(type, fn as EventListener, { passive: true });
    cleanup.push(() => window.removeEventListener(type, fn as EventListener));
  };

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
  on('keydown', e => { if (e.key === 'Escape') close(); });

  // detections: box locks on and the confidence counts up when an element enters the frame
  const dets = document.querySelectorAll<HTMLElement>('.det');
  const seen = (el: Element) => { el.classList.add('seen'); el.querySelectorAll<HTMLElement>(':scope > .tag b[data-conf]').forEach(countUp); };
  if (reduce) dets.forEach(seen);
  else {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { seen(en.target); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
    dets.forEach(d => io.observe(d));
    cleanup.push(() => io.disconnect());
  }
  document.querySelectorAll<HTMLElement>('.hero .det').forEach(seen);

  // scroll spy
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-spy]');
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.dataset.spy === en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'experience', 'research', 'skills', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
  cleanup.push(() => spy.disconnect());

  // header, frame counter, experience tracker
  const header = document.querySelector('.site-header')!;
  const frame = document.querySelector('.frame')!;
  const track = document.querySelector<HTMLElement>('.track')!;
  const tracker = track.querySelector<HTMLElement>('.tracker')!;
  const trackTag = tracker.querySelector('.tag')!;
  const jobs = [...track.querySelectorAll<HTMLElement>('.job')];
  let ticking = false;
  const update = () => {
    ticking = false;
    header.classList.toggle('scrolled', scrollY > 8);
    frame.textContent = 'frame ' + String(Math.round(scrollY * 0.6)).padStart(6, '0');
    const mid = innerHeight * 0.45;
    let best = jobs[0], bd = Infinity;
    for (const j of jobs) {
      const r = j.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bd) { bd = d; best = j; }
    }
    tracker.style.transform = `translateY(${best.offsetTop}px)`;
    tracker.style.height = best.offsetHeight + 'px';
    trackTag.textContent = 'track #' + best.dataset.id;
    jobs.forEach(j => j.classList.toggle('on', j === best));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  on('scroll', onScroll);
  on('resize', onScroll);
  update();

  // reticle cursor (fine pointers only)
  const ret = document.querySelector<HTMLElement>('.reticle')!;
  const coords = document.querySelector('.coords')!;
  if (matchMedia('(pointer: fine)').matches && !reduce) {
    const label = ret.querySelector('em')!;
    on('pointermove', e => {
      ret.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      ret.classList.add('live');
      const s = `x ${String(Math.round(e.clientX)).padStart(4, '0')} · y ${String(Math.round(e.clientY + scrollY)).padStart(4, '0')}`;
      label.textContent = s; coords.textContent = s;
      ret.classList.toggle('lock', !!(e.target as Element).closest?.('a, button, .project-art'));
    });
    const leave = () => ret.classList.remove('live');
    document.addEventListener('mouseleave', leave);
    cleanup.push(() => document.removeEventListener('mouseleave', leave));
  }
}

function setLang(l: Lang) {
  if (l === lang) return;
  lang = l;
  saveLang(l);
  applyLangAttrs(l);
  const y = scrollY;
  render();
  document.querySelectorAll('.det').forEach(e => e.classList.add('seen'));
  scrollTo(0, y);
}

applyLangAttrs(lang);
render();
