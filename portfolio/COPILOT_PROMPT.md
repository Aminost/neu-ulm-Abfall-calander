# Prompt for GitHub Copilot (Agent mode / Copilot Chat)

> Copy everything below the line into Copilot Chat in **Agent mode** (VS Code → Copilot Chat → "Agent"), in an empty repo or folder.
> Fill in the `[placeholders]` first, or tell Copilot to leave them visible.

---

## Role & goal

You are a senior front-end engineer and visual designer. Build my **complete personal portfolio website**: a modern, clean, *playable* CV that tells my life as a journey **from Monastir (Tunisia) to Ulm (Germany)** in **8 levels**. Visitors scroll (or press Next) and the scene changes level by level. In every level I appear as a **black silhouette figure** doing that chapter's action: sitting in school, holding my diploma, flying in a plane, learning German, building machines, and working in AI today.

The result must look like a site from a top design studio: calm, minimal, lots of whitespace, smooth motion, no clutter. Think Apple product page meets a polished indie game, **not** a retro arcade.

## Tech stack (keep it simple, no backend)

- **Vite + vanilla TypeScript** (no framework), plain CSS with custom properties. No Tailwind, no UI kits.
- Animation: **GSAP 3 + ScrollTrigger** (pinned scroll scenes). Respect `prefers-reduced-motion`: show static scenes with simple fades.
- All illustrations are **inline SVG written by hand in code**: no images, no stock art, no emoji.
- i18n: JSON files `src/i18n/{en,de,fr,ar}.json`; Arabic switches the page to `dir="rtl"`.
- Deploy target: **GitHub Pages** (my existing site is `aminost.github.io/webprofile`). Add a GitHub Actions workflow `.github/workflows/deploy.yml` that builds and deploys to Pages. Set Vite `base` correctly.
- Lighthouse goals: Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100.

## Design system (follow exactly)

**Typography** (Google Fonts)
- Headings: **Manrope** 800, letter-spacing −0.02em to −0.03em, line-height 1.05.
- Body/UI: **Inter** 400/500/600, 16–18px, line-height 1.55.
- Arabic: **IBM Plex Sans Arabic** 400/600/700 when `lang="ar"`.
- Sizes: hero h1 `clamp(48px, 7vw, 88px)`, level title `clamp(28px, 3vw, 38px)`, body 16–18px, small labels 13–14px (sentence case, never ALL CAPS or letter-spaced).

**Colours** (CSS variables)
```
--ink:      #14121C   /* silhouettes, text, primary buttons */
--ink-2:    #3A3646   /* body text */
--muted:    #6B6678   /* labels */
--card:     #FFFFFF
--chip:     #F3F1F6
--line:     #E6E3EC
--accent:   #E4002B   /* Tunisian red: the ONLY accent, use sparingly */
--cyan:     #6FD3F7   /* only in level 8 (AI / data glow) */
```
Each level has its own soft **two-stop sky gradient** (top → bottom):
| Level | Sky | Mood |
|---|---|---|
| Title | horizontal `#FBD9B4 → #F3CDD0 → #C4D2EA` | sunset Tunisia → blue Germany |
| 1 Childhood | `#FFE9CC → #F7C38E` | warm morning |
| 2 School & Bac | `#FBE3C4 → #F5B483` | warm afternoon |
| 3 Flight | `#2C2A5C → #8A5F97 → #F0A07E` | dusk, stars |
| 4 Learning German | `#E6EEF6 → #C3D4E8` | cool, grey-blue |
| 5 Engineering | `#E7F1F3 → #C6DEE3` + faint white 48px blueprint grid | |
| 6 Master & Erasmus | `#DDE9F2 → #9DB9D6` + snow dots (Finland) | winter |
| 7 Engineer & trainer | `#E9ECF2 → #BFC8D8` | industrial daylight |
| 8 Today | `#0E1A33 → #2A3D6B` | night, cyan data glow |

Transitions between levels crossfade the sky gradient over the scroll distance.

