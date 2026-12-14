/* Road-trip portfolio: i18n, canvas driving game, CV renderer. No dependencies. */
(() => {
  "use strict";

  const LANGS = ["en", "de", "fr", "ar"];
  let lang = localStorage.getItem("lang") ||
    (LANGS.includes((navigator.language || "en").slice(0, 2)) ? navigator.language.slice(0, 2) : "en");

  const $ = (s) => document.querySelector(s);
  const t = (v) => (v == null ? "" : typeof v === "string" ? v : v[lang] ?? v.en ?? "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ======================= WORLD ======================= */
  const WORLD = 16000;          // world length in px
  const KM_TOTAL = 1900;        // ~ Tunis → Neu-Ulm
  const SEA_A = 0.465 * WORLD, SEA_B = 0.595 * WORLD;
  const stops = MILESTONES.map((m, i) => ({ ...m, i, x: m.pos * WORLD, done: false }));

  // skill coins: each stop's tags are laid out on the road leading up to it
  const coins = [];
  stops.forEach((s, i) => {
    const from = i === 0 ? 300 : stops[i - 1].x + 250;
    const n = s.tags.length;
    s.tags.forEach((tag, k) => {
      const x = from + ((s.x - 200 - from) * (k + 1)) / (n + 1);
      coins.push({ x, tag, got: false, sea: x > SEA_A && x < SEA_B });
    });
  });

  const state = {
    x: 0, v: 0, gas: false, brake: false, auto: false,
    running: false, paused: true, skills: 0, wheel: 0, time: 0,
    floaters: [], dust: []
  };

  /* ======================= HELPERS ======================= */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const deAmount = (x) => smooth(SEA_A - 600, SEA_B + 600, x); // 0 = Tunisia, 1 = Germany
  const inSea = (x) => x > SEA_A && x < SEA_B;

  /* ======================= CANVAS ======================= */
  const cv = $("#game"), ctx = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener("resize", resize);

  /* ---------- scenery pieces ---------- */
  function palm(x, y, s) {
    ctx.strokeStyle = "#8b5a2b"; ctx.lineWidth = 6 * s; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 10 * s, y - 50 * s, x + 4 * s, y - 95 * s); ctx.stroke();
    ctx.fillStyle = "#2f8f4e";
    for (let a = 0; a < 6; a++) {
      const ang = -Math.PI / 2 + (a - 2.5) * 0.55;
      ctx.beginPath();
      ctx.ellipse(x + 4 * s + Math.cos(ang) * 22 * s, y - 95 * s + Math.sin(ang) * 10 * s + 6 * s, 26 * s, 6 * s, ang, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function olive(x, y, s) {
    ctx.fillStyle = "#6b4f2a"; ctx.fillRect(x - 3 * s, y - 30 * s, 6 * s, 30 * s);
    ctx.fillStyle = "#7d8f52";
    [[0, -42, 20], [-14, -34, 14], [14, -34, 14]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill(); });
  }
  function tnHouse(x, y, s, seed) {
    const w = 60 * s, h = (40 + rnd(seed) * 25) * s;
    ctx.fillStyle = "#f7f4ee"; ctx.fillRect(x - w / 2, y - h, w, h);
    if (rnd(seed + 1) > 0.5) { ctx.fillStyle = "#f7f4ee"; ctx.beginPath(); ctx.arc(x, y - h, 16 * s, Math.PI, 0); ctx.fill(); ctx.fillStyle = "#1f6fb2"; ctx.beginPath(); ctx.arc(x, y - h, 9 * s, Math.PI, 0); ctx.fill(); }
    ctx.fillStyle = "#1f6fb2";                         // blue door + windows
    ctx.beginPath(); ctx.roundRect(x - 7 * s, y - 24 * s, 14 * s, 24 * s, [7 * s, 7 * s, 0, 0]); ctx.fill();
    ctx.fillRect(x - 24 * s, y - h + 10 * s, 10 * s, 10 * s); ctx.fillRect(x + 14 * s, y - h + 10 * s, 10 * s, 10 * s);
  }
  function fir(x, y, s, c) {
    ctx.fillStyle = "#5a3d22"; ctx.fillRect(x - 3 * s, y - 14 * s, 6 * s, 14 * s);
    ctx.fillStyle = c;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x, y - (95 - i * 22) * s); ctx.lineTo(x - (18 + i * 7) * s, y - (40 - i * 12) * s); ctx.lineTo(x + (18 + i * 7) * s, y - (40 - i * 12) * s); ctx.fill(); }
  }
  function deHouse(x, y, s, seed) {
    const w = 64 * s, h = 46 * s;
    ctx.fillStyle = "#f3e6cf"; ctx.fillRect(x - w / 2, y - h, w, h);
    ctx.strokeStyle = "#5b3a22"; ctx.lineWidth = 3 * s;   // half-timbering
    ctx.strokeRect(x - w / 2, y - h, w, h);
    ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x + w / 2, y - h / 2);
    ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 6, y - h / 2); ctx.moveTo(x + w / 2, y - h); ctx.lineTo(x + w / 6, y - h / 2); ctx.stroke();
    ctx.fillStyle = rnd(seed) > 0.5 ? "#a33a2c" : "#7a2e24";
    ctx.beginPath(); ctx.moveTo(x - w / 2 - 6 * s, y - h); ctx.lineTo(x, y - h - 36 * s); ctx.lineTo(x + w / 2 + 6 * s, y - h); ctx.fill();
    ctx.fillStyle = "#ffd977"; ctx.fillRect(x - 6 * s, y - 20 * s, 12 * s, 20 * s);
  }
  function turbine(x, y, s, time) {
    ctx.strokeStyle = "#f2f4f7"; ctx.lineWidth = 4 * s;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 120 * s); ctx.stroke();
    ctx.save(); ctx.translate(x, y - 120 * s); ctx.rotate(time * 0.8);
    for (let i = 0; i < 3; i++) { ctx.rotate((Math.PI * 2) / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -46 * s); ctx.lineWidth = 3 * s; ctx.stroke(); }
    ctx.restore();
  }
  function minster(x, y) {     // gothic cathedral silhouette — the finish line landmark
    ctx.fillStyle = "#cfc6b8";
    ctx.fillRect(x - 70, y - 90, 140, 90);
    ctx.fillRect(x - 22, y - 200, 44, 120);
    ctx.beginPath(); ctx.moveTo(x - 22, y - 200); ctx.lineTo(x, y - 300); ctx.lineTo(x + 22, y - 200); ctx.fill();
    ctx.fillStyle = "#b5ab9b";
    for (let i = -1; i <= 1; i += 2) { ctx.beginPath(); ctx.moveTo(x + i * 70, y - 90); ctx.lineTo(x + i * 55, y - 130); ctx.lineTo(x + i * 40, y - 90); ctx.fill(); }
    ctx.fillStyle = "#6c7890";
    for (let i = 0; i < 4; i++) ctx.fillRect(x - 10, y - 185 + i * 26, 20, 14);
    for (let i = -2; i <= 2; i++) if (i) { ctx.beginPath(); ctx.roundRect(x + i * 24 - 6, y - 70, 12, 40, [6, 6, 0, 0]); ctx.fill(); }
  }

  /* ---------- the car ---------- */
  function car(x, y, sea) {
    const bob = sea ? Math.sin(state.time * 2.2) * 3 : (Math.abs(state.v) > 20 ? Math.sin(state.time * 30) * 0.8 : 0);
    ctx.save(); ctx.translate(x, y + bob);
    if (sea) {                                         // ferry under the car
      ctx.fillStyle = "#f4f6fa";
      ctx.beginPath(); ctx.moveTo(-120, -6); ctx.lineTo(110, -6); ctx.lineTo(90, 30); ctx.lineTo(-100, 30); ctx.fill();
      ctx.fillStyle = "#1f4e8c"; ctx.fillRect(-108, 10, 205, 6);
      ctx.fillStyle = "#f4f6fa"; ctx.fillRect(-90, -60, 50, 54);
      ctx.fillStyle = "#e63946"; ctx.fillRect(-80, -82, 14, 22);
      ctx.fillStyle = "#7fb3e6"; for (let i = 0; i < 3; i++) ctx.fillRect(-84 + i * 15, -50, 9, 9);
      ctx.translate(20, -6);
    }
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(0, 2, 56, 6, 0, 0, 7); ctx.fill();
    // body
    ctx.fillStyle = "#e63946";
    ctx.beginPath(); ctx.roundRect(-55, -34, 110, 24, 8); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-32, -34); ctx.lineTo(-20, -58); ctx.lineTo(22, -58); ctx.lineTo(38, -34); ctx.fill();
    // windows
    ctx.fillStyle = "#bfe3ff";
    ctx.beginPath(); ctx.moveTo(-24, -36); ctx.lineTo(-16, -53); ctx.lineTo(-2, -53); ctx.lineTo(-2, -36); ctx.fill();
    ctx.beginPath(); ctx.moveTo(3, -36); ctx.lineTo(3, -53); ctx.lineTo(19, -53); ctx.lineTo(31, -36); ctx.fill();
    // suitcase on the roof
    ctx.fillStyle = "#7a4a26"; ctx.fillRect(-14, -72, 30, 14);
    ctx.strokeStyle = "#3d2412"; ctx.lineWidth = 2; ctx.strokeRect(-14, -72, 30, 14);
    ctx.beginPath(); ctx.moveTo(-4, -72); ctx.lineTo(-4, -76); ctx.lineTo(6, -76); ctx.lineTo(6, -72); ctx.stroke();
    // lights
    ctx.fillStyle = "#ffe066"; ctx.fillRect(48, -28, 7, 6);
    ctx.fillStyle = "#ffb3b3"; ctx.fillRect(-55, -28, 5, 6);
    // wheels
    [-32, 32].forEach((wx) => {
      ctx.save(); ctx.translate(wx, -8); ctx.rotate(state.wheel);
      ctx.fillStyle = "#1c1c1c"; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill();
      ctx.fillStyle = "#bfc5cf"; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill();
      ctx.strokeStyle = "#bfc5cf"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.moveTo(0, -9); ctx.lineTo(0, 9); ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
  }

  /* ======================= RENDER ======================= */
  function render() {
    const de = deAmount(state.x);
    const gY = Math.round(H * 0.72);
    const carSX = Math.round(W * 0.3);
    const cam = state.x - carSX;           // world x at screen left
    const toS = (wx, p = 1) => (wx - state.x) * p + carSX;

    // sky
    const sky = ctx.createLinearGradient(0, 0, 0, gY);
    sky.addColorStop(0, mix("#3e9bdc", "#5f8fca", de));
    sky.addColorStop(1, mix("#ffe1a6", "#d9e6f2", de));
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gY);

    // sun
    ctx.fillStyle = mix("#ffd23f", "#fff4c2", de);
    ctx.globalAlpha = 1 - de * 0.4;
    ctx.beginPath(); ctx.arc(W * 0.78, H * 0.18, 34 - de * 8, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;

    // clouds (more in Germany)
    ctx.fillStyle = "rgba(255,255,255,.85)";
    for (let i = 0; i < 9; i++) {
      if (rnd(i + 50) > 0.35 + de * 0.6) continue;
      const span = W + 400;
      const cx = ((rnd(i) * span - cam * 0.08 - state.time * 8) % span + span) % span - 200;
      const cy = 40 + rnd(i + 9) * H * 0.22;
      ctx.beginPath(); ctx.arc(cx, cy, 22, 0, 7); ctx.arc(cx + 26, cy - 8, 28, 0, 7); ctx.arc(cx + 54, cy, 20, 0, 7); ctx.fill();
    }

    // far hills / dunes / alps
    ctx.fillStyle = mix("#e0b277", "#8aa6b8", de);
    ctx.beginPath(); ctx.moveTo(0, gY);
    for (let sx = 0; sx <= W + 20; sx += 20) {
      const wx = cam * 0.2 + sx;
      const alps = smooth(0.8 * WORLD, 0.95 * WORLD, cam + sx) * 60;
      const hgt = 50 + Math.sin(wx * 0.004) * 25 + Math.sin(wx * 0.011) * 12 + alps * (0.6 + Math.abs(Math.sin(wx * 0.009)));
      ctx.lineTo(sx, gY - 30 - hgt);
    }
    ctx.lineTo(W, gY); ctx.fill();
    ctx.fillStyle = mix("#d39d5c", "#6f9b5e", de);
    ctx.beginPath(); ctx.moveTo(0, gY);
    for (let sx = 0; sx <= W + 20; sx += 20) { const wx = cam * 0.4 + sx; ctx.lineTo(sx, gY - 25 - Math.sin(wx * 0.006 + 1) * 18 - Math.sin(wx * 0.017) * 8); }
    ctx.lineTo(W, gY); ctx.fill();

    // sea backdrop between ports
    const seaL = toS(SEA_A), seaR = toS(SEA_B);
    if (seaR > 0 && seaL < W) {
      const g = ctx.createLinearGradient(0, gY - 50, 0, H);
      g.addColorStop(0, "#2a8bc9"); g.addColorStop(1, "#0d4f84");
      ctx.fillStyle = g; ctx.fillRect(Math.max(0, seaL), gY - 45, Math.min(W, seaR) - Math.max(0, seaL), H);
    }

    // mid layer objects (parallax 0.7)
    const P = 0.7, SP = 120;
    const first = Math.floor((cam * P - 100) / SP), last = Math.ceil((cam * P + W + 100) / SP);
    for (let i = first; i <= last; i++) {
      if (rnd(i) < 0.35) continue;
      const sx = i * SP - cam * P + rnd(i + 3) * 60;
      const wx = cam + sx;                               // approx world position for zone choice
      if (wx > SEA_A - 150 && wx < SEA_B + 150) continue;
      const y = gY - 4, s = 0.7 + rnd(i + 7) * 0.5, r = rnd(i + 11);
      if (wx < SEA_A) {
        if (r < 0.4) palm(sx, y, s); else if (r < 0.7) olive(sx, y, s); else tnHouse(sx, y, s, i);
      } else {
        if (r < 0.5) fir(sx, y, s, r < 0.25 ? "#2e6b3f" : "#3c7d4a"); else if (r < 0.8) deHouse(sx, y, s, i); else turbine(sx, y, s, state.time + i);
      }
    }

    // finish landmark
    const mx = toS(WORLD - 260, 1);
    if (mx > -200 && mx < W + 200) minster(mx, gY - 2);

    // ground + road
    const ground = mix("#e7c48a", "#5e9b4f", de);
    ctx.fillStyle = ground; ctx.fillRect(0, gY, W, H - gY);
    ctx.fillStyle = "#3b3f48"; ctx.fillRect(0, gY + 8, W, 46);
    ctx.fillStyle = "#e9e9e9";
    for (let wx = Math.floor(cam / 80) * 80; wx < cam + W + 80; wx += 80) ctx.fillRect(wx - cam, gY + 29, 40, 4);
    ctx.fillStyle = mix("#c9a46b", "#4c8a41", de); ctx.fillRect(0, gY + 54, W, 4);

    // water over the road during the crossing, with docks
    if (seaR > 0 && seaL < W) {
      ctx.fillStyle = "#1b6fae"; ctx.fillRect(Math.max(0, seaL), gY, Math.min(W, seaR) - Math.max(0, seaL), H - gY);
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2;
      for (let row = 0; row < 4; row++) {
        ctx.beginPath();
        for (let sx = Math.max(0, seaL); sx < Math.min(W, seaR); sx += 6) {
          const yy = gY + 14 + row * 24 + Math.sin((sx + cam) * 0.03 + state.time * 2 + row) * 3;
          sx === Math.max(0, seaL) ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy);
        }
        ctx.stroke();
      }
      ctx.fillStyle = "#6d5844";
      [seaL, seaR - 40].forEach((dx) => ctx.fillRect(dx, gY + 4, 40, 10));
    }

    // coins
    coins.forEach((c) => {
      if (c.got) return;
      const sx = toS(c.x); if (sx < -60 || sx > W + 60) return;
      const y = gY - 95 + Math.sin(state.time * 3 + c.x) * 6;
      ctx.fillStyle = "#ffcf3f"; ctx.strokeStyle = "#b8860b"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sx, y, 15, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7a5200"; ctx.font = "bold 14px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("★", sx, y + 1);
    });

    // milestone signs
    stops.forEach((s) => {
      const sx = toS(s.x + 70); if (sx < -150 || sx > W + 150) return;
      const top = gY - 150;
      ctx.fillStyle = "#5a4632"; ctx.fillRect(sx - 3, top, 6, 150);
      ctx.fillStyle = s.done ? "#2a9d8f" : (s.zone === "de" ? "#1d4ed8" : "#0f766e");
      ctx.beginPath(); ctx.roundRect(sx - 70, top - 8, 140, 56, 8); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(sx - 66, top - 4, 132, 48, 6); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "22px system-ui"; ctx.fillText(s.icon, sx - 42, top + 20);
      ctx.font = "bold 13px system-ui"; ctx.fillText(t(s.year).slice(0, 14), sx + 14, top + 12);
      ctx.font = "11px system-ui"; ctx.fillText(s.done ? "✓" : `${s.i + 1}/${stops.length}`, sx + 14, top + 30);
    });

    // dust particles
    state.dust.forEach((d) => { ctx.fillStyle = `rgba(200,180,150,${d.a})`; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); });

    // the car
    car(carSX, gY + 30, inSea(state.x));

    // floating "+skill" texts
    ctx.textAlign = "center"; ctx.font = "bold 15px system-ui";
    state.floaters.forEach((f) => { ctx.fillStyle = `rgba(255,214,79,${f.a})`; ctx.fillText("+ " + f.text, f.x, f.y); });
  }

  /* ======================= UPDATE ======================= */
  function update(dt) {
    state.time += dt;
    if (!state.paused) {
      const max = inSea(state.x) ? 650 : 900;
      if (state.gas || state.auto) state.v += 650 * dt;
      else if (state.brake) state.v -= 1300 * dt;
      else state.v -= Math.sign(state.v) * Math.min(Math.abs(state.v), 260 * dt);
      state.v = clamp(state.v, -250, max);
      state.x = clamp(state.x + state.v * dt, 0, WORLD);
      if (state.x === 0 && state.v < 0) state.v = 0;
      state.wheel += (state.v * dt) / 12;

      // dust
      if (Math.abs(state.v) > 200 && !inSea(state.x) && Math.random() < 0.6)
        state.dust.push({ x: W * 0.3 - 60, y: H * 0.72 + 28, r: 3 + Math.random() * 4, a: 0.5, vx: -60 - Math.random() * 60 });

      // coins
      coins.forEach((c) => {
        if (!c.got && Math.abs(c.x - state.x) < 30) {
          c.got = true; state.skills++;
          state.floaters.push({ text: c.tag, x: W * 0.3, y: H * 0.72 - 110, a: 1 });
          updateHud();
        }
      });

      // milestones
      const next = stops.find((s) => !s.done);
      if (next && state.x >= next.x) { state.x = next.x; state.v = 0; openStop(next); }
      if (!next && state.x >= WORLD - 320) { state.v = 0; state.paused = true; $("#finish").classList.remove("hidden"); }
      updateHud();
    }
    state.dust.forEach((d) => { d.x += d.vx * dt; d.a -= dt * 0.8; d.r += dt * 6; });
    state.dust = state.dust.filter((d) => d.a > 0);
    state.floaters.forEach((f) => { f.y -= 40 * dt; f.a -= dt * 0.7; });
    state.floaters = state.floaters.filter((f) => f.a > 0);
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt); render();
    requestAnimationFrame(loop);
  }

  /* ======================= UI / HUD ======================= */
  function updateHud() {
    $("#hud-km").textContent = Math.round((state.x / WORLD) * KM_TOTAL);
    $("#hud-stops").textContent = stops.filter((s) => s.done).length;
    $("#hud-skills").textContent = state.skills;
    const p = (state.x / WORLD) * 100;
    $("#prog-fill").style.width = p + "%";
    $("#prog-car").style.left = p + "%";
    document.querySelectorAll("#prog-dots span").forEach((d, i) => d.classList.toggle("done", stops[i].done));
    document.querySelectorAll("#log-list li").forEach((li, i) => li.classList.toggle("done", stops[i].done));
  }

  let current = null;
  function openStop(s) {
    current = s; state.paused = true;
    $("#s-icon").textContent = s.icon;
    $("#s-year").textContent = t(s.year);
    $("#s-place").textContent = t(s.place);
    $("#s-title").textContent = t(s.title);
    $("#s-text").textContent = t(s.text);
    $("#s-tags").innerHTML = s.tags.map((g) => `<span class="tag">${esc(g)}</span>`).join("");
    const link = $("#s-link");
    if (s.link) { link.href = s.link; link.classList.remove("hidden"); } else link.classList.add("hidden");
    $("#stop").classList.remove("hidden");
    $("#btn-cont").focus();
  }
  function closeStop() {
    if (!current) return;
    current.done = true; current = null;
    state.x += 2;
    $("#stop").classList.add("hidden");
    state.paused = false; updateHud();
  }
  function jumpTo(i) {
    stops.forEach((s, k) => (s.done = k < i));
    coins.forEach((c) => (c.got = c.x < stops[i].x));
    state.skills = coins.filter((c) => c.got).length;
    state.x = stops[i].x; state.v = 0;
    $("#start").classList.add("hidden"); $("#finish").classList.add("hidden");
    showView("game");
    window.scrollTo({ top: 0, behavior: "smooth" });
    openStop(stops[i]);
  }
  function reset() {
    stops.forEach((s) => (s.done = false)); coins.forEach((c) => (c.got = false));
    Object.assign(state, { x: 0, v: 0, skills: 0, paused: false });
    $("#finish").classList.add("hidden"); updateHud();
  }
  function setAuto(on) { state.auto = on; $("#auto-state").textContent = on ? "ON" : "OFF"; }

  /* ---------- input ---------- */
  const keys = { ArrowRight: "gas", KeyD: "gas", ArrowUp: "gas", KeyW: "gas", ArrowLeft: "brake", KeyA: "brake", ArrowDown: "brake", KeyS: "brake" };
  window.addEventListener("keydown", (e) => {
    if (!$("#view-game").classList.contains("active")) return;
    if (keys[e.code]) { state[keys[e.code]] = true; if (keys[e.code] === "brake") setAuto(false); e.preventDefault(); }
    if (e.code === "Space") { e.preventDefault(); if (current) closeStop(); else setAuto(!state.auto); }
    if (e.code === "Enter" && !$("#start").classList.contains("hidden")) $("#btn-play").click();
  });
  window.addEventListener("keyup", (e) => { if (keys[e.code]) state[keys[e.code]] = false; });
  const hold = (el, prop) => {
    const on = (e) => { e.preventDefault(); state[prop] = true; if (prop === "brake") setAuto(false); };
    const off = () => (state[prop] = false);
    el.addEventListener("pointerdown", on); ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => el.addEventListener(ev, off));
  };
  hold($("#t-gas"), "gas"); hold($("#t-brake"), "brake");

  $("#btn-play").onclick = () => { $("#start").classList.add("hidden"); state.paused = false; state.running = true; };
  $("#btn-cont").onclick = closeStop;
  $("#btn-auto").onclick = () => setAuto(!state.auto);
  $("#btn-replay").onclick = reset;
  $("#btn-to-cv").onclick = () => showView("cv");

  function showView(v) {
    document.querySelectorAll(".view").forEach((el) => el.classList.toggle("active", el.id === "view-" + v));
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.view === v));
    if (v === "game") resize();
  }
  document.querySelectorAll(".tab").forEach((b) => (b.onclick = () => showView(b.dataset.view)));
  document.querySelectorAll(".langs button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));

  /* ======================= CV ======================= */
  function renderCV() {
    const U = UI[lang];
    const bar = (n) => `<span class="bar">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
    $("#cv").innerHTML = `
      <header>
        <div>
          <h1>${esc(PROFILE.name)}</h1>
          <div class="sub">${esc(t(PROFILE.role))} · ${esc(t(PROFILE.location))}</div>
        </div>
        ${PROFILE.photo ? `<img class="photo" src="${esc(PROFILE.photo)}" alt="">` : ""}
      </header>
      <div>
        <section><h2>${U.summary}</h2><p>${esc(t(CV.summary))}</p></section>
        <section><h2>${U.experience}</h2>
          ${CV.experience.map((e) => `
            <div class="item">
              <div class="row"><strong>${esc(t(e.title))}</strong><span class="period">${esc(e.period)}</span></div>
              <div class="org">${esc(e.org)}</div>
              <ul>${t(e.points).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            </div>`).join("")}
        </section>
        <section><h2>${U.education}</h2>
          ${CV.education.map((e) => `
            <div class="item">
              <div class="row"><strong>${esc(t(e.title))}</strong><span class="period">${esc(e.period)}</span></div>
              <div class="org">${esc(e.org)}</div>
            </div>`).join("")}
        </section>
      </div>
      <aside>
        <section><h2>${U.skillsT}</h2><div class="chips">${CV.skills.map((s) => `<span>${esc(s)}</span>`).join("")}</div></section>
        <section><h2>${U.languages}</h2>
          ${CV.languages.map((l) => `<div class="lang"><span>${esc(t(l.name))} <small style="color:#5b6478">${esc(t(l.label))}</small></span>${bar(l.level)}</div>`).join("")}
        </section>
        <section class="links"><h2>${U.linksT}</h2>${PROFILE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</section>
      </aside>
      <div class="actions"><button class="btn" onclick="window.print()">${U.print}</button></div>`;
  }

  /* ======================= I18N ======================= */
  function setLang(l) {
    lang = LANGS.includes(l) ? l : "en";
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = UI[lang][el.dataset.i18n] ?? ""));
    document.querySelectorAll(".langs button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    $("#p-name").textContent = PROFILE.name;
    $("#p-role").textContent = t(PROFILE.role);
    $("#start-name").textContent = PROFILE.name;
    $("#start-intro").textContent = UI[lang].intro;
    $("#log-list").innerHTML = stops.map((s) => `<li data-i="${s.i}"><div class="y">${s.icon} ${esc(t(s.year))}</div><div class="t">${esc(t(s.title))}</div></li>`).join("");
    document.querySelectorAll("#log-list li").forEach((li) => (li.onclick = () => jumpTo(+li.dataset.i)));
    if (current) openStop(current);
    renderCV(); updateHud();
  }

  /* ======================= BOOT ======================= */
  $("#hud-stops-total").textContent = stops.length;
  $("#prog-dots").innerHTML = stops.map((s) => `<span style="left:${s.pos * 100}%"></span>`).join("");
  setLang(lang);
  resize();
  requestAnimationFrame(loop);
})();
