/* Project feed graphics and the hero subject, drawn for the dark "camera feed" look. */

const W = 400, H = 240;
const MONO = "font-family=\"JetBrains Mono, ui-monospace, monospace\"";
const svg = (body: string) =>
  `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="${W}" height="${H}" fill="#0B1220"/>${grid()}${body}</svg>`;

function grid() {
  let p = '';
  for (let x = 20; x < W; x += 20) p += `M${x} 0V${H}`;
  for (let y = 20; y < H; y += 20) p += `M0 ${y}H${W}`;
  return `<path d="${p}" stroke="#142035" stroke-width="1"/>`;
}

const B = '#5AA9FF', C = '#FF7A5C', G = '#3EE0B0', L = '#26324A', S = '#8C95A5';
const box = (x: number, y: number, w: number, h: number, c = B) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="1.5"/>` +
  `<path d="M${x} ${y + 10}V${y}H${x + 10}M${x + w - 10} ${y}H${x + w}V${y + 10}M${x + w} ${y + h - 10}V${y + h}H${x + w - 10}M${x + 10} ${y + h}H${x}V${y + h - 10}" fill="none" stroke="${c}" stroke-width="3"/>`;
const tag = (x: number, y: number, t: string, c = B) =>
  `<rect x="${x}" y="${y - 15}" width="${t.length * 6.3 + 10}" height="15" fill="${c}"/><text x="${x + 5}" y="${y - 4}" ${MONO} font-size="10.5" fill="#06101F">${t}</text>`;

export const ART: Record<string, string> = {
  /* AR assembly: pump housing seen from above, oriented box + AR arrow */
  ar: svg(
    `<g transform="rotate(-12 200 128)">
       <rect x="128" y="80" width="150" height="92" rx="14" fill="#16213A" stroke="${L}"/>
       <circle cx="176" cy="126" r="27" fill="#1B2842" stroke="#33415A" stroke-width="2"/><circle cx="176" cy="126" r="9" fill="#06101F"/>
       <rect x="214" y="106" width="48" height="40" rx="6" fill="#1B2842" stroke="#33415A"/>
       ${box(116, 68, 174, 116)}
     </g>` + tag(110, 52, 'pump_housing 0.97') +
    `<path d="M310 190 L338 190 M330 182 L338 190 L330 198" stroke="${G}" stroke-width="2.5" fill="none"/><text x="250" y="194" ${MONO} font-size="10.5" fill="${G}">insert ▸</text>`),

  /* RAG: graph with query path highlighted */
  rag: svg((() => {
    const n: [number, number][] = [[200, 120], [110, 70], [96, 166], [296, 66], [312, 170], [200, 40], [196, 204], [40, 112], [362, 118]];
    const e = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [2, 7], [3, 8], [4, 8], [1, 5], [3, 5]];
    const hot = new Set(['0-3', '3-8']);
    return e.map(([a, b]) => `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="${hot.has(a + '-' + b) ? B : L}" stroke-width="${hot.has(a + '-' + b) ? 2.5 : 1.5}"/>`).join('') +
      n.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 0 ? 13 : 7}" fill="${i === 0 || i === 3 || i === 8 ? B : '#1B2842'}" stroke="${i === 0 ? '#fff' : '#33415A'}" stroke-width="1.5"/>`).join('') +
      box(276, 46, 40, 40, C) + tag(276, 40, 'source', C);
  })()),

  /* Fluid+: live telemetry */
  fluid: svg(
    `<path d="M0 160 C40 150 60 100 100 106 S160 170 200 142 S260 70 300 84 S360 130 400 108" fill="none" stroke="${B}" stroke-width="2.5"/>
     <path d="M0 160 C40 150 60 100 100 106 S160 170 200 142 S260 70 300 84 S360 130 400 108 V240 H0Z" fill="${B}" opacity=".08"/>
     <path d="M0 190 C60 184 90 166 140 174 S240 196 290 178 S360 166 400 172" fill="none" stroke="${S}" stroke-width="1.5" stroke-dasharray="4 5"/>
     <line x1="300" y1="20" x2="300" y2="240" stroke="${C}" stroke-width="1"/><circle cx="300" cy="84" r="5" fill="#06101F" stroke="${C}" stroke-width="2.5"/>
     <circle cx="24" cy="28" r="4" fill="${G}"/><text x="36" y="32" ${MONO} font-size="10.5" fill="${S}">ws://telemetry · live</text>`),

  /* LLM chatbot: dialogue with a highlighted answer */
  chat: svg(
    `<rect x="40" y="36" width="180" height="40" rx="10" fill="#16213A"/><rect x="56" y="50" width="110" height="6" rx="3" fill="#3A4558"/><rect x="56" y="61" width="70" height="6" rx="3" fill="#2A3342"/>
     <rect x="170" y="100" width="190" height="58" rx="10" fill="#15284A"/>
     <rect x="186" y="115" width="140" height="6" rx="3" fill="${B}"/><rect x="186" y="127" width="150" height="6" rx="3" fill="#3B6FD1"/><rect x="186" y="139" width="90" height="6" rx="3" fill="#3B6FD1"/>
     ${box(162, 92, 206, 74)}` + tag(162, 86, 'answer 0.94') +
    `<rect x="40" y="184" width="86" height="30" rx="10" fill="#16213A"/><circle cx="64" cy="199" r="3.5" fill="${S}"/><circle cx="80" cy="199" r="3.5" fill="#5A6374"/><circle cx="96" cy="199" r="3.5" fill="#3A4558"/>`),

  /* 6DoF: axes */
  pose: svg(
    `<g stroke-width="2.5" stroke-linecap="round">
       <line x1="200" y1="140" x2="300" y2="172" stroke="${C}"/>
       <line x1="200" y1="140" x2="200" y2="38" stroke="${G}"/>
       <line x1="200" y1="140" x2="116" y2="188" stroke="${B}"/>
     </g>
     <path d="M136 108 Q200 66 264 108" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.5" stroke-dasharray="4 4"/>
     <circle cx="200" cy="140" r="6" fill="#fff"/>
     <g ${MONO} font-size="12" fill="#fff"><text x="308" y="178">x</text><text x="196" y="30">z</text><text x="100" y="202">y</text></g>
     <text x="20" y="226" ${MONO} font-size="10.5" fill="${S}">[R | t] · 6DoF</text>`),

  /* Driver monitoring: face box + eye boxes */
  eye: svg(
    `<ellipse cx="200" cy="124" rx="62" ry="78" fill="#16213A" stroke="${L}"/>
     <path d="M160 108 Q176 96 192 108 Q176 120 160 108Z M208 108 Q224 96 240 108 Q224 120 208 108Z" fill="#0B1220" stroke="${S}"/>
     <circle cx="176" cy="108" r="5" fill="${B}"/><circle cx="224" cy="108" r="5" fill="${B}"/>
     <path d="M184 160 Q200 168 216 160" stroke="${S}" stroke-width="2" fill="none"/>
     ${box(130, 40, 140, 170)}${box(154, 96, 44, 24, G)}${box(202, 96, 44, 24, G)}` +
    tag(130, 34, 'face 0.99') + `<text x="282" y="112" ${MONO} font-size="10.5" fill="${G}">eyes open</text>`)
};