**Components**
- Cards: white, `border-radius: 24px`, padding 28px, shadow `0 24px 60px rgba(20,18,28,.18)`.
- Buttons: pill (`border-radius: 999px`), 48–56px tall. Primary = ink background + white text + arrow icon. Secondary = `rgba(255,255,255,.75)` background.
- Chips: `--chip` background, 13px, pill shaped.
- Progress: 8 thin segments (4px tall, 2px radius, 4px gap); finished = ink, upcoming = `--line`.
- Focus: visible 3px outline in `--accent`, offset 3px. All touch targets ≥ 44px.
- No gradient blobs, no glassmorphism overload, no coloured left borders on cards, no emoji, no neon.

## The silhouette character (the heart of the design)

Build one reusable SVG figure generator, `src/figure.ts`, that returns an SVG `<g>` for a named **pose**:
- Style: `stroke="#14121C"`, `stroke-width="18"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"` for the limbs and torso; the head is a filled circle (r ≈ 17–22). Smooth, friendly, minimal.
- Poses: `walk-suitcase`, `run` (athletics), `sit-desk`, `raise-diploma`, `sit-window` (side profile), `study-lamp`, `build` (arms forward to a robot arm), `present` (teacher pointing at a board), `point-screen` (with a small cyan AR-visor bar over the eyes).
- Animate between poses with GSAP (rotate the limb paths around their joints) so the figure subtly moves while you scroll: walking legs, arm raising the diploma, and so on.
- The figure always stands on the black ground band of the scene (ground = a solid `--ink` band, about the bottom 22% of the viewport).

## Page structure

1. **Sticky top bar** (transparent, 32px from top): my name "Amine Guedria" on the left (links to top); on the right a pill-shaped language switcher `EN | DE | FR | عربي` with the active one in ink. Remember the choice in `localStorage`, defaulting to the browser language.
2. **Title screen (hero)**
   - Left: small label with a red dot ("A playable CV in 8 levels"), h1 **"From Monastir to Ulm."**, intro line, buttons **Start the journey** (scrolls to level 1) and **View CV** (scrolls to the CV section).
   - Background: horizontal sky gradient; a black skyline along the bottom running from Monastir (Ribat fortress tower + palm trees) across the sea (dark blue band with thin white wave lines) to Ulm (Ulm Minster spire + houses); a small plane with a dotted flight path; my silhouette standing at the left with a suitcase.
   - Along the bottom, on the black ground: a slim 8-column **timeline** (year + level title, white text). Clicking one jumps to that level. The current level's top border is red.
3. **Levels 1–8**: each a **pinned full-viewport scene** (GSAP ScrollTrigger, about 150vh of scroll each):
   - full-bleed SVG scene (layers: sky → far background in a lighter tint → props → figure → black ground), with gentle parallax between layers;
   - one **white story card** at the bottom-left (bottom-right in RTL), 440px wide (full width minus 32px on mobile), containing: "Level N of 8" + years (muted, on one row), level title (h2), place (red, 600), 2–3 sentences of story, skill chips, the 8-segment progress bar, and **Back** (text button) + **Next level →** (primary pill);
   - keyboard: ← / → move between levels; Space or Enter on the Next button.
4. **CV section** ("Lebenslauf"): clean two-column document (main column + 300px sidebar) on white, printable (`@media print` hides everything else; A4; **Download PDF** button that calls `window.print()`).
5. **Footer**: links (GitHub, LinkedIn, website), "Made in Ulm", the year.

## Level scenes & content

Write the copy in **English** below. Then translate it into **German, French and Arabic** (natural, professional, not word-for-word), and put all strings in the i18n JSON files.

**Level 1: Childhood & athletics** · 1995–2010 · Monastir, Tunisia
Scene: warm morning, Ribat of Monastir silhouette in a lighter tint, palm trees, the sea line. Figure pose `run` on a running track (white lane lines on the ground band).
Story: Grew up in Monastir by the sea. Competed in athletics, reaching the Tunisian national championships in 2010 and 2013.
Chips: Arabic (native) · French (native) · Athletics

**Level 2: School & Bac** · 2010–2014 · Ksibet El Mediouni, Tunisia
Scene: lycée building with arched doorways and windows cut out of the silhouette, a palm tree, a chalkboard showing `f(x) = x²`. Pose `raise-diploma` (a small white rectangle in the raised hand), a few white sparkle dots.
Story: Allgemeine Hochschulreife (Bac) with a technical focus at Lycée Ksibet El Mediouni, grade 2.5.
Chips: Technical Bac · Mathematics · Physics

