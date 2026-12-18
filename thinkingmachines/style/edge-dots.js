/* =========================================================
   Edge Dots – animiertes Punkteraster an den Seitenrändern
   Nutzung: <canvas class="edge-dots" aria-hidden="true"></canvas>
            <script src="/style/edge-dots.js" defer></script>

   Verhalten:
   - 24px-Raster aus Punkten, nur an den Rändern des Fensters.
     Die Breite des Randes "atmet" (organisches Rauschen).
   - Größe und Grauton jedes Punkts folgen einem langsam fließenden Muster.
   - Punkte weichen Inhalten aus (Text, Header, Inhaltsverzeichnis).
   - Um das Cover-Medium (.cover) entsteht ein weicher Punkte-Halo.
   - Maus in der Nähe: Punkte werden größer und dunkler.
   - Klick auf eine freie Fläche: eine Welle läuft durch die Punkte.
   - Beim Runterscrollen verschwinden die Punkte nach und nach.
   - Mobil (< 768px): Punkte nur zwischen Header und Cover.
   - prefers-reduced-motion: ein ruhiges, statisches Bild.
   ========================================================= */
(() => {
  const GRID = 24;
  const TAU = Math.PI * 2;
  const RAMP = ['#dadbdc', '#c2c4c7', '#a3a6aa', '#808388', '#5d6065', '#3c3e42']
    .map(h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; });
  const DARKNESS = 0.5;                       // wie weit die Farbskala ausgenutzt wird
  const LEVEL_RISE = 400, LEVEL_FALL = 1600;  // ms Glättung pro Punkt
  const HOVER = { lift: 0.6, reach: 72, ease: 40, rise: 50, fall: 220 };
  const RIPPLE = { speed: 0.3, band: GRID, glow: 0.6, rise: 80, lasts: 1100 };
  const INTERACTIVE = 'a, button, input, textarea, select, label, summary, video, audio, iframe, [role="button"], [contenteditable]';

  // Elemente, denen die Punkte ausweichen
  const COVER = '.cover';
  const TIGHT = `${COVER}, .post-title, .post-date`;            // enger Abstand
  const AVOID = ['.prose > *', '.site-header', '.toc', '.button-group', '.post-heading', '.site-footer > *'].join(', ');
  const WIDE_GAP = GRID * 2.5;

  // ---------- kleine Mathe-Helfer ----------
  const clamp = v => Math.max(0, Math.min(1, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const hash = (x, y = 0) => { const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return n - Math.floor(n); };
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  // fließendes (verzerrtes) Rauschen
  function flow(x, y, t, pace) {
    const a = t / (7000 * pace) * TAU, b = t / (10000 * pace) * TAU;
    const qx = noise(x + 0.7 * Math.cos(a), y + 0.7 * Math.sin(b));
    const qy = noise(x + 4.1 - 0.6 * Math.sin(b), y + 2.7 + 0.6 * Math.cos(a));
    return noise(x + 1.8 * qx, y + 1.8 * qy);
  }
  function color(v) {
    const p = clamp(v) * (RAMP.length - 1), i = Math.min(RAMP.length - 2, Math.floor(p)), f = p - i;
    const A = RAMP[i], B = RAMP[i + 1], c = k => Math.round(A[k] + (B[k] - A[k]) * f);
    return `rgb(${c(0)} ${c(1)} ${c(2)})`;
  }
  const rectDist = (x, y, r) => Math.hypot(Math.max(r.l - x, 0, x - r.r), Math.max(r.t - y, 0, y - r.b));

  for (const canvas of document.querySelectorAll('canvas.edge-dots')) {
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    const depth = Number(canvas.dataset.depth) || 1;   // Breite des Randes
    const pace = Number(canvas.dataset.pace) || 1.6;   // Tempo (größer = langsamer)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0, H = 0, dots = [], level = new Float32Array(), hoverLift = new Float32Array(), fade = new Float32Array();
    let rects = [], coverRect = null, mobile = false, mobileTop = 0, mobileBottom = 0;
    const pointer = { x: 0, y: 0, inside: false, shown: 0 };
    let ripples = [], lastT = 0, raf = 0, running = false;

    function resize() {
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = innerWidth; H = innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.floor(W / GRID), rows = Math.floor(H / GRID);
      const ox = (W - (cols - 1) * GRID) / 2, oy = (H - (rows - 1) * GRID) / 2;
      dots = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) dots.push({ x: ox + i * GRID, y: oy + j * GRID, i, j });
      level = new Float32Array(dots.length); hoverLift = new Float32Array(dots.length); fade = new Float32Array(dots.length);
    }

    function measure() {
      rects = [];
      mobile = W < 768;
      const box = el => el?.getBoundingClientRect();
      if (mobile) {
        const header = box(document.querySelector('.site-header'));
        const cover = box(document.querySelector(COVER));
        mobileTop = header ? header.bottom : 0;
        mobileBottom = cover ? cover.top - GRID * 0.6 : H * 0.4;
        for (const r of [header, cover, ...[...document.querySelectorAll('.post-title, .post-date')].map(box)])
          if (r && r.width > 0) rects.push({ l: r.left - 4, t: r.top, r: r.right + 4, b: r.bottom, gap: GRID });
        coverRect = null;
        return;
      }
      const tight = new Set(document.querySelectorAll(TIGHT));
      for (const el of [...document.querySelectorAll(AVOID), ...tight]) {
        if (el === canvas) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || r.bottom < -60 || r.top > H + WIDE_GAP) continue;
        rects.push({ l: r.left, t: r.top, r: r.right, b: r.bottom, gap: tight.has(el) ? GRID : WIDE_GAP });
      }
      const c = box(document.querySelector(COVER));
      coverRect = c && c.width > 0 ? { l: c.left, t: c.top, r: c.right, b: c.bottom } : null;
    }

    // 0 = Punkt liegt auf Inhalt, 1 = frei
    function clearance(x, y) {
      let v = 1;
      for (const r of rects) {
        const d = rectDist(x, y, r);
        if (d === 0) return 0;
        v = Math.min(v, r.gap === GRID ? smooth(GRID * 0.95, GRID * 1.6, d) : smooth(GRID * 0.4, r.gap, d));
      }
      return v;
    }

    function coverHalo(x, y, t) {
      if (!coverRect) return 0;
      const d = rectDist(x, y, coverRect);
      if (d === 0 || d > 168) return 0;
      const s = t / (50000 * pace);
      const reach = GRID * (1.6 + 2.6 * noise(x / 200 + 7.3 - s, y / 200 + 1.9 + s * 0.6));
      return 0.75 * smooth(reach, reach * 0.6, d) * smooth(0.45, 0.75, noise(x / 150 + 2.2 + s, y / 150 + 6.1));
    }

    // Wie stark ein Punkt an dieser Stelle vorhanden ist (0..1)
    function presence(x, y, t) {
      if (mobile) {
        if (y < mobileTop || y > mobileBottom) return 0;
        const edge = smooth(mobileTop, mobileTop + GRID, y) * smooth(mobileBottom, mobileBottom - GRID, y);
        return edge * (0.25 + 0.75 * smooth(0.3, 0.65, noise(x / 140 + 2.1 + t / (40000 * pace), y / 140 + 5.4)));
      }
      const edgeDist = Math.min(x, y, W - x, H - y);
      const s = t / (60000 * pace);
      const band = GRID * depth * (1.125 + 5.7 * noise(x / 380 + 3.3 + s, y / 380 + 9.1 - s * 0.7));
      return Math.max(smooth(band, band * 0.55, edgeDist), coverHalo(x, y, t));
    }

    const scrollProgress = () => scrollY / (H * (W < 768 ? 0.45 : 0.7));

    // Ist an dieser Stelle ein Punktfeld (für Hover/Klick)?
    function overDots(x, y, t) {
      if (scrollProgress() >= 1 || clearance(x, y) === 0) return false;
      for (const [dx, dy] of [[0, 0], [-36, 0], [36, 0], [0, -36], [0, 36]])
        if (presence(x + dx, y + dy, t) * clearance(x + dx, y + dy) > 0.15) return true;
      return false;
    }

    function frame(t) {
      const dt = lastT ? Math.min(100, t - lastT) : 1e6;
      lastT = t;
      const prog = scrollProgress();
      let busy = false;

      const hovering = pointer.inside && overDots(pointer.x, pointer.y, t);
      pointer.shown += ((hovering ? 1 : 0) - pointer.shown) * (1 - Math.exp(-dt / HOVER.ease));
      const lift = pointer.shown > 0.01 ? HOVER.lift * pointer.shown : 0;
      ripples = ripples.filter(r => t - r.at < RIPPLE.lasts);

      ctx.clearRect(0, 0, W, H);
      for (let k = 0; k < dots.length; k++) {
        const d = dots[k];
        const p = presence(d.x, d.y, t) * clearance(d.x, d.y);

        // Ziel-Helligkeit aus fließendem Muster
        let target = 0;
        if (p > 0) {
          const n = 0.8 * flow(d.i / 7, d.j / 7, t, pace) + 0.2 * noise(d.i / 2.3, d.j / 2.3);
          target = smooth(0.43, 0.85, n) * (0.85 + 0.15 * Math.sin(t / (3600 * pace) * TAU));
        }
        const prev = level[k];
        let v = level[k] = prev + (target - prev) * (1 - Math.exp(-dt / (target > prev ? LEVEL_RISE : LEVEL_FALL)));

        if (!reduced) {
          // Hover
          const dist = lift ? Math.hypot(d.x - pointer.x, d.y - pointer.y) : Infinity;
          const want = dist < HOVER.reach ? lift * smooth(HOVER.reach, 0, dist) : 0;
          const had = hoverLift[k];
          if (want > 0 || had > 0.002) {
            const tau = want > had ? HOVER.rise : HOVER.fall;
            v = Math.max(v, hoverLift[k] = had + (want - had) * (1 - Math.exp(-dt / tau)));
          } else hoverLift[k] = 0;
          // Klick-Welle
          for (const r of ripples) {
            const age = t - r.at;
            const off = Math.hypot(d.x - r.x, d.y - r.y) - RIPPLE.speed * age;
            if (Math.abs(off) > 3 * RIPPLE.band) continue;
            const g = RIPPLE.glow * (1 - age / RIPPLE.lasts) ** 1.3 * Math.min(1, age / RIPPLE.rise);
            v = Math.max(v, g * Math.exp(-((off / RIPPLE.band) ** 2)));
          }
        }

        // Ausblenden beim Scrollen – jeder Punkt hat seinen eigenen Zeitpunkt
        const start = 0.04 + 0.78 * (0.6 * hash(k, 71) + 0.4 * p);
        const fTarget = smooth(start, start + 0.16, prog);
        const f = fade[k] = reduced ? fTarget : fade[k] + (fTarget - fade[k]) * (1 - Math.exp(-Math.min(dt, 50) / 160));
        if (f < 0.999 || fTarget < 1) busy = true;
        if (p <= 0.02 || f >= 0.999) continue;

        const keep = 1 - f * f * (3 - 2 * f);
        const lvl = clamp(v + (reduced ? 0 : 0.03 * Math.sin((t / (3600 * pace) + hash(k, 41)) * TAU)));
        const radius = (1 + 6 * (lvl * DARKNESS) ** 0.9) * (0.45 + 0.55 * p) * keep;
        if (radius < 0.15) continue;
        ctx.globalAlpha = p * (1 - 0.25 * smooth(0, 0.6, lvl)) * Math.sqrt(keep);
        ctx.fillStyle = color(lvl ** 0.75 * DARKNESS);
        ctx.beginPath(); ctx.arc(d.x, d.y, radius, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
      return busy;
    }

    function loop(t) {
      measure();
      if (!frame(t)) { running = false; return; }
      raf = requestAnimationFrame(loop);
    }
    function start() {
      cancelAnimationFrame(raf);
      running = false;
      if (reduced) { measure(); frame(20000); return; }
      lastT = 0; running = true; raf = requestAnimationFrame(loop);
    }

    resize(); start();
    addEventListener('resize', () => { resize(); start(); });
    addEventListener('scroll', () => { if (reduced || (!running && !document.hidden && scrollProgress() < 1)) start(); }, { passive: true });
    document.addEventListener('visibilitychange', () => document.hidden ? cancelAnimationFrame(raf) : start());

    if (!reduced) {
      const leave = () => { pointer.inside = false; };
      addEventListener('pointermove', e => {
        if (e.pointerType === 'touch') return leave();
        pointer.x = e.clientX; pointer.y = e.clientY; pointer.inside = true;
      }, { passive: true });
      document.documentElement.addEventListener('pointerleave', leave, { passive: true });
      addEventListener('blur', leave);
      const ripple = e => {
        if (!running || document.hidden || (e.target instanceof Element && e.target.closest(INTERACTIVE))) return;
        const t = performance.now();
        if (overDots(e.clientX, e.clientY, t)) ripples = [...ripples.slice(-2), { x: e.clientX, y: e.clientY, at: t }];
      };
      addEventListener('pointerdown', e => { if (e.pointerType !== 'touch' && e.button === 0) ripple(e); }, { passive: true });
      addEventListener('click', e => { if (e.pointerType === 'touch') ripple(e); }, { passive: true });
    }
  }
})();
