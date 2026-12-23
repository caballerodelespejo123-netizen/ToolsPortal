// POCRO LABS — Original Classic Crisp Canvas 2D Particle Engine (Switchable Style 2)
// Copyright (c) 2026 caballerodelespejo123-netizen. All Rights Reserved.

window.initClassicParticles = function initClassicParticles() {
  const FP_PHASE_BIAS = (0.2708865 + 0.2940353) * 1e-8;
  const canvas = document.getElementById("classic-canvas");
  const morphBtn = document.getElementById("morph-btn");
  const morphStatus = document.getElementById("morph-status");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isCoarseMobile =
    !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    Math.min(window.innerWidth, window.innerHeight) < 768;
  const cpuCores = navigator.hardwareConcurrency || 8;
  const devMem = navigator.deviceMemory || 8;
  const isLowPower = reducedMotion || cpuCores <= 4 || devMem <= 4;
  const COUNT = (isCoarseMobile && isLowPower) || reducedMotion ? 480 : (isCoarseMobile || isLowPower) ? 700 : 1050;
  const dprCap = (isCoarseMobile && isLowPower) || reducedMotion ? 1 : (isCoarseMobile || isLowPower) ? 1.5 : 2;
  const FORMS = [
    { id: "ASTROLABE", label: "ASTROLABE · 天体浑天仪" },
    { id: "HOPF", label: "HOPF · 四维霍普夫纤维丛" },
    { id: "LOTUS", label: "LOTUS · 量子星莲" },
    { id: "JELLYFISH", label: "JELLYFISH · 发光水母" },
    { id: "MORPHO", label: "MORPHO · 蓝闪蝶群" },
    { id: "HYPERKNOT", label: "HYPERKNOT · 量子超结" },
    { id: "FRACTAL", label: "FRACTAL · 谢尔宾斯基分形" },
    { id: "LORENZ", label: "LORENZ · 洛伦兹混沌" },
    { id: "SOLAR", label: "SOLAR · 太阳系" },
    { id: "WHALE", label: "WHALE · 座头鲸" },
    { id: "DNA", label: "DNA · DNA双螺旋" },
    { id: "FOREST", label: "FOREST · 森林" },
    { id: "OCEAN", label: "OCEAN · 海洋" },
    { id: "MOUNTAIN", label: "MOUNTAIN · 山地" },
    { id: "AURORA", label: "AURORA · 极光" },
    { id: "WATERFALL", label: "WATERFALL · 瀑布" },
    { id: "SAKURA", label: "SAKURA · 樱林" },
    { id: "GALAXY", label: "MILKY WAY · 银河系" },
    { id: "PILLARS", label: "PILLARS · 创生之柱" },
    { id: "CRAB", label: "NEBULA · 星云" },
    { id: "SPHERE", label: "SPHERE · 星球" },
    { id: "TORUS", label: "TORUS · 星环" },
  ];

  // Optional per-page form pool (sub-pages set window.POCRO_CLASSIC_POOL = ["OCEAN", ...]); homepage keeps all forms
  const poolIds = Array.isArray(window.POCRO_CLASSIC_POOL) ? window.POCRO_CLASSIC_POOL.map((id) => String(id).toUpperCase()) : null;
  const pooled = poolIds ? FORMS.filter((f) => poolIds.includes(f.id)) : [];
  const ACTIVE_FORMS = pooled.length >= 2 ? pooled : FORMS;

  const urlFormParam = new URLSearchParams(window.location.search).get("form");
  const requestedClassic = urlFormParam ? FORMS.find((f) => f.id.toUpperCase() === urlFormParam.toUpperCase()) : null;
  const landscapeStarts = ACTIVE_FORMS === FORMS
    ? ["ASTROLABE", "HOPF", "LOTUS", "JELLYFISH", "MORPHO", "HYPERKNOT"]
    : ACTIVE_FORMS.map((f) => f.id);
  const startId = landscapeStarts[Math.floor(Math.random() * landscapeStarts.length)];
  let currentForm = requestedClassic || FORMS.find((f) => f.id === startId) || FORMS[0];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function mixColor(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    return [lerp(c1[0], c2[0], k), lerp(c1[1], c2[1], k), lerp(c1[2], c2[2], k)];
  }

  function hslToRgb(h, s, l) {
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const hp = (((h % 360) + 360) % 360) / 60;
    const x = c * (1 - Math.abs((hp % 2) - 1));
    let r1 = 0, g1 = 0, b1 = 0;
    if (hp < 1) [r1, g1, b1] = [c, x, 0];
    else if (hp < 2) [r1, g1, b1] = [x, c, 0];
    else if (hp < 3) [r1, g1, b1] = [0, c, x];
    else if (hp < 4) [r1, g1, b1] = [0, x, c];
    else if (hp < 5) [r1, g1, b1] = [x, 0, c];
    else [r1, g1, b1] = [c, 0, x];
    const m = l - c / 2;
    return [(r1 + m) * 255, (g1 + m) * 255, (b1 + m) * 255];
  }

  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  function buildFormPoints(kind) {
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    const scaleBase = Math.max(window.innerWidth, window.innerHeight) * 0.44;
    const R0 = Math.max(380, Math.min(660, scaleBase));

    if (kind === "ASTROLABE") {
      // CELESTIAL ASTROLABE (天体浑天仪): Geodesic core + 4 precessing engraved gimbal rings
      const phi = (1 + Math.sqrt(5)) * 0.5;
      const coreR = R0 * 0.28;
      const rawV = [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
      ].map(([vx, vy, vz]) => {
        const l = Math.hypot(vx, vy, vz);
        return [(vx / l) * coreR, (vy / l) * coreR, (vz / l) * coreR];
      });
      const edges = [];
      for (let a = 0; a < rawV.length; a++) {
        for (let b = a + 1; b < rawV.length; b++) {
          if (Math.hypot(rawV[a][0] - rawV[b][0], rawV[a][1] - rawV[b][1], rawV[a][2] - rawV[b][2]) < coreR * 1.15) {
            edges.push([rawV[a], rawV[b]]);
          }
        }
      }
      const ca2 = Math.cos(0.41), sa2 = Math.sin(0.41);
      const cb3 = Math.cos(0.55), sb3 = Math.sin(0.55);
      for (let i = 0; i < COUNT; i++) {
        const h1 = hash(i * 1.31 + 5), h2 = hash(i * 2.93 + 19), h3 = hash(i * 4.71 + 43);
        if (i < COUNT * 0.16) {
          const e = edges[i % edges.length];
          const t = h1;
          const col = mixColor([96, 236, 255], [186, 152, 255], Math.abs(t - 0.5) * 2);
          pts.push({
            x: e[0][0] + (e[1][0] - e[0][0]) * t,
            y: e[0][1] + (e[1][1] - e[0][1]) * t,
            z: e[0][2] + (e[1][2] - e[0][2]) * t,
            r: col[0], g: col[1], b: col[2], astroRing: 0, astroTh: t * Math.PI * 2,
          });
        } else if (i < COUNT * 0.36) {
          const th = h1 * Math.PI * 2;
          const isTick = h2 > 0.72;
          const rad = R0 * (isTick ? 0.44 + h3 * 0.10 : (i % 2 === 0 ? 0.46 : 0.51));
          const col = isTick ? [232, 248, 255] : mixColor([88, 232, 255], [132, 168, 255], Math.sin(th * 2) * 0.5 + 0.5);
          pts.push({ x: Math.cos(th) * rad, y: Math.sin(th) * rad, z: (h3 - 0.5) * 14, r: col[0], g: col[1], b: col[2], astroRing: 1, astroTh: th });
        } else if (i < COUNT * 0.62) {
          const th = h1 * Math.PI * 2;
          const isMed = h2 > 0.68;
          const rad = R0 * 0.72;
          const ly = (isMed ? Math.sin(h3 * Math.PI * 2) * 0.05 : (h3 - 0.5) * 0.14) * R0;
          const lx = Math.cos(th) * rad, lz = Math.sin(th) * rad;
          const col = isMed ? [242, 248, 255] : mixColor([76, 158, 255], [188, 134, 255], Math.sin(th * 3) * 0.5 + 0.5);
          pts.push({ x: lx, y: ly * ca2 - lz * sa2, z: ly * sa2 + lz * ca2, r: col[0], g: col[1], b: col[2], astroRing: 2, astroTh: th });
        } else if (i < COUNT * 0.82) {
          const th = h1 * Math.PI * 2;
          const rad = R0 * (i % 2 === 0 ? 0.89 : 0.94);
          const lx = (h2 - 0.5) * 14, ly = Math.cos(th) * rad, lz = Math.sin(th) * rad;
          const col = mixColor([140, 118, 252], [218, 146, 252], Math.sin(th * 3) * 0.5 + 0.5);
          pts.push({ x: lx * cb3 - ly * sb3, y: lx * sb3 + ly * cb3, z: lz, r: col[0], g: col[1], b: col[2], astroRing: 3, astroTh: th });
        } else {
          const th = h1 * Math.PI * 2;
          const isBeacon = h2 > 0.78;
          const bTh = isBeacon ? (Math.floor(h1 * 8) / 8) * Math.PI * 2 : th;
          const rad = R0 * (isBeacon ? 1.08 + h3 * 0.16 : 1.12);
          const col = isBeacon ? [232, 248, 255] : mixColor([78, 144, 252], [148, 128, 252], Math.sin(th * 4) * 0.5 + 0.5);
          pts.push({ x: Math.cos(bTh) * rad, y: (h3 - 0.5) * 12, z: Math.sin(bTh) * rad, r: col[0], g: col[1], b: col[2], astroRing: 4, astroTh: bTh });
        }
      }
      return pts;
    }

    if (kind === "HOPF") {
      // 4D HOPF FIBRATION (四维霍普夫纤维丛): Nested linked Villarceau circles with live 4D Clifford flow!
      const shells = [
        { eta: 0.42, fibers: 10, cA: [144, 246, 255], cB: [62, 218, 250] },
        { eta: 0.78, fibers: 16, cA: [66, 178, 255],  cB: [122, 118, 255] },
        { eta: 1.12, fibers: 20, cA: [138, 108, 255], cB: [212, 124, 252] },
        { eta: 1.38, fibers: 16, cA: [184, 112, 252], cB: [236, 134, 224] },
      ];
      const K = R0 * 0.46;
      for (let i = 0; i < COUNT; i++) {
        const h1 = hash(i * 1.37 + 7), h2 = hash(i * 3.11 + 29);
        const sIdx = i < COUNT * 0.18 ? 0 : i < COUNT * 0.48 ? 1 : i < COUNT * 0.80 ? 2 : 3;
        const sh = shells[sIdx];
        const fIdx = i % sh.fibers;
        const phi = (fIdx / sh.fibers) * Math.PI * 2 + sIdx * 0.5;
        const xi = h1 * Math.PI * 2;
        const aC = Math.cos(sh.eta * 0.5), bC = Math.sin(sh.eta * 0.5);
        const x1 = aC * Math.cos(xi), y1 = aC * Math.sin(xi);
        const x2 = bC * Math.cos(xi + phi), y2 = bC * Math.sin(xi + phi);
        const d = Math.max(0.32, 1 - y2);
        const col = mixColor(sh.cA, sh.cB, Math.sin(phi * 2 + xi) * 0.5 + 0.5);
        pts.push({
          x: (x1 / d) * K, y: (y1 / d) * K, z: (x2 / d) * K,
          r: col[0], g: col[1], b: col[2],
          hopfK: K, hopfPh: xi + phi * 0.5, hopfShell: sIdx / 3,
        });
      }
      return pts;
    }

    if (kind === "LOTUS") {
      // SACRED CRYSTAL LOTUS (量子星莲) — Canvas 2D Y+ is DOWN!
      const S = R0 * 0.86;
      const baseY = 0.16 * S;
      const tiers = [
        { count:  6, len: 0.44, w: 0.20, br: 0.08, tilt: 0.25, off: 0.00, c1: [148, 102, 252], c2: [238, 248, 255] },
        { count:  8, len: 0.62, w: 0.25, br: 0.13, tilt: 0.56, off: 0.39, c1: [112, 118, 252], c2: [228, 158, 248] },
        { count: 12, len: 0.82, w: 0.30, br: 0.18, tilt: 0.90, off: 0.18, c1: [76, 146, 252],  c2: [128, 238, 255] },
        { count: 16, len: 1.02, w: 0.34, br: 0.23, tilt: 1.24, off: 0.48, c1: [58, 110, 236],  c2: [176, 140, 255] },
      ];
      for (let i = 0; i < COUNT; i++) {
        const h1 = hash(i * 1.27 + 11), h2 = hash(i * 2.77 + 31), h3 = hash(i * 4.53 + 67);
        if (i < COUNT * 0.68) {
          const tIdx = i < COUNT * 0.12 ? 0 : i < COUNT * 0.28 ? 1 : i < COUNT * 0.48 ? 2 : 3;
          const tr = tiers[tIdx];
          const th = ((i % tr.count) / tr.count) * Math.PI * 2 + tr.off;
          const u = Math.pow(h1, 0.78);
          const v = h3 < 0.32 ? (h2 > 0.5 ? 0.95 : -0.95) : (h2 * 2 - 1);
          const wProf = Math.sin(Math.pow(u, 0.72) * Math.PI);
          const lTan = v * wProf * tr.w * 0.5 * S;
          const lUp = u * tr.len * S;
          const lOut = (Math.sin(u * Math.PI * 0.85) * 0.11 + (1 - v * v) * 0.08 * Math.sin(u * Math.PI)) * S;
          const cT = Math.cos(tr.tilt), sT = Math.sin(tr.tilt);
          const dr = lUp * sT + lOut * cT;
          const dy = -(lUp * cT - lOut * sT); // Up is -Y in Canvas 2D!
          const rad = tr.br * S + dr;
          const col = mixColor(tr.c1, tr.c2, u);
          pts.push({
            x: rad * Math.cos(th) - lTan * Math.sin(th),
            y: baseY + dy,
            z: rad * Math.sin(th) + lTan * Math.cos(th),
            r: col[0], g: col[1], b: col[2],
            lotusRole: "petal", lotusTier: tIdx, lotusTh: th, lotusBaseR: tr.br * S, lotusBaseY: baseY,
          });
        } else if (i < COUNT * 0.80) {
          const th = i * golden, t = h1;
          const rad = (0.04 + Math.sin(t * Math.PI * 0.65) * 0.22) * S;
          const col = t > 0.82 ? [242, 250, 255] : mixColor([136, 128, 255], [104, 238, 255], t);
          pts.push({ x: Math.cos(th) * rad, y: baseY - t * 0.34 * S, z: Math.sin(th) * rad, r: col[0], g: col[1], b: col[2], lotusRole: "stamen", lotusTh: th });
        } else {
          // 12-Fold Cymatic Mandala Base
          const ringChoice = i % 4;
          const th = h1 * Math.PI * 2;
          const rr = ([0.62, 0.96, 1.24 + 0.18 * Math.cos(12 * th), 1.56][ringChoice]) * S;
          const col = mixColor([98, 224, 255], [178, 128, 255], ringChoice / 3);
          pts.push({ x: Math.cos(th) * rr, y: baseY + 0.16 * S, z: Math.sin(th) * rr, r: col[0], g: col[1], b: col[2], lotusRole: "mandala", lotusR: rr / S });
        }
      }
      return pts;
    }

    if (kind === "FRACTAL") {
      const s = R0 * 0.88;
      const verts = [
        { x: 0, y: -s * 1.15, z: 0, c: [56, 232, 198] },
        { x: s * 1.05, y: s * 0.65, z: s * 0.65, c: [96, 165, 250] },
        { x: -s * 1.05, y: s * 0.65, z: s * 0.65, c: [192, 132, 252] },
        { x: 0, y: s * 0.65, z: -s * 1.12, c: [124, 108, 252] },
      ];
      let px = 0, py = 0, pz = 0, cr = 140, cg = 200, cb = 240;
      for (let k = 0; k < 20; k++) {
        const v = verts[Math.floor(hash(k * 7.31 + 3) * 4) % 4];
        px = (px + v.x) * 0.5; py = (py + v.y) * 0.5; pz = (pz + v.z) * 0.5;
      }
      for (let i = 0; i < COUNT; i++) {
        const v = verts[Math.floor(hash(i * 11.17 + 91) * 4) % 4];
        px = (px + v.x) * 0.5; py = (py + v.y) * 0.5; pz = (pz + v.z) * 0.5;
        cr = cr * 0.45 + v.c[0] * 0.55; cg = cg * 0.45 + v.c[1] * 0.55; cb = cb * 0.45 + v.c[2] * 0.55;
        pts.push({ x: px, y: py, z: pz, r: cr, g: cg, b: cb });
      }
      return pts;
    }

    if (kind === "LORENZ") {
      const sigma = 10, rho = 28, beta = 8 / 3, dt = 0.0085;
      let lx = 0.1, ly = 0, lz = 0;
      for (let k = 0; k < 200; k++) {
        const dx = sigma * (ly - lx), dy = lx * (rho - lz) - ly, dz = lx * ly - beta * lz;
        lx += dx * dt; ly += dy * dt; lz += dz * dt;
      }
      const scale = R0 / 23.5;
      for (let i = 0; i < COUNT; i++) {
        for (let step = 0; step < 2; step++) {
          const dx = sigma * (ly - lx), dy = lx * (rho - lz) - ly, dz = lx * ly - beta * lz;
          lx += dx * dt; ly += dy * dt; lz += dz * dt;
        }
        const wingNorm = Math.max(0, Math.min(1, (lx + 22) / 44));
        const heightNorm = Math.max(0, Math.min(1, (lz - 4) / 42));
        const cWing = mixColor([56, 232, 198], [168, 128, 255], wingNorm);
        const col = mixColor(cWing, [112, 168, 255], heightNorm * 0.55);
        pts.push({ x: lx * scale, y: (26 - lz) * scale, z: ly * scale, r: col[0], g: col[1], b: col[2] });
      }
      return pts;
    }

    for (let i = 0; i < COUNT; i++) {
      const u = i / COUNT;
      const h1 = hash(i * 1.13);
      const h2 = hash(i * 2.71 + 17);
      const h3 = hash(i * 4.37 + 53);

      if (kind === "SOLAR") {
        const planets = [
          { orbit: 0.27, size: 10, speed: 2.10, phase: 0.4, c1: [148, 164, 214], c2: [204, 216, 248] },
          { orbit: 0.38, size: 15, speed: 1.55, phase: 2.1, c1: [146, 128, 248], c2: [206, 192, 255] },
          { orbit: 0.50, size: 17, speed: 1.18, phase: 3.9, c1: [38, 152, 242],  c2: [104, 212, 255] },
          { orbit: 0.62, size: 13, speed: 0.92, phase: 5.2, c1: [128, 92, 236],  c2: [188, 146, 252] },
          { orbit: 0.86, size: 34, speed: 0.56, phase: 1.2, c1: [96, 122, 242],  c2: [178, 192, 255] },
          { orbit: 1.08, size: 28, speed: 0.42, phase: 4.5, c1: [142, 134, 246], c2: [204, 200, 255], rings: true },
          { orbit: 1.26, size: 20, speed: 0.30, phase: 2.8, c1: [103, 232, 249], c2: [186, 246, 255] },
          { orbit: 1.40, size: 19, speed: 0.22, phase: 0.9, c1: [56, 114, 244],  c2: [116, 178, 255] },
        ];
        if (i < 160) {
          const y = 1 - (i / 160) * 2;
          const rUnit = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = golden * i;
          const rad = R0 * 0.165 * (0.72 + 0.28 * h1);
          const col = mixColor([232, 246, 255], [108, 136, 255], h2);
          pts.push({ x: Math.cos(theta) * rUnit * rad, y: y * rad, z: Math.sin(theta) * rUnit * rad, r: col[0], g: col[1], b: col[2], solarKind: "sun" });
        } else if (i < 540) {
          const localIdx = i - 160;
          const weights = [16, 24, 30, 22, 86, 126, 38, 38];
          let acc = 0, pIdx = 0;
          for (let k = 0; k < weights.length; k++) {
            acc += weights[k];
            if (localIdx < acc) { pIdx = k; break; }
          }
          const pl = planets[pIdx];
          const orbitR = pl.orbit * R0;
          const subIdx = localIdx - (acc - weights[pIdx]);
          let ox = 0, oy = 0, oz = 0, col;
          if (pl.rings && subIdx >= 58) {
            const ringFrac = (subIdx - 58) / (weights[pIdx] - 58);
            const rAng = ringFrac * Math.PI * 2 * 3 + h1;
            const rRad = pl.size * (1.45 + h2 * 0.95);
            const tilt = 0.42;
            ox = Math.cos(rAng) * rRad;
            oy = Math.sin(rAng) * rRad * Math.sin(tilt);
            oz = Math.sin(rAng) * rRad * Math.cos(tilt);
            col = mixColor([184, 206, 255], [148, 144, 236], h2);
          } else {
            const py = 1 - h1 * 2, pr = Math.sqrt(Math.max(0, 1 - py * py)), pa = h2 * Math.PI * 2;
            ox = Math.cos(pa) * pr * pl.size; oy = py * pl.size; oz = Math.sin(pa) * pr * pl.size;
            col = mixColor(pl.c1, pl.c2, h3);
          }
          pts.push({ x: Math.cos(pl.phase) * orbitR + ox, y: oy, z: Math.sin(pl.phase) * orbitR + oz, r: col[0], g: col[1], b: col[2], solarKind: "planet", orbitR, orbitSpeed: pl.speed, orbitPhase: pl.phase, ox, oy, oz });
        } else if (i < 690) {
          const beltR = R0 * (0.71 + h1 * 0.08), ang = h2 * Math.PI * 2, by = (h3 - 0.5) * 18;
          pts.push({ x: Math.cos(ang) * beltR, y: by, z: Math.sin(ang) * beltR, r: 158, g: 168, b: 184, solarKind: "belt", orbitR: beltR, orbitSpeed: 0.68, orbitPhase: ang, ox: 0, oy: by, oz: 0 });
        } else {
          const pl = planets[i % planets.length], orbitR = pl.orbit * R0, ang = h1 * Math.PI * 2;
          pts.push({ x: Math.cos(ang) * orbitR, y: 0, z: Math.sin(ang) * orbitR, r: 120, g: 146, b: 172, solarKind: "orbit" });
        }
      } else if (kind === "WHALE") {
        const W = R0 * 1.42;
        let lx = 0, ly = 0, lz = 0, col = [70, 140, 210], whaleT = 0, whaleRole = "body", flipperSide = 0, flipperSpan = 0;
        if (i < COUNT * 0.56) {
          const t = h1;
          whaleT = t;
          const rx = t < 0.28 ? Math.pow(t / 0.28, 0.55) * 0.26 : t < 0.62 ? 0.26 * (1 - ((t - 0.28) / 0.34) * 0.30) : 0.18 * Math.pow(1 - (t - 0.62) / 0.38, 0.85) + 0.026;
          const ang = h2 * Math.PI * 2, shell = 0.82 + 0.18 * h3;
          lx = (0.48 - t) * W * 1.95;
          ly = Math.sin(ang) * rx * W * 0.94 * shell + Math.sin(t * Math.PI) * W * 0.06;
          lz = Math.cos(ang) * rx * W * 0.80 * shell;
          if (t > 0.56 && t < 0.68 && Math.sin(ang) > 0.65) ly += (1 - Math.abs(t - 0.62) / 0.06) * W * 0.075;
          const bellyFactor = Math.max(0, Math.min(1, (-Math.sin(ang) + 0.35) / 1.1));
          col = bellyFactor < 0.45 ? mixColor([22, 60, 118], [58, 132, 204], bellyFactor / 0.45) : mixColor([58, 132, 204], [234, 248, 255], (bellyFactor - 0.45) / 0.55);
        } else if (i < COUNT * 0.75) {
          whaleRole = "flipper";
          const side = i % 2 === 0 ? 1 : -1;
          const span = h1;
          const chord = h2 * 2 - 1;
          const finWidth = (1 - span * 0.56) * W * 0.115 * (0.85 + 0.15 * Math.sin(span * Math.PI * 5));
          const airfoilThick = Math.sqrt(Math.max(0, 1 - chord * chord)) * (1 - span * 0.62) * W * 0.048;
          const surfSign = h3 > 0.5 ? 1 : -1;
          const surfDepth = 0.55 + 0.45 * Math.abs(h3 * 2 - 1);
          flipperSide = side; flipperSpan = span; whaleT = 0.34 + span * 0.12;
          lx = W * (0.30 - span * 0.44) + chord * finWidth;
          lz = side * (W * 0.15 + span * W * 0.72);
          ly = -W * 0.07 - span * W * 0.08 + Math.sin(span * Math.PI) * W * 0.04 + surfSign * airfoilThick * surfDepth;
          const topLight = surfSign > 0 ? 0.35 : 0.85;
          col = mixColor([42, 118, 198], [236, 250, 255], Math.min(1, span * 0.55 + topLight * 0.45));
        } else if (i < COUNT * 0.90) {
          const side = i % 2 === 0 ? 1 : -1, span = 0.08 + h1 * 0.92;
          whaleT = 0.94 + span * 0.06;
          lx = -W * 0.96 - span * span * W * 0.22 + (h2 - 0.5) * (Math.sin(span * Math.PI * 0.85) * W * 0.24 + W * 0.04);
          lz = side * span * W * 0.56;
          ly = (h3 - 0.5) * W * 0.028;
          col = mixColor([36, 102, 172], [186, 236, 255], span * 0.8);
        } else {
          whaleRole = "bubble"; whaleT = 1.0;
          lx = -W * (0.62 + h1 * 1.1); ly = (h2 - 0.45) * W * 0.50; lz = (h3 - 0.5) * W * 0.60;
          col = mixColor([96, 228, 250], [238, 252, 255], h2);
        }
        pts.push({ x: lx, y: ly, z: lz, r: col[0], g: col[1], b: col[2], whaleT, whaleRole, flipperSide, flipperSpan });
      } else if (kind === "DNA") {
        const turns = 3.2, height = R0 * 2.05, radius = R0 * 0.42;
        let dx = 0, dy = 0, dz = 0, col = [56, 232, 198];
        if (i < COUNT * 0.62) {
          const strand = i % 2 === 0 ? 0 : 1, frac = i / (COUNT * 0.62);
          const angle = frac * Math.PI * 2 * turns + strand * Math.PI, jitter = (h3 - 0.5) * 14;
          dx = Math.cos(angle) * (radius + jitter); dy = (frac - 0.5) * height; dz = Math.sin(angle) * (radius + jitter);
          col = strand === 0 ? mixColor([46, 218, 240], [96, 165, 250], frac) : mixColor([188, 114, 252], [116, 148, 255], frac);
        } else {
          const rungs = 24, rungIdx = i % rungs, frac = (rungIdx + 0.5) / rungs;
          const angle = frac * Math.PI * 2 * turns, along = h1 * 2 - 1;
          dx = Math.cos(angle) * radius * along; dy = (frac - 0.5) * height; dz = Math.sin(angle) * radius * along;
          col = rungIdx % 2 === 0 ? (along >= 0 ? [156, 132, 252] : [56, 214, 228]) : (along >= 0 ? [96, 165, 250] : [192, 132, 252]);
        }
        const ct = Math.cos(0.38), st = Math.sin(0.38);
        pts.push({ x: dx * ct - dy * st, y: dx * st + dy * ct, z: dz, r: col[0], g: col[1], b: col[2] });
      } else if (kind === "FOREST") {
        if (i < COUNT * 0.24) {
          const gx = (h1 - 0.5) * R0 * 2.2, gz = (h2 - 0.5) * R0 * 1.8;
          const gy = R0 * 0.44 + Math.sin(gx * 0.008) * 18 + Math.cos(gz * 0.008) * 14;
          const col = mixColor([48, 102, 66], [108, 168, 92], h3);
          pts.push({ x: gx, y: gy, z: gz, r: col[0], g: col[1], b: col[2] });
        } else {
          const trees = [
            { x: 0, z: 0, h: 1.15, r: 0.30 }, { x: -0.62, z: -0.25, h: 0.95, r: 0.25 },
            { x: 0.58, z: -0.20, h: 1.02, r: 0.27 }, { x: -0.32, z: 0.48, h: 0.85, r: 0.23 },
            { x: 0.34, z: 0.44, h: 0.88, r: 0.24 }, { x: -0.92, z: 0.24, h: 0.78, r: 0.22 },
            { x: 0.90, z: 0.22, h: 0.80, r: 0.22 }, { x: -0.18, z: -0.68, h: 0.92, r: 0.24 },
            { x: 0.30, z: -0.64, h: 0.86, r: 0.23 },
          ];
          const tObj = trees[i % trees.length], tx = tObj.x * R0, tz = tObj.z * R0, th = tObj.h * R0 * 0.92, baseY = R0 * 0.44;
          if (h3 < 0.14) {
            const ang = h1 * Math.PI * 2, tr = R0 * 0.032 * Math.sqrt(h2);
            pts.push({ x: tx + Math.cos(ang) * tr, y: baseY - h2 * th * 0.32, z: tz + Math.sin(ang) * tr, r: 146, g: 102, b: 68 });
          } else {
            const lv = h1, tier = Math.sin(lv * Math.PI * 4) * 0.12;
            const rad = Math.max(4, (1 - lv * 0.92 + tier) * tObj.r * R0 * (0.45 + 0.55 * Math.sqrt(h2)));
            const ang = golden * i * 3, py = baseY - th * 0.18 - lv * th * 0.88;
            const col = lv < 0.55 ? mixColor([26, 108, 72], [58, 178, 108], lv / 0.55) : mixColor([58, 178, 108], [156, 232, 128], (lv - 0.55) / 0.45);
            pts.push({ x: tx + Math.cos(ang) * rad, y: py, z: tz + Math.sin(ang) * rad, r: col[0], g: col[1], b: col[2] });
          }
        }
      } else if (kind === "OCEAN") {
        const cols = 30, rows = Math.ceil(COUNT / cols), colIdx = i % cols, rowIdx = Math.floor(i / cols);
        const gx = (colIdx / (cols - 1) - 0.5) * R0 * 2.55, gz = (rowIdx / (rows - 1) - 0.5) * R0 * 2.15;
        const wave = Math.sin(gx * 0.011 + gz * 0.005) * R0 * 0.24 + Math.cos(gz * 0.014 - gx * 0.004) * R0 * 0.14;
        const crestNorm = Math.max(0, Math.min(1, (wave / (R0 * 0.36) + 1) * 0.5));
        const col = crestNorm < 0.65 ? mixColor([18, 78, 148], [32, 184, 206], crestNorm / 0.65) : mixColor([32, 184, 206], [232, 250, 255], (crestNorm - 0.65) / 0.35);
        pts.push({ x: gx, y: R0 * 0.12 - wave, z: gz, r: col[0], g: col[1], b: col[2], oceanPhase: gx * 0.011 + gz * 0.005 });
      } else if (kind === "MOUNTAIN") {
        const cols = 30, rows = Math.ceil(COUNT / cols), colIdx = i % cols, rowIdx = Math.floor(i / cols);
        const nx = (colIdx / (cols - 1) - 0.5) * 2, nz = (rowIdx / (rows - 1) - 0.5) * 2;
        const p1 = Math.exp(-((nx - 0.05) ** 2 * 3.8 + (nz + 0.08) ** 2 * 4.2)) * 1.05;
        const p2 = Math.exp(-((nx + 0.58) ** 2 * 5.2 + (nz - 0.22) ** 2 * 4.8)) * 0.78;
        const p3 = Math.exp(-((nx - 0.62) ** 2 * 5.5 + (nz - 0.26) ** 2 * 5.0)) * 0.72;
        const elev = Math.max(0, Math.min(1.1, p1 + p2 + p3 + Math.sin(nx * 9.0) * Math.cos(nz * 8.0) * 0.06));
        let col;
        if (elev < 0.26) col = mixColor([36, 98, 72], [74, 128, 86], elev / 0.26);
        else if (elev < 0.68) col = mixColor([106, 118, 126], [156, 146, 134], (elev - 0.26) / 0.42);
        else col = mixColor([198, 224, 245], [250, 253, 255], (elev - 0.68) / 0.38);
        pts.push({ x: nx * R0 * 1.32, y: R0 * 0.48 - elev * R0 * 1.08, z: nz * R0 * 1.10, r: col[0], g: col[1], b: col[2] });
      } else if (kind === "AURORA") {
        if (i < COUNT * 0.28) {
          const gx = (h1 - 0.5) * R0 * 2.4, gz = (h2 - 0.5) * R0 * 1.4;
          const peak = Math.sin(gx * 0.008) * R0 * 0.14 + Math.cos(gz * 0.009) * R0 * 0.08;
          pts.push({ x: gx, y: R0 * 0.52 - Math.abs(peak), z: gz, r: 58, g: 78, b: 96 });
        } else {
          const ribbon = i % 3, tPos = h1 * 2 - 1, gx = tPos * R0 * 1.35;
          const gz = Math.sin(tPos * Math.PI * 1.8 + ribbon * 1.4) * R0 * 0.42 + (ribbon - 1) * R0 * 0.28;
          const curtainH = h2, gy = R0 * 0.15 - curtainH * R0 * 0.85 + Math.cos(tPos * 4 + ribbon) * 26;
          const col = curtainH < 0.45 ? mixColor([52, 232, 168], [46, 214, 242], curtainH / 0.45) : mixColor([46, 214, 242], [176, 108, 252], (curtainH - 0.45) / 0.55);
          pts.push({ x: gx, y: gy, z: gz, r: col[0], g: col[1], b: col[2] });
        }
      } else if (kind === "WATERFALL") {
        if (i < COUNT * 0.28) {
          const side = i % 2 === 0 ? -1 : 1;
          const col = mixColor([92, 104, 114], [140, 122, 100], h2);
          pts.push({ x: side * (R0 * 0.34 + h1 * R0 * 0.72), y: (h2 - 0.5) * R0 * 0.95, z: (h3 - 0.5) * R0 * 0.7, r: col[0], g: col[1], b: col[2] });
        } else if (i < COUNT * 0.74) {
          const fall = h2;
          const col = mixColor([64, 196, 246], [224, 250, 255], fall * 0.75 + h3 * 0.25);
          pts.push({ x: (h1 - 0.5) * R0 * 0.62, y: -R0 * 0.45 + fall * R0 * 0.95, z: Math.sin(fall * Math.PI * 0.5) * R0 * 0.28 + (h3 - 0.5) * 28, r: col[0], g: col[1], b: col[2] });
        } else {
          const rad = Math.sqrt(h1) * R0 * 0.95, ang = h2 * Math.PI * 2;
          const col = mixColor([210, 248, 255], [32, 152, 206], rad / (R0 * 0.95));
          pts.push({ x: Math.cos(ang) * rad, y: R0 * 0.50 + Math.sin(rad * 0.04) * 10, z: Math.sin(ang) * rad, r: col[0], g: col[1], b: col[2] });
        }
      } else if (kind === "SAKURA") {
        if (i < COUNT * 0.16) {
          const t = h1, angle = h2 * Math.PI * 2, r = (1 - t * 0.65) * R0 * 0.065;
          pts.push({ x: Math.sin(t * Math.PI * 0.8) * R0 * 0.12 + Math.cos(angle) * r, y: R0 * 0.52 - t * R0 * 0.72, z: Math.sin(angle) * r, r: 132, g: 88, b: 70 });
        } else if (i < COUNT * 0.84) {
          const theta = golden * i, phi = Math.acos(1 - 1.35 * h1), rad = (0.45 + 0.55 * Math.cbrt(h2)) * R0 * 0.68;
          const col = mixColor([244, 128, 178], [254, 224, 240], h3);
          pts.push({ x: Math.sin(phi) * Math.cos(theta) * rad * 1.25, y: -R0 * 0.22 - Math.cos(phi) * rad * 0.72, z: Math.sin(phi) * Math.sin(theta) * rad * 1.15, r: col[0], g: col[1], b: col[2], glow: 0.95 });
        } else {
          pts.push({ x: (h1 - 0.5) * R0 * 2.1, y: (h2 - 0.2) * R0 * 0.9, z: (h3 - 0.5) * R0 * 1.6, r: 252, g: 186, b: 214, glow: 0.85 });
        }
      } else if (kind === "GALAXY") {
        // MILKY WAY (银河系): Barred-spiral bulge + 4 arms + H-II rose nebulae
        const h4 = hash(i * 6.19 + 83);
        let gx = 0, gy = 0, gz = 0, col = [140, 200, 255], mwRad = 0, mwAng = 0;
        if (i < COUNT * 0.22) {
          const rBar = Math.pow(h1, 0.65) * R0 * 0.42;
          const th = h2 * Math.PI * 2, ph = Math.acos(2 * h3 - 1);
          const bx = Math.sin(ph) * Math.cos(th) * rBar * 1.55;
          const by = Math.cos(ph) * rBar * 0.30;
          const bz = Math.sin(ph) * Math.sin(th) * rBar * 0.65;
          const cb = Math.cos(0.45), sb = Math.sin(0.45);
          gx = bx * cb - bz * sb; gy = by; gz = bx * sb + bz * cb;
          const ct = rBar / (R0 * 0.42);
          col = ct < 0.5 ? mixColor([236, 246, 255], [148, 206, 255], ct * 2) : mixColor([148, 206, 255], [164, 142, 252], (ct - 0.5) * 2);
          mwRad = rBar / R0; mwAng = Math.atan2(gz, gx);
        } else {
          const isMajor = (i % 6) < 4;
          const armIdx = isMajor ? (i % 2) * 2 : (i % 2) * 2 + 1;
          const armOffset = (armIdx * Math.PI) / 2 + 0.45;
          const tRad = Math.pow(h1, 0.74);
          const radius = R0 * (0.22 + tRad * 1.18);
          const rNorm = radius / R0;
          const angle = Math.pow(rNorm, 0.72) * 5.4 + Math.log(1 + rNorm * 3.0) * 1.35 + armOffset + (h2 + h4 - 1) * (0.20 + tRad * 0.22);
          gx = Math.cos(angle) * radius;
          gy = (h3 + h4 - 1) * R0 * (0.06 + tRad * 0.04);
          gz = Math.sin(angle) * radius;
          const n = tRad;
          if (h4 > 0.90 && n > 0.18 && n < 0.80) col = mixColor([214, 132, 252], [174, 158, 255], h3);
          else if (n < 0.32) col = mixColor([204, 234, 255], [138, 198, 255], n / 0.32);
          else if (n < 0.68) col = mixColor([122, 188, 255], [132, 122, 250], (n - 0.32) / 0.36);
          else col = mixColor([132, 122, 250], [82, 82, 196], (n - 0.68) / 0.32);
          mwRad = radius / R0; mwAng = angle;
        }
        pts.push({ x: gx, y: gy, z: gz, r: col[0], g: col[1], b: col[2], mwRad, mwAng });
      } else if (kind === "PILLARS") {
        // PILLARS OF CREATION (创生之柱) — blue-violet palette
        const h4 = hash(i * 6.19 + 83);
        const pillars = [
          { bx: -0.52, by: 0.72, bz: 0.06, h: 1.55, leanX: 0.26, rBase: 0.26, rTip: 0.09 },
          { bx: 0.05, by: 0.76, bz: -0.05, h: 1.22, leanX: 0.20, rBase: 0.22, rTip: 0.08 },
          { bx: 0.52, by: 0.78, bz: 0.09, h: 0.88, leanX: 0.16, rBase: 0.19, rTip: 0.07 },
        ];
        if (i < COUNT * 0.80) {
          const pn = i / (COUNT * 0.80);
          const pil = pn < 0.44 ? pillars[0] : pn < 0.78 ? pillars[1] : pillars[2];
          const t = Math.pow(h1, 0.88), ang = h2 * Math.PI * 2;
          const ridge = 1 + 0.22 * Math.sin(t * Math.PI * 5 + ang * 2);
          const rr = (pil.rBase * (1 - t * 0.64) + pil.rTip * t) * ridge * (0.5 + 0.5 * Math.cbrt(h3)) * R0;
          const px = (pil.bx + pil.leanX * t + Math.sin(t * Math.PI * 1.4) * 0.07) * R0 + Math.cos(ang) * rr;
          const py = (pil.by - pil.h * t) * R0 + (h4 - 0.5) * 20;
          const pz = pil.bz * R0 + Math.sin(ang) * rr * 0.85;
          const rim = Math.max(0, Math.min(1, (h3 > 0.7 ? 0.55 : 0) + t * 0.45));
          const col = rim > 0.80 ? mixColor([174, 144, 255], [92, 224, 248], (rim - 0.80) / 0.20)
            : rim > 0.45 ? mixColor([88, 82, 194], [148, 134, 250], (rim - 0.45) / 0.35)
            : mixColor([42, 42, 104], [88, 82, 188], rim / 0.45);
          pts.push({ x: px, y: py, z: pz, r: col[0], g: col[1], b: col[2] });
        } else {
          const px = (h1 - 0.5) * R0 * 2.2, py = (h2 - 0.5) * R0 * 1.7, pz = (h3 - 0.5) * R0 * 1.1;
          const col = h4 > 0.72 ? [220, 238, 255] : mixColor([42, 72, 158], [104, 166, 246], h2);
          pts.push({ x: px, y: py, z: pz, r: col[0], g: col[1], b: col[2] });
        }
      } else if (kind === "CRAB") {
        // CRAB NEBULA (蟹状星云) — blue-violet palette
        const h4 = hash(i * 6.19 + 83);
        if (i < COUNT * 0.28) {
          const rCore = Math.pow(h1, 0.68) * R0 * 0.58;
          const th = h2 * Math.PI * 2, ph = Math.acos(2 * h3 - 1);
          const sx = Math.sin(ph) * Math.cos(th) * rCore * 1.25;
          const sy = Math.cos(ph) * rCore * 0.68;
          const sz0 = Math.sin(ph) * Math.sin(th) * rCore * 0.95;
          const ct = Math.cos(0.55), st = Math.sin(0.55);
          const k = rCore / (R0 * 0.58);
          const col = k < 0.38 ? mixColor([236, 248, 255], [108, 206, 255], k / 0.38) : mixColor([108, 206, 255], [142, 112, 250], (k - 0.38) / 0.62);
          pts.push({ x: sx * ct - sy * st, y: sx * st + sy * ct, z: sz0, r: col[0], g: col[1], b: col[2] });
        } else {
          const fil = i % 16, t = h1;
          const baseTheta = (fil / 16) * Math.PI * 2 + t * Math.PI * (2.2 + (fil % 3) * 0.6);
          const basePhi = Math.acos(Math.max(-0.96, Math.min(0.96, Math.cos(t * Math.PI * 1.8 + fil * 1.13) * 0.92)));
          const shellR = R0 * (0.76 + 0.20 * Math.sin(t * Math.PI * 7 + fil * 2.1) * 0.5 + 0.16);
          const rx = Math.sin(basePhi) * Math.cos(baseTheta) * shellR * 1.28 + (h2 - 0.5) * 28;
          const ry = Math.cos(basePhi) * shellR * 1.0 + (h4 - 0.5) * 28;
          const rz = Math.sin(basePhi) * Math.sin(baseTheta) * shellR * 0.96 + (h3 - 0.5) * 24;
          const ct = Math.cos(-0.42), st = Math.sin(-0.42);
          const band = fil % 4;
          const col = band === 0 ? mixColor([108, 122, 250], [184, 118, 250], h3)
            : band === 1 ? mixColor([148, 112, 246], [214, 144, 252], h3)
            : band === 2 ? mixColor([62, 204, 240], [108, 168, 255], h3)
            : mixColor([188, 108, 236], [118, 164, 255], h3);
          pts.push({ x: rx * ct - ry * st, y: rx * st + ry * ct, z: rz, r: col[0], g: col[1], b: col[2] });
        }
      } else if (kind === "JELLYFISH") {
        // BIOLUMINESCENT DEEP-SEA JELLYFISH (发光水母) — Y+ is down in Canvas 2D!
        if (i < COUNT * 0.44) {
          const isRib = i < COUNT * 0.14;
          const t = Math.pow(h1, 0.72); // 0 apex .. 1 rim
          const ang = isRib ? ((i % 16) / 16) * Math.PI * 2 + (h2 - 0.5) * 0.06 : h2 * Math.PI * 2;
          const scallop = 1 + 0.07 * Math.sin(ang * 16) * t * t;
          const rad = Math.sin(t * Math.PI * 0.62) * R0 * 0.72 * scallop;
          const py = -R0 * 0.24 - Math.cos(t * Math.PI * 0.68) * R0 * 0.48;
          const col = isRib
            ? mixColor([158, 245, 255], [214, 158, 255], t)
            : t < 0.45
              ? mixColor([118, 224, 255], [88, 158, 252], t / 0.45)
              : mixColor([88, 158, 252], [194, 128, 252], (t - 0.45) / 0.55);
          pts.push({ x: Math.cos(ang) * rad, y: py, z: Math.sin(ang) * rad, r: col[0], g: col[1], b: col[2], jellyRole: "bell", jellyT: t, jellyAng: ang });
        } else if (i < COUNT * 0.90) {
          const idx = i % 16;
          const ang = (idx / 16) * Math.PI * 2;
          const t = h1;
          const isOral = idx < 4;
          const rad = (isOral ? 0.18 + Math.sin(t * 18 + idx) * 0.08 : 0.46 + (idx % 2) * 0.14) * R0 * (1 - t * 0.25);
          const py = -R0 * 0.02 + t * R0 * (isOral ? 0.96 : 1.15);
          const col = mixColor([88, 220, 255], [208, 134, 248], t);
          pts.push({ x: Math.cos(ang) * rad, y: py, z: Math.sin(ang) * rad, r: col[0], g: col[1], b: col[2], jellyRole: "tentacle", jellyT: t, jellyAng: ang });
        } else {
          const th = h1 * Math.PI * 2, ph = Math.acos(2 * h2 - 1), rr = R0 * (0.65 + h3 * 0.95);
          const col = i % 2 === 0 ? [118, 230, 255] : [188, 148, 255];
          pts.push({ x: Math.sin(ph) * Math.cos(th) * rr, y: Math.cos(ph) * rr, z: Math.sin(ph) * Math.sin(th) * rr, r: col[0], g: col[1], b: col[2] });
        }
      } else if (kind === "HYPERKNOT") {
        // QUANTUM HYPERKNOT (量子超结) — braided 3D (3,5) torus-knot energy field
        const isMain = i < COUNT * 0.72;
        const ku = h1 * Math.PI * 2;
        const R = R0 * (isMain ? 0.68 : 0.88), r = R0 * (isMain ? 0.28 : 0.34);
        const rad = R + r * Math.cos(5 * ku);
        const cx0 = rad * Math.cos(3 * ku);
        const cy0 = r * Math.sin(5 * ku) * 1.15;
        const cz0 = rad * Math.sin(3 * ku);
        const jR = R0 * (isMain ? 0.065 : 0.035) * Math.sqrt(h2);
        const jA = h3 * Math.PI * 2;
        const ct = Math.sin(ku * 2 + jA) * 0.5 + 0.5;
        const col = ct < 0.5
          ? mixColor([56, 230, 240], [92, 148, 255], ct * 2)
          : mixColor([92, 148, 255], [188, 118, 255], (ct - 0.5) * 2);
        pts.push({ x: cx0 + Math.cos(jA) * jR, y: cy0 + Math.sin(jA) * jR, z: cz0 + Math.cos(jA * 1.7) * jR, r: col[0], g: col[1], b: col[2], knotU: ku });
      } else if (kind === "MORPHO") {
        // IRIDESCENT BLUE MORPHO BUTTERFLIES (蓝闪蝶群) — 1 hero + 2 companions with live flapping wings
        const swarm = [
          { share: 0.56, ox: 0, oy: 0, oz: -40, sc: R0 * 0.88, ph: 0.0 },
          { share: 0.22, ox: -R0 * 0.72, oy: -R0 * 0.34, oz: 70, sc: R0 * 0.44, ph: 2.1 },
          { share: 0.22, ox:  R0 * 0.72, oy: -R0 * 0.28, oz: 55, sc: R0 * 0.46, ph: 4.0 },
        ];
        const uS = i / COUNT;
        const bf = uS < 0.56 ? swarm[0] : uS < 0.78 ? swarm[1] : swarm[2];
        const cp = Math.cos(0.42), sp = Math.sin(0.42);
        if (h3 < 0.08) {
          const lx = (h1 - 0.5) * 0.05 * bf.sc;
          const lz = (h2 - 0.5) * 0.62 * bf.sc;
          pts.push({ x: bf.ox + lx, y: bf.oy - lz * sp, z: bf.oz + lz * cp, r: 72, g: 66, b: 158, morphoPh: bf.ph, morphoSide: 0, morphoSpan: 0 });
        } else {
          const side = i % 2 === 0 ? 1 : -1;
          const isFore = h3 < 0.62;
          let wx, wz, edgeN;
          if (isFore) {
            const wu = Math.pow(h1, 0.72), wv = h2;
            const chord = (0.28 + Math.sin(wu * Math.PI * 0.88) * 0.42) * (1 - wu * 0.18);
            wx = 0.04 + wu * 0.90;
            wz = -0.06 - wu * 0.34 + (wv - 0.55) * chord;
            edgeN = Math.max(wu, Math.abs(wv - 0.5) * 1.9);
          } else {
            const th = h1 * Math.PI * 0.92 - 0.15;
            const rw = Math.pow(h2, 0.62) * 0.66;
            wx = 0.03 + Math.sin(th + 0.35) * rw * 0.92;
            wz = 0.06 + Math.cos(th) * rw * 0.82;
            edgeN = rw / 0.66;
          }
          const lx = side * wx * bf.sc;
          const lz = wz * bf.sc;
          const col = edgeN > 0.84
            ? (h3 > 0.92 ? [236, 246, 255] : [52, 42, 134])
            : edgeN > 0.65
              ? mixColor([42, 138, 255], [118, 86, 236], (edgeN - 0.65) / 0.19)
              : mixColor([32, 132, 250], [88, 234, 255], Math.sin(wx * 14 + wz * 10) * 0.5 + 0.5);
          pts.push({ x: bf.ox + lx, y: bf.oy - lz * sp, z: bf.oz + lz * cp, r: col[0], g: col[1], b: col[2], morphoPh: bf.ph, morphoSide: side, morphoSpan: wx * bf.sc });
        }
      } else if (kind === "SPHERE") {
        const y = 1 - u * 2, r = Math.sqrt(Math.max(0, 1 - y * y)), theta = golden * i;
        const col = mixColor([56, 232, 198], [130, 185, 255], (y + 1) * 0.5);
        pts.push({ x: Math.cos(theta) * r * R0, y: y * R0, z: Math.sin(theta) * r * R0, r: col[0], g: col[1], b: col[2] });
      } else {
        const a = u * Math.PI * 2 * 16, b = u * Math.PI * 2, R = R0 * 0.85, r = R0 * 0.32;
        const col = mixColor([56, 232, 198], [164, 140, 255], (Math.sin(b) + 1) * 0.5);
        pts.push({ x: (R + r * Math.cos(a)) * Math.cos(b), y: r * Math.sin(a) * 1.15, z: (R + r * Math.cos(a)) * Math.sin(b), r: col[0], g: col[1], b: col[2] });
      }
    }
    return pts;
  }

  let current = buildFormPoints(currentForm.id).map((p) => ({ ...p }));
  let target = buildFormPoints(currentForm.id);
  let formElapsedMs = 0;
  const WHALE_DURATION_MS = 16500;
  const DEFAULT_DURATION_MS = 8000;
  let lastFrameMs = performance.now();
  let isLeftHeld = false;
  let timeScale = 1.0;

  let isActive = false;
  function updateStatusLabel() {
    if (!morphStatus || !isActive) return;
    const lbl = typeof window.pocroFormatFormLabel === "function"
      ? window.pocroFormatFormLabel(currentForm)
      : currentForm.label;
    morphStatus.textContent = isLeftHeld ? `CLASSIC: ${lbl} [SLOW]` : `CLASSIC: ${lbl}`;
  }

  function morphRandomForm() {
    const candidates = ACTIVE_FORMS.filter((f) => f.id !== currentForm.id);
    currentForm = candidates[Math.floor(Math.random() * candidates.length)];
    target = buildFormPoints(currentForm.id);
    formElapsedMs = 0;
    updateStatusLabel();
  }

  let rafId = null;
  let needsSingleFrame = false;
  function shouldRun() {
    if (!isActive || document.hidden) return false;
    if (document.body.classList.contains("modal-open")) return false;
    return true;
  }
  function scheduleLoop() {
    if (rafId !== null) return;
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(render);
  }
  function requestSingleFrame() {
    if (!isActive || document.hidden) return;
    needsSingleFrame = true;
    scheduleLoop();
  }
  function syncRunState() {
    if (shouldRun()) {
      scheduleLoop();
    } else if (rafId !== null && !needsSingleFrame) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  let w = 0, h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  let rotY = 0, rotX = 0.22, time = 0;
  let pointerX = -999, pointerY = -999, normX = 0, normY = 0;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    target = buildFormPoints(currentForm.id);
    requestSingleFrame();
  }
  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", syncRunState);
  window.addEventListener("scroll", syncRunState, { passive: true });
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(syncRunState).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(requestSingleFrame).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  window.addEventListener("pointermove", (e) => {
    pointerX = e.clientX; pointerY = e.clientY;
    normX = e.clientX / Math.max(w, 1) - 0.5;
    normY = e.clientY / Math.max(h, 1) - 0.5;
  });
  window.addEventListener("pointerleave", () => { pointerX = -999; pointerY = -999; });
  window.addEventListener("pointerdown", (e) => {
    if (e.button === 0) { isLeftHeld = true; if (isActive) updateStatusLabel(); }
  });
  const releaseSlowMotion = () => {
    if (isLeftHeld) { isLeftHeld = false; if (isActive) updateStatusLabel(); }
  };
  window.addEventListener("pointerup", releaseSlowMotion);
  window.addEventListener("pointercancel", releaseSlowMotion);
  window.addEventListener("blur", releaseSlowMotion);

  function render() {
    rafId = null;
    if (!isActive || document.hidden) return;
    const running = shouldRun();
    if (!running && !needsSingleFrame) return;
    const singleShot = !running && needsSingleFrame;
    needsSingleFrame = false;

    const nowMs = performance.now();
    const dtMs = singleShot ? 0 : Math.min(50, Math.max(0, nowMs - lastFrameMs));
    lastFrameMs = nowMs;

    const motionMul = reducedMotion ? 0.30 : 1.0;
    const targetScale = isLeftHeld ? 0.16 : motionMul;
    timeScale += (targetScale - timeScale) * 0.12;

    const frameScale = (dtMs / 16.667) * timeScale;
    formElapsedMs += dtMs * timeScale;
    const activeDuration = currentForm.id === "WHALE" ? WHALE_DURATION_MS : DEFAULT_DURATION_MS;
    if (formElapsedMs >= activeDuration) morphRandomForm();

    time += 0.02 * frameScale;
    const isGalaxy = currentForm.id === "GALAXY";
    rotY += ((isGalaxy ? -0.0034 : 0.0034) + normX * 0.004) * frameScale;
    const targetRotX = 0.24 + normY * 0.34 + Math.sin(rotY * 0.45) * 0.06;
    rotX += (targetRotX - rotX) * 0.04 * Math.max(0.25, timeScale);

    const isDark = document.documentElement.getAttribute("data-theme") !== "light";
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5, cy = h * 0.48;
    const isWhale = currentForm.id === "WHALE";
    const isSolar = currentForm.id === "SOLAR";

    const activeRotY = isWhale
      ? -0.26 + Math.sin(time * 0.28) * 0.08 + normX * 0.24
      : isSolar ? rotY * 0.35 + normX * 0.35 : rotY;
    const activeRotX = isWhale
      ? -0.26 + normY * 0.20
      : currentForm.id === "LOTUS"
        ? 0.96 + normY * 0.28
        : isSolar ? 0.46 + normY * 0.32 : rotX;
    const cosY = Math.cos(activeRotY), sinY = Math.sin(activeRotY);
    const cosX = Math.cos(activeRotX), sinX = Math.sin(activeRotX);

    let whaleGlideX = 0, whaleGlideY = 0, whalePitch = -0.32;
    const cosBank = Math.cos(0.70), sinBank = Math.sin(0.70);
    if (isWhale) {
      const wp = Math.min(1.06, formElapsedMs / WHALE_DURATION_MS);
      const xSpan = w + 1060;
      whaleGlideX = -w * 0.5 - 460 + wp * xSpan;
      whaleGlideY = (0.24 - wp * 0.42) * h + Math.sin(wp * Math.PI * 2.0) * h * 0.16;
      const dyDp = -0.42 * h + Math.cos(wp * Math.PI * 2.0) * Math.PI * 2.0 * h * 0.16;
      whalePitch = Math.atan2(dyDp, xSpan);
    }
    const cosPitch = Math.cos(whalePitch), sinPitch = Math.sin(whalePitch);
    const posLerp = Math.min(0.25, 0.06 * Math.max(0.16, timeScale));
    const colLerp = Math.min(0.25, 0.055 * Math.max(0.16, timeScale));

    const rotAxis3 = (px, py, pz, ax, ay, az, ang) => {
      const c = Math.cos(ang), s = Math.sin(ang), d = ax * px + ay * py + az * pz, omc = 1 - c;
      return [
        px * c + (ay * pz - az * py) * s + ax * d * omc,
        py * c + (az * px - ax * pz) * s + ay * d * omc,
        pz * c + (ax * py - ay * px) * s + az * d * omc,
      ];
    };

    const projected = [];
    for (let i = 0; i < COUNT; i++) {
      const p = current[i];
      const tp = target[i];
      let targetX = tp.x, targetY = tp.y, targetZ = tp.z;
      if (isSolar && (tp.solarKind === "planet" || tp.solarKind === "belt")) {
        const ang = tp.orbitPhase + time * tp.orbitSpeed * 0.42;
        targetX = Math.cos(ang) * tp.orbitR + tp.ox;
        targetY = tp.oy;
        targetZ = Math.sin(ang) * tp.orbitR + tp.oz;
      }

      p.x += (targetX - p.x) * posLerp; p.y += (targetY - p.y) * posLerp; p.z += (targetZ - p.z) * posLerp;
      p.r += (tp.r - p.r) * colLerp; p.g += (tp.g - p.g) * colLerp; p.b += (tp.b - p.b) * colLerp;

      let liveX = p.x, liveY = p.y, liveZ = p.z, addGlideX = 0, addGlideY = 0;
      if (currentForm.id === "OCEAN" && tp.oceanPhase !== undefined) {
        liveY += Math.sin(tp.oceanPhase + time * 1.8) * 14;
      } else if (currentForm.id === "ASTROLABE" && tp.astroRing !== undefined) {
        let v = [liveX, liveY, liveZ];
        if (tp.astroRing === 0) {
          v = rotAxis3(v[0], v[1], v[2], 0.32, 0.91, 0.26, time * 0.65);
        } else if (tp.astroRing === 1) {
          v = rotAxis3(v[0], v[1], v[2], 0, 0, 1, time * 0.72);
          v = rotAxis3(v[0], v[1], v[2], 0.23, 0.96, 0.15, time * 0.36);
        } else if (tp.astroRing === 2) {
          v = rotAxis3(v[0], v[1], v[2], 0, 0.91712, 0.39861, -time * 0.46);
        } else if (tp.astroRing === 3) {
          v = rotAxis3(v[0], v[1], v[2], 0.85252, 0.52269, 0, time * 0.40);
        } else {
          v = rotAxis3(v[0], v[1], v[2], 0, 1, 0, time * 0.18);
        }
        liveX = v[0]; liveY = v[1]; liveZ = v[2];
      } else if (currentForm.id === "HOPF" && tp.hopfK) {
        // Real-time 4D Isoclinic Clifford Flow on S^3!
        const K = tp.hopfK;
        const qx = liveX / K, qy = liveY / K, qz = liveZ / K;
        const r2 = qx * qx + qy * qy + qz * qz;
        const inv = 1 / (r2 + 1);
        let x1 = 2 * qx * inv, y1 = 2 * qy * inv, x2 = 2 * qz * inv, w4 = (r2 - 1) * inv;
        const af = time * 0.48, cf = Math.cos(af), sf = Math.sin(af);
        const nx1 = x1 * cf - y1 * sf, ny1 = x1 * sf + y1 * cf;
        const nx2 = x2 * cf - w4 * sf, nw4 = x2 * sf + w4 * cf;
        const pd = Math.max(0.34, 1 - nw4);
        liveX = (nx1 / pd) * K; liveY = (ny1 / pd) * K; liveZ = (nx2 / pd) * K;
      } else if (currentForm.id === "LOTUS" && tp.lotusRole) {
        if (tp.lotusRole === "petal") {
          const ct = Math.cos(tp.lotusTh), st = Math.sin(tp.lotusTh);
          const rH = liveX * ct + liveZ * st, rT = -liveX * st + liveZ * ct;
          const dr = rH - tp.lotusBaseR, dy = tp.lotusBaseY - liveY; // dy is +up
          const ba = Math.sin(time * 0.9 - tp.lotusTier * 0.48) * (0.14 + tp.lotusTier * 0.025);
          const cb = Math.cos(ba), sb = Math.sin(ba);
          const ndr = dr * cb + dy * sb, ndy = -dr * sb + dy * cb;
          const nr = tp.lotusBaseR + ndr;
          liveX = nr * ct - rT * st;
          liveZ = nr * st + rT * ct;
          liveY = tp.lotusBaseY - ndy - Math.sin(time * 0.9) * 12;
        } else if (tp.lotusRole === "mandala") {
          liveY += Math.sin(tp.lotusR * 8.5 - time * 2.3) * 8;
        } else {
          liveY -= Math.sin(time * 0.9) * 12;
        }
      } else if (currentForm.id === "JELLYFISH" && tp.jellyRole) {
        const pulse = Math.sin(time * 2.2);
        const bob = -Math.sin(time * 2.2 - 0.85) * 28;
        if (tp.jellyRole === "bell") {
          const rw = tp.jellyT * tp.jellyT;
          const rs = 1 - pulse * 0.17 * rw;
          liveX *= rs; liveZ *= rs;
          liveY += bob - pulse * 20 * (1 - tp.jellyT * 0.5);
        } else {
          const amp = tp.jellyT * tp.jellyT * 48;
          liveX += Math.sin(time * 2.2 - tp.jellyT * 3.8 + tp.jellyAng) * amp;
          liveZ += Math.cos(time * 1.8 - tp.jellyT * 3.0 + tp.jellyAng * 1.7) * amp;
          liveY += bob;
        }
      } else if (currentForm.id === "MORPHO" && tp.morphoPh !== undefined) {
        const flap = Math.sin(time * 4.2 + tp.morphoPh) * 0.78 + 0.14;
        const lift = Math.sin(time * 4.2 + tp.morphoPh) * 18;
        if (tp.morphoSpan > 0) {
          liveX += tp.morphoSide * tp.morphoSpan * (Math.cos(flap) - 1);
          liveY -= tp.morphoSpan * Math.sin(flap);
        }
        liveY += lift;
      } else if (isWhale) {
        addGlideX = whaleGlideX; addGlideY = whaleGlideY;
        if (tp.whaleRole === "bubble") {
          liveY -= ((time * 32 + i * 7) % 130);
          liveX += Math.sin(time * 2 + i) * 8;
        } else {
          const wt = tp.whaleT || 0;
          liveY += Math.sin(time * 2.5 - wt * 4.2) * (wt * wt) * 56;
          if (tp.whaleRole === "flipper") {
            const span = tp.flipperSpan || 0, side = tp.flipperSide || 1;
            const flap = Math.sin(time * 2.15 - span * 0.95) * span * 74;
            liveY += flap; liveZ -= side * Math.abs(flap) * 0.14;
          }
          const ryBank = liveY * cosBank - liveZ * sinBank;
          const rzBank = liveY * sinBank + liveZ * cosBank;
          liveX = liveX * cosPitch - ryBank * sinPitch;
          liveY = liveX * sinPitch + ryBank * cosPitch;
          liveZ = rzBank;
        }
      }

      const x1 = liveX * cosY - liveZ * sinY;
      const z1 = liveZ * cosY + liveX * sinY;
      const y2 = liveY * cosX - z1 * sinX;
      const z2 = z1 * cosX + liveY * sinX;

      const fov = 760;
      const scale = fov / Math.max(120, fov + z2 + 240);
      let sx = cx + addGlideX + x1 * scale;
      let sy = cy + addGlideY + y2 * scale;

      const dx = sx - pointerX, dy = sy - pointerY, dist = Math.hypot(dx, dy);
      let energy = 0, rainbowHue = 0;
      if (dist < 175 && dist > 0.1) {
        const push = (1 - dist / 175) * 38;
        sx += (dx / dist) * push; sy += (dy / dist) * push;
        energy = 1 - dist / 175;
        rainbowHue = ((Math.atan2(dy, dx) * 180) / Math.PI + 360 + time * 85 + dist * 0.9) % 360;
      }

      projected.push({ sx, sy, z: z2, scale, energy, rainbowHue, r: p.r, g: p.g, b: p.b, glow: tp.glow || 0, mwRad: tp.mwRad, mwAng: tp.mwAng, knotU: tp.knotU, astroTh: tp.astroTh, hopfPh: tp.hopfPh, lx: liveX, ly: liveY, lz: liveZ });
    }

    // Whisper-soft shape-conforming ambient light stream
    let sumX = 0, sumY = 0, sumR = 0, sumG = 0, sumB = 0;
    for (let i = 0; i < projected.length; i++) {
      sumX += projected[i].sx; sumY += projected[i].sy;
      sumR += projected[i].r; sumG += projected[i].g; sumB += projected[i].b;
    }
    const nPts = projected.length || 1;
    const meanX = sumX / nPts, meanY = sumY / nPts;
    const avgR = (sumR / nPts).toFixed(0), avgG = (sumG / nPts).toFixed(0), avgB = (sumB / nPts).toFixed(0);
    let varX = 0, varY = 0;
    for (let i = 0; i < projected.length; i++) {
      const dx = projected[i].sx - meanX, dy = projected[i].sy - meanY;
      varX += dx * dx; varY += dy * dy;
    }
    const shapeRx = Math.max(140, Math.sqrt(varX / nPts) * 2.15);
    const shapeRy = Math.max(120, Math.sqrt(varY / nPts) * 2.15);

    ctx.save();
    ctx.translate(meanX, meanY);
    ctx.rotate(isWhale ? whalePitch : Math.sin((time + FP_PHASE_BIAS) * 0.25) * 0.14);
    const pulse = 0.94 + Math.sin(time * 0.65) * 0.06;
    ctx.scale(shapeRx * pulse, shapeRy * pulse);
    const streamGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    const basePeak = isDark ? 0.105 : 0.085;
    streamGrad.addColorStop(0, `rgba(${avgR}, ${avgG}, ${avgB}, ${basePeak.toFixed(3)})`);
    streamGrad.addColorStop(0.38, `rgba(${avgR}, ${avgG}, ${avgB}, ${(basePeak * 0.45).toFixed(3)})`);
    streamGrad.addColorStop(0.72, `rgba(${avgR}, ${avgG}, ${avgB}, ${(basePeak * 0.12).toFixed(3)})`);
    streamGrad.addColorStop(1, `rgba(${avgR}, ${avgG}, ${avgB}, 0)`);
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fillStyle = streamGrad;
    ctx.fill();
    ctx.restore();

    projected.sort((a, b) => b.z - a.z);

    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      if (a.energy > 0.18) {
        for (let j = i + 1; j < projected.length && j < i + 16; j++) {
          const b = projected[j];
          if (Math.hypot(a.sx - b.sx, a.sy - b.sy) < 86) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `hsla(${a.rainbowHue.toFixed(0)}, 95%, ${isDark ? 64 : 46}%, ${(a.energy * 0.52).toFixed(2)})`;
            ctx.lineWidth = 0.95;
            ctx.stroke();
          }
        }
      }

      const depthAlpha = Math.max(0.18, Math.min(0.96, (440 - a.z) / 760));
      let radius = Math.max(1.15, a.scale * 2.75 + a.energy * 2.1);
      let fr = a.r, fg = a.g, fb = a.b;

      // Localized Regional Light-Stream (部分区域发光效果) for astronomical forms
      let astroStream = 0;
      const fid = currentForm.id;
      if (fid === "HYPERKNOT" && a.knotU !== undefined) {
        astroStream = Math.pow(Math.max(0, Math.sin(a.knotU * 3 - time * 2.8) * 0.5 + 0.5), 4.5);
      } else if (fid === "ASTROLABE" && a.astroTh !== undefined) {
        astroStream = Math.pow(Math.max(0, Math.sin(a.astroTh * 2 - time * 2.4) * 0.5 + 0.5), 5.0);
      } else if (fid === "HOPF" && a.hopfPh !== undefined) {
        astroStream = Math.pow(Math.max(0, Math.sin(a.hopfPh * 2 - time * 2.6) * 0.5 + 0.5), 5.0);
      } else if (fid === "GALAXY" || fid === "SOLAR" || fid === "PILLARS" || fid === "CRAB" || fid === "SPHERE" || fid === "TORUS") {
        let sx0 = 0, sy0 = 0, sz0 = 0, radSq = 185 * 185;
        if (fid === "GALAXY") {
          sx0 = Math.cos(-time * 0.85) * 210; sz0 = Math.sin(-time * 0.85) * 210;
        } else if (fid === "SOLAR") {
          sx0 = Math.cos(time * 0.75) * 170; sz0 = Math.sin(time * 0.75) * 170;
        } else if (fid === "PILLARS") {
          sx0 = -90 + Math.sin(time * 0.7) * 190; sy0 = -120 + Math.cos(time * 0.55) * 110;
        } else if (fid === "CRAB") {
          sx0 = Math.cos(time * 0.9) * 150; sy0 = Math.sin(time * 0.72) * 130; sz0 = Math.sin(time * 0.6) * 110;
        } else if (fid === "SPHERE") {
          sx0 = Math.cos(time * 0.85) * 240; sy0 = Math.sin(time * 0.6) * 160; sz0 = Math.sin(time * 0.85) * 240;
        } else {
          sx0 = Math.cos(time * 1.1) * 320; sz0 = Math.sin(time * 1.1) * 320;
        }
        const ddx = a.lx - sx0, ddy = a.ly - sy0, ddz = a.lz - sz0;
        astroStream = Math.exp(-(ddx * ddx + ddy * ddy + ddz * ddz) / radSq);
      }

      if (astroStream > 0.08) {
        fr = Math.min(255, fr + astroStream * 90);
        fg = Math.min(255, fg + astroStream * 86);
        fb = Math.min(255, fb + astroStream * 82);
        radius *= 1 + astroStream * 0.28;
      }

      if (!isDark) { fr *= 0.82; fg *= 0.82; fb *= 0.82; }
      if (a.energy > 0.08) {
        const rb = hslToRgb(a.rainbowHue, 0.96, isDark ? 0.62 : 0.48);
        const mix = Math.min(1, a.energy * 1.35);
        fr = lerp(fr, rb[0], mix); fg = lerp(fg, rb[1], mix); fb = lerp(fb, rb[2], mix);
      }

      const ri = fr.toFixed(0), gi = fg.toFixed(0), bi = fb.toFixed(0);
      if ((fid === "SAKURA" && a.glow > 0) || astroStream > 0.42) {
        const glowAmt = fid === "SAKURA" && a.glow > 0 ? a.glow : (astroStream - 0.42) * 1.25;
        const haloR = radius * (fid === "SAKURA" ? 4.4 * glowAmt : 3.2 * glowAmt + 1.4);
        const peakAlpha = depthAlpha * (isDark ? 0.32 : 0.20) * Math.min(1, glowAmt);
        const grad = ctx.createRadialGradient(a.sx, a.sy, 0, a.sx, a.sy, haloR);
        grad.addColorStop(0, `rgba(${ri}, ${gi}, ${bi}, ${peakAlpha.toFixed(3)})`);
        grad.addColorStop(0.32, `rgba(${ri}, ${gi}, ${bi}, ${(peakAlpha * 0.40).toFixed(3)})`);
        grad.addColorStop(0.68, `rgba(${ri}, ${gi}, ${bi}, ${(peakAlpha * 0.10).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${ri}, ${gi}, ${bi}, 0)`);
        ctx.beginPath();
        ctx.arc(a.sx, a.sy, haloR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(a.sx, a.sy, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ri}, ${gi}, ${bi}, ${depthAlpha.toFixed(2)})`;
      ctx.fill();
    }

    if (shouldRun() || needsSingleFrame) {
      rafId = requestAnimationFrame(render);
    }
  }
  syncRunState();

  return {
    setActive(flag) {
      isActive = !!flag;
      canvas.classList.toggle("hidden", !isActive);
      if (isActive) {
        lastFrameMs = performance.now();
        updateStatusLabel();
        requestSingleFrame();
      }
      syncRunState();
    },
    morphRandom() {
      morphRandomForm();
      requestSingleFrame();
      syncRunState();
    },
    updateStatus: updateStatusLabel,
  };
};