**Level 3: The flight** · [YEAR] · Monastir → Germany
Scene: dusk sky with stars and soft clouds; the right ~40% is the black aircraft cabin wall with a large rounded airplane window showing a sunset gradient and clouds; my silhouette sits in profile at the window; outside, a white plane on a dotted path. On scroll, the clouds in the window drift.
Story: One suitcase and a window seat, leaving family and the sea behind to study engineering in Germany. [Personal memory]
Chips: Courage · Independence

**Level 4: Learning German** · [YEARS] · [City / language school], Germany
Scene: cool blue sky, Ulm Minster in a pale blue tint, a desk with a desk lamp (soft yellow light cone), figure pose `study-lamp`. Word cards float in and drift as you scroll: **der · die · das · Entschuldigung! · Ausländerbehörde · Brötchen · Fachhochschule** (white pills, one in ink). Also a level meter A1 A2 B1 B2 **C1** C2 that fills up to C1.
Story: From der, die, das to C1, on top of Arabic and French from home, and English at C1 too.
Chips: German C1 · English C1

**Level 5: Building things: B.Eng. Mechatronics** · 03/2016 – 01/2021 · Technische Hochschule Ulm
Scene: blueprint grid, a crane and a gear outline in pale teal (the gear rotates on scroll), a workbench with a robot arm; figure pose `build` wearing a small red safety helmet; red spark dots.
Story: Specialised in mechatronic systems in vehicles. Bachelor thesis at Elektrobit: "Driver Distraction and Drowsiness Detection in an Android Automotive Head Unit", an Android app using TensorFlow and OpenCV for real-time driver monitoring, grade 1.1.
Side quests (small list inside the card):
- Working student, Continental ADC · 11/2017–02/2019: data generation and pixel labelling for attention-detection networks
- Intern, Daimler TSS · 03–08/2019: lab automation, automated test scenarios with Jenkins CI
- Working student, Elektrobit Automotive · 09/2019–03/2022: Android Automotive infotainment apps
Chips: TensorFlow · OpenCV · Android · Jenkins · Matlab/Simulink · PTC Creo

**Level 6: Master & AI, with Erasmus** · 04/2021 – 12/2023 · Universität Ulm · Oulu, Finland
Scene: winter, snow falling (small white dots animated on scroll), a split skyline (Ulm on the left, Nordic pines and a low sun on the right), figure pose `sit-desk` with a laptop glowing faintly; a neural-network outline drawn in the sky.
Story: M.Sc. Information Systems Engineering, specialising in machine learning and pattern recognition, grade 1.8. Erasmus+ semester at the University of Oulu, Finland (09–12/2022). Scholarship holder of the Ernst-Wilken-Stiftung (12/2021–03/2023).
Side quests:
- Working student → intern, Liebherr Digital Development Center · 2022–2023: deep-learning models in PyTorch on Databricks, explainable layer visualisation, contour detection integrated into an annotation tool
- Research assistant, Ulm University Hospital · 07–11/2023: DenseNet and U-Net for tumour segmentation, automated medical-image preprocessing
- Master thesis at Bosch Rexroth · 06–12/2023: "Camera-based 6DoF position measurement: a computer vision approach", grade 1.3; invention disclosure filed 12/2023
Chips: PyTorch · Computer vision · Databricks · Scholarship

**Level 7: Engineer & trainer** · 01/2024 – 10/2025 · Bosch Rexroth AG, Ulm
Scene: factory hall in light grey, hydraulic machine and conveyor silhouettes, a screen showing a chat-bubble icon (LLM chatbot); figure pose `present` pointing at a whiteboard, with 3 small seated listener silhouettes in a lighter tint.
Story: Software engineer and trainer for AI and digitalisation. Designed and led trainings in factory automation, AI and machine connectivity. Led development of an LLM chatbot for digital learning, from prototype to Azure deployment. Automated processes, cutting manual effort by 80%. Technical lead of a deep-learning system for real-time assembly and quality monitoring (PyTorch, OpenCV, YOLO).
Chips: LLMs · Azure · YOLO · Training · −80% manual work