/** Hero subject when no photo is set: a head-and-shoulders silhouette with pose keypoints. */
export const SUBJECT = `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2433"/><stop offset="1" stop-color="#0B1220"/></linearGradient>
    <radialGradient id="glow" cx=".5" cy=".38" r=".6"><stop offset="0" stop-color="#5AA9FF" stop-opacity=".22"/><stop offset="1" stop-color="#5AA9FF" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="400" height="500" fill="#0A0D12"/><rect width="400" height="500" fill="url(#glow)"/>
  <path d="M40 500 C48 404 110 360 160 346 L170 314 C140 296 124 262 124 214 C124 150 158 110 200 110 C242 110 276 150 276 214 C276 262 260 296 230 314 L240 346 C290 360 352 404 360 500Z" fill="url(#sg)" stroke="#26303F" stroke-width="1.5"/>
  <g stroke="#5AA9FF" stroke-width="1.5" fill="none" opacity=".9">
    <path d="M172 206 L200 236 L228 206 M200 236 L200 270 M200 330 L120 382 M200 330 L280 382 M200 270 L200 330"/>
  </g>
  <g fill="#fff" stroke="#5AA9FF" stroke-width="2">
    <circle cx="172" cy="206" r="4"/><circle cx="228" cy="206" r="4"/><circle cx="200" cy="236" r="4"/><circle cx="200" cy="270" r="4"/><circle cx="200" cy="330" r="4.5"/><circle cx="120" cy="382" r="4.5"/><circle cx="280" cy="382" r="4.5"/>
  </g>
</svg>`;
