import './cv.css';
import { CONFIG } from './config';
import { TEXT, LANGS, NAME, JOBS, EDU_PERIODS, PUBS, SKILL_ITEMS, VOLUNTEER_PERIODS, type Lang } from './content';
import { esc, initialLang, saveLang, applyLangAttrs, homeHref } from './shared';

let lang: Lang = initialLang();

const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

function render() {
  const t = TEXT[lang];
  const c = t.cv;
  const awardDates = ['12/2021 – 03/2023', '12/2023'];

  const contacts = [
    CONFIG.email ? `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>` : '',
    `<a href="${esc(CONFIG.website)}">${esc(host(CONFIG.website))}</a>`,
    `<a href="${esc(CONFIG.linkedin)}">${esc(host(CONFIG.linkedin))}</a>`,
    `<a href="${esc(CONFIG.github)}">${esc(host(CONFIG.github))}</a>`,
    `<span>${esc(t.footer.city)}</span>`
  ].filter(Boolean).map(x => `<li dir="ltr">${x}</li>`).join('');

  const row = (when: string, title: string, sub: string, body = '') => `
    <div class="row"><div class="when" dir="ltr">${when}</div><div class="what"><h3>${title}</h3>${sub ? `<p class="sub">${sub}</p>` : ''}${body ? `<div class="body">${body}</div>` : ''}</div></div>`;

  document.getElementById('cv')!.innerHTML = `
  <div class="toolbar no-print">
    <a href="${homeHref(lang)}" class="tb-link">← ${esc(c.back)}</a>
    <div class="tb-right">
      <div class="lang" role="group" aria-label="${esc(t.nav.lang)}">${LANGS.map(l => `<button type="button" data-lang="${l.code}" lang="${l.code}" aria-pressed="${l.code === lang}">${esc(l.label)}</button>`).join('')}</div>
      <button type="button" class="print" id="print">${esc(c.print)}</button>
    </div>
  </div>
  <article class="page">
    <header class="cv-head">
      <div>
        <p class="eyebrow">${esc(c.title)}</p>
        <h1>${esc(NAME)}</h1>
        <p class="headline">${esc(c.headline)}</p>
        <p class="degrees">${esc(c.degrees)}</p>
      </div>
      <ul class="contact" aria-label="${esc(c.contact)}">${contacts}</ul>
    </header>

    <section><h2>${esc(c.profile)}</h2><p class="profile">${esc(c.profileText)}</p></section>

    <section><h2>${esc(c.experience)}</h2>
      ${t.exp.items.map((e, i) => row(esc(JOBS[i].period) + (i === 0 ? ' ' + esc(t.exp.current) : ''), esc(e.role), esc(JOBS[i].org), `<ul class="pts">${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`)).join('')}
    </section>

    <section><h2>${esc(c.education)}</h2>
      ${t.edu.items.map((e, i) => row(esc(EDU_PERIODS[i]) + (i === 0 ? ' ' + esc(t.exp.current) : ''), esc(e.degree), esc(e.detail) + ' · <strong>' + esc(e.grade) + '</strong>')).join('')}
    </section>

    <section><h2>${esc(c.publications)}</h2>
      ${PUBS.map(p => row(esc(p.venue.match(/20\d\d/)?.[0] ?? ''), `<span dir="ltr">${esc(p.title)}</span>`, `<span dir="ltr">${esc(p.authors)} · <bdi>${esc(p.venue)}</bdi>${p.status ? ' (' + esc(t.research.submitted) + ')' : ''}</span>`)).join('')}
    </section>

    <section class="cols">
      <div><h2>${esc(c.skills)}</h2>
        <dl class="skills">${t.skills.groups.map((g, i) => {
          const v = i === 1 ? t.skills.programming : i === 5 ? t.skills.languages : SKILL_ITEMS[i];
          return `<dt>${esc(g)}</dt><dd>${esc(v)}</dd>`;
        }).join('')}</dl>
      </div>
      <div>
        <h2>${esc(c.awards)}</h2>
        ${t.research.awards.map((a, i) => row(awardDates[i], esc(a.replace(/[,،]\s*20\d\d(–20\d\d)?$/, '')), '')).join('')}
        <h2 class="mt">${esc(c.volunteering)}</h2>
        ${c.volunteerItems.map((v, i) => row(VOLUNTEER_PERIODS[i], esc(v), '')).join('')}
      </div>
    </section>
  </article>`;

  document.title = `${c.title} · ${NAME}`;
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang as Lang; saveLang(lang); applyLangAttrs(lang); render();
  }));
  document.getElementById('print')!.addEventListener('click', () => window.print());
}

applyLangAttrs(lang);
render();