**Level 8: Today: PhD & Technical Platform Owner AI** · since 10/2025 · KIT (ifab) · Bosch Rexroth, Ulm
Scene: night over Ulm (Minster silhouette), a glowing cyan knowledge-graph network in the sky (nodes pulse softly, edges draw in on scroll), a monitor showing a detection box labelled "part detected · 0.97"; figure pose `point-screen` with the cyan AR visor, and a soft blue glow behind the figure.
Story: Industrial PhD (Dr.-Ing.) at KIT with Bosch Rexroth on human-centred AI for industrial knowledge management. Technical Platform Owner for the Digital Platform: leading the software team for the "Fluid+" hydraulic training system (Python SDK, FastAPI gateway, WebSocket telemetry, React on ctrlX CORE), AR assembly assistance with YOLO-OBB, and a multi-agent RAG assistant (Neo4j knowledge graph, hybrid BM25/dense search, Azure Container Apps). Supervising 2 master theses.
Stat tiles inside the card (3 columns, big number in Manrope): **3** publications · **1** invention filed · **2** master theses supervised
Final button: "Back to start" + "Open full CV".

## CV section content (Lebenslauf)

**Header:** Mohamed Amine Guedria. Doctoral candidate (Dr.-Ing.) · Technical Platform Owner AI. M.Sc. Information Systems Engineering · B.Eng. Mechatronics. Ulm, Germany.
**Contact (sidebar):** [email, only if I confirm] · linkedin.com/in/amine-guedria-89a13a197 · aminost.github.io/webprofile · github.com/aminost
⚠️ Do **not** publish phone number, home address or date of birth.

**Profile:** Doctoral researcher and Technical Platform Owner at the intersection of AI research and industrial practice. I build human-centred AI solutions, from computer vision and AR assistance to LLM-based knowledge systems, and lead interdisciplinary software teams from idea to production. I translate complex requirements between frontend, PLC/hardware and management into solutions that work.

**Experience**: the jobs from levels 5–8, newest first, each with dates, title, company, city and 3–5 bullet points. Use these titles:
- 10/2025–today: Technical Platform Owner, AI & Digital Platform · Bosch Rexroth AG, Ulm
- 01/2024–10/2025: Software Engineer & Trainer, AI & Digitalization · Bosch Rexroth AG, Ulm
- 06/2023–12/2023: Master's thesis student · Bosch Rexroth AG, Ulm
- 07/2023–11/2023: Research assistant · Ulm University Hospital
- 02/2023–04/2023: Intern · Liebherr Digital Development Center, Ulm
- 03/2022–08/2022: Working student · Liebherr Digital Development Center, Ulm
- 09/2019–03/2022: Working student · Elektrobit Automotive GmbH, Ulm
- 04/2020–09/2020: Bachelor's thesis student · Elektrobit Automotive GmbH, Ulm
- 03/2019–08/2019: Intern · Daimler TSS GmbH, Ulm
- 11/2017–02/2019: Working student · Continental ADC, Lindau/Ulm

**Education**
- 10/2025–today: PhD (Dr.-Ing.) · Karlsruhe Institute of Technology (KIT), ifab. Industrial PhD with Bosch Rexroth AG
- 04/2021–12/2023: M.Sc. Information Systems Engineering · Ulm University. Grade 1.8. Erasmus+ at the University of Oulu, Finland (09–12/2022)
- 03/2016–01/2021: B.Eng. Mechatronics · Technische Hochschule Ulm. Grade 2.5
- 09/2010–06/2014: Bac (Allgemeine Hochschulreife), technical · Lycée Ksibet El Mediouni, Tunisia. Grade 2.5

**Publications**
- Guedria, M. A., Dommermuth, M. (2026). *A Taxonomy and Reference Architecture for AI-Enabled Industrial Knowledge Management.* ECKM 2026, Rome (submitted).
- Guedria, M. A., Dommermuth, M. (2026). *Developing Next Gen Learning Factories for Industrial Requirements and Environment.* Conference on Learning Factories (CLF), Bolzano.
- Dommermuth, M., Riesch, L., Guedria, M. A. (2025). *Menschenzentrierter KI-Chatbot für Lerninhalte.* 71st GfA Spring Congress, Aachen.

