/* Header graphics for the six project cards (inline SVG, 400×220 viewBox). */

const W = 400, H = 220;
const svg = (body: string, bg: string) =>
  `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`;

const grid = (stroke: string, step = 20) => {
  let p = '';
  for (let x = step; x < W; x += step) p += `M${x} 0V${H}`;
  for (let y = step; y < H; y += step) p += `M0 ${y}H${W}`;
  return `<path d="${p}" stroke="${stroke}" stroke-width="1"/>`;
};

const label = (x: number, y: number, text: string, fill = '#2F5BEA', color = '#fff') => {
  const w = text.length * 6.6 + 14;
  return `<rect x="${x}" y="${y}" width="${w}" height="18" rx="4" fill="${fill}"/><text x="${x + 7}" y="${y + 12.5}" font-family="IBM Plex Mono, ui-monospace, monospace" font-size="11" fill="${color}">${text}</text>`;
};

export const ART: Record<string, string> = {
  /* AR assembly: dark grid, a pump part with an oriented bounding box */
  ar: svg(
    grid('#1A2030') +
    `<g transform="rotate(-14 200 116)">
       <rect x="120" y="70" width="160" height="92" rx="14" fill="#232B3D" stroke="#3A4560"/>
       <circle cx="170" cy="116" r="26" fill="#2B3449" stroke="#4A5677" stroke-width="2"/>
       <circle cx="170" cy="116" r="9" fill="#0E1116"/>
       <rect x="208" y="98" width="52" height="36" rx="6" fill="#2B3449" stroke="#4A5677"/>
       <rect x="108" y="58" width="184" height="116" fill="none" stroke="#5B8CFF" stroke-width="2"/>
       <path d="M108 72V58H122M278 58H292V72M292 160V174H278M122 174H108V160" stroke="#fff" stroke-width="3" fill="none"/>
     </g>` +
    label(98, 26, 'pump part 0.97'),
    '#0E1116'),

  /* RAG: knowledge-graph nodes and edges */
  rag: svg(
    (() => {
      const n: [number, number, number][] = [[200, 110, 18], [110, 60, 10], [90, 150, 12], [300, 58, 11], [318, 158, 10], [200, 36, 8], [190, 188, 9], [40, 96, 7], [360, 108, 7]];
      const e = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [2, 7], [3, 8], [4, 8], [1, 5], [3, 5]];
      return e.map(([a, b]) => `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="#B9C7F7" stroke-width="1.5"/>`).join('') +
        n.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i === 0 ? '#2F5BEA' : i < 5 ? '#5B8CFF' : '#fff'}" stroke="#2F5BEA" stroke-width="1.5"/>`).join('');
    })() + label(236, 100, 'retrieve · BM25 + dense', '#0E1116'),
    '#EEF2FE'),

  /* Fluid+: telemetry chart */
  fluid: svg(
    grid('#EDEFF3', 40) +
    `<path d="M0 150 C40 140 60 90 100 96 S160 160 200 132 S260 60 300 74 S360 120 400 98" fill="none" stroke="#2F5BEA" stroke-width="3"/>
     <path d="M0 150 C40 140 60 90 100 96 S160 160 200 132 S260 60 300 74 S360 120 400 98 V220 H0Z" fill="#2F5BEA" opacity=".08"/>
     <path d="M0 176 C60 170 90 150 140 160 S240 182 290 164 S360 150 400 158" fill="none" stroke="#9AA3B5" stroke-width="2" stroke-dasharray="5 5"/>
     <circle cx="300" cy="74" r="6" fill="#fff" stroke="#2F5BEA" stroke-width="3"/>` +
    `<circle cx="26" cy="30" r="5" fill="#3FD08B"/><text x="38" y="34" font-family="Inter, sans-serif" font-size="12" fill="#3B414C">WebSocket telemetry · live</text>` +
    label(270, 40, 'pressure'),
    '#FFFFFF'),

  /* LLM chatbot: chat bubbles */
  chat: svg(
    `<rect x="40" y="34" width="190" height="44" rx="14" fill="#fff" stroke="#E4E6EA"/>
     <rect x="58" y="50" width="120" height="7" rx="3.5" fill="#C9CED8"/><rect x="58" y="62" width="80" height="7" rx="3.5" fill="#E4E6EA"/>
     <rect x="170" y="94" width="190" height="56" rx="14" fill="#2F5BEA"/>
     <rect x="188" y="110" width="140" height="7" rx="3.5" fill="#fff" opacity=".9"/><rect x="188" y="122" width="150" height="7" rx="3.5" fill="#fff" opacity=".6"/><rect x="188" y="134" width="90" height="7" rx="3.5" fill="#fff" opacity=".6"/>
     <rect x="40" y="166" width="96" height="34" rx="14" fill="#fff" stroke="#E4E6EA"/>
     <circle cx="66" cy="183" r="4" fill="#9AA3B5"/><circle cx="82" cy="183" r="4" fill="#B9C0CC"/><circle cx="98" cy="183" r="4" fill="#D5D9E0"/>`,
    '#F6F7F9'),

  /* 6DoF: coordinate axes on dark */
  pose: svg(
    grid('#1A2030') +
    `<g stroke-width="3" stroke-linecap="round">
       <line x1="200" y1="130" x2="300" y2="160" stroke="#FF6B6B"/>
       <line x1="200" y1="130" x2="200" y2="30" stroke="#3FD08B"/>
       <line x1="200" y1="130" x2="118" y2="176" stroke="#5B8CFF"/>
     </g>
     <path d="M140 100 Q200 60 260 100" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="4 4"/>
     <circle cx="200" cy="130" r="7" fill="#fff"/>
     <g font-family="IBM Plex Mono, ui-monospace, monospace" font-size="13" fill="#fff"><text x="308" y="166">x</text><text x="196" y="22">z</text><text x="102" y="188">y</text></g>` +
    label(24, 24, '6DoF pose', '#232B3D', '#C9D4F5'),
    '#0E1116'),

  /* Driver monitoring: eye with detection box */
  eye: svg(
    `<path d="M110 112 Q200 40 290 112 Q200 184 110 112Z" fill="#fff" stroke="#0E1116" stroke-width="3"/>
     <circle cx="200" cy="112" r="30" fill="#2F5BEA"/><circle cx="200" cy="112" r="13" fill="#0E1116"/><circle cx="209" cy="103" r="5" fill="#fff"/>
     <rect x="96" y="56" width="208" height="112" fill="none" stroke="#2F5BEA" stroke-width="2" stroke-dasharray="6 5"/>` +
    label(96, 34, 'eyes open · 0.93') +
    `<rect x="96" y="186" width="208" height="6" rx="3" fill="#E4E6EA"/><rect x="96" y="186" width="58" height="6" rx="3" fill="#3FD08B"/>`,
    '#F6F7F9')
};