**Awards:** Ernst-Wilken-Stiftung scholarship (12/2021–03/2023) · Invention disclosure filed, computer vision (12/2023)

**Sidebar: skills**
- Programming: very good: Python, Java · good: TypeScript/JavaScript, SQL · basic: C/C++, HTML/CSS (show as small 3-step meters)
- AI/ML: PyTorch, TensorFlow, OpenCV, YOLO, LLMs/RAG, multi-agent systems, Neo4j
- Cloud/DevOps: Azure, Docker, Git, Linux, CI/CD
- Industrial: ctrlX CORE, OPC UA, PLC integration, Raspberry Pi/Arduino
- Other: FastAPI, React, n8n, Power BI, Jira, Matlab/Simulink, PTC Creo
- Languages: Arabic native, French native, German C1, English C1 (5-dot meters)
- Volunteering & sport: Jugendmigrationsdienste Ulm (2021–2023) · Kickboxing, Zam-Zam e.V. Ulm (2019–2023) · Athletics, Tunisian national championships 2010/2013

## Responsive & accessibility

- Mobile first. Under 768px: scenes are not pinned. Each level is a normal section with the SVG scene on top (16:10) and the card below; the timeline becomes a horizontally scrollable row with scroll-snap; CV becomes one column.
- No horizontal overflow at 360px width.
- Semantic HTML: `header`, `main`, one `section` per level with `aria-labelledby`, real `<button>` and `<a>`. Decorative SVG: `aria-hidden="true"`.
- Colour contrast ≥ 4.5:1 for text (check the white header name on dark skies).
- Every animation is disabled or reduced under `prefers-reduced-motion: reduce`.
- `<html lang>` and `dir` update when the language changes; in RTL, mirror the card side and the arrow icons, but keep the journey direction Tunisia → Germany.

## SEO & meta

Title "Amine Guedria: From Monastir to Ulm"; meta description; Open Graph image (generate a 1200×630 PNG of the title screen with a small script, or a static SVG converted at build time); `hreflang` alternates; JSON-LD `Person` schema (name, jobTitle, alumniOf KIT / Ulm University / THU, sameAs LinkedIn and GitHub). No email in JSON-LD.

## File structure

```
index.html
src/main.ts            // boot, i18n, language switcher
src/scenes/level1.ts … level8.ts, title.ts   // each exports an SVG string + a GSAP timeline factory
src/figure.ts          // silhouette poses
src/i18n/en.json de.json fr.json ar.json
src/cv.ts              // renders the CV from src/data/cv.json
src/data/cv.json       // all CV data (single source of truth)
src/styles/tokens.css base.css scenes.css cv.css print.css
.github/workflows/deploy.yml
README.md              // how to edit content, run, deploy
```

## Working method

1. Scaffold the project and the design tokens; show me the title screen first.
2. Build `figure.ts` with all poses and a `/poses.html` dev page that shows them side by side.
3. Build the levels one at a time, in order, each with its pinned scroll animation.
4. Build the CV section and the print stylesheet.
5. Add i18n (all 4 languages, RTL), SEO and the deploy workflow.
6. Run `npm run build`, fix every TypeScript and console error, check at 360px, 768px and 1440px, and run Lighthouse.
Keep `[placeholders]` visible wherever information is missing. Never invent facts, numbers or employers.

## Done when

- [ ] `npm run dev` shows the title screen; scrolling plays all 8 levels with smooth pinned transitions
- [ ] The silhouette figure is present in every level, in the right pose, and moves on scroll
- [ ] EN / DE / FR / AR all work; Arabic is fully RTL; the choice persists
- [ ] The CV section prints cleanly to a 2-page A4 PDF
- [ ] Works on a phone at 360px with no horizontal scroll
- [ ] Reduced motion respected; keyboard navigation works; Lighthouse targets met
- [ ] Deploys to GitHub Pages through the Actions workflow
