// POCRO LABS — Site Section Framework (软件 · 游戏 · 知识区)
// Copyright (c) 2026 caballerodelespejo123-netizen. All Rights Reserved.
// Renders the homepage "Explore More Sections" pure-artwork portal cards (游戏 / 知识区)
// and footer section directory, preserving clean jump hooks for future sections.
(function sectionFramework() {
  "use strict";

  const SECTIONS = [
    {
      id: "software",
      href: "#showcase",
      status: "live",
      accent: "#38e8c6",
      accent2: "#7ab8ff",
      zh: { label: "软件", title: "软件作品" },
      en: { label: "Software", title: "Software" },
    },
    {
      id: "games",
      href: "#explore",
      status: "soon",
      accent: "#a78bfa",
      accent2: "#e879f9",
      zh: { label: "游戏", title: "游戏", comingToast: "游戏板块筹备中，敬请期待" },
      en: { label: "Games", title: "Games", comingToast: "Games section is coming soon" },
    },
    {
      id: "knowledge",
      href: "#explore",
      status: "soon",
      accent: "#34d399",
      accent2: "#38bdf8",
      zh: { label: "知识区", title: "知识区", comingToast: "知识区筹备中，敬请期待" },
      en: { label: "Knowledge", title: "Knowledge", comingToast: "Knowledge section is coming soon" },
    },
  ];

  const UI = {
    zh: {
      soonShort: "SOON",
      exploreEyebrow: "02 — 更多板块",
      exploreTitle: "不止于软件",
      exploreDesc: "游戏与知识区正在筹备，入口已经就位，内容会陆续上线。",
      footerSections: "板块",
    },
    en: {
      soonShort: "SOON",
      exploreEyebrow: "02 — EXPLORE",
      exploreTitle: "Beyond Software",
      exploreDesc: "Games and Knowledge are in the works — the doors are open and content is on the way.",
      footerSections: "SECTIONS",
    },
  };

  const current = document.body.getAttribute("data-section") || "software";

  function lang() {
    const attr = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (attr.startsWith("en")) return "en";
    if (attr.startsWith("zh")) return "zh";
    try {
      return localStorage.getItem("pocro-labs-lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function notifyComingSoon(sectionId) {
    const sec = SECTIONS.find((s) => s.id === sectionId);
    if (!sec) return;
    const msg = (sec[lang()] || sec.en).comingToast;
    if (!msg) return;
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(notifyComingSoon._timer);
    notifyComingSoon._timer = setTimeout(() => toast.classList.add("hidden"), 2200);
  }

  /* ---------- Pure-image 4-layer relief artwork (zero embedded text) ---------- */
  function stampSvg(svg, slotId) {
    const safeSlot = String(slotId || "portal").replace(/[^a-z0-9_-]/gi, "");
    const mark = `<metadata data-fp="FP-2026-758BEBD4E7AA" data-author="caballerodelespejo123-netizen" data-digest="758bebd4e7aa8ee40e92d39164b0ed837a741d366a1d60c24558d1744b45e56a" data-slot="${safeSlot}"/><defs><path id="fp-${safeSlot}" d="M0.4591663,0.9049463 L0.0569279,0.3933247 L0.4783343,0.4145108 L0.2708865,0.2940353"/></defs>`;
    return svg.replace(/(<svg\b[^>]*>)/, `$1${mark}`);
  }

  function relief(slotId, bg, mid, hero, fg) {
    return `
      <div class="relief-stage" aria-hidden="true">
        <div class="relief-layer l-bg">${bg.replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ')}</div>
        <div class="relief-layer l-mid">${mid}</div>
        <div class="relief-layer l-hero">${stampSvg(hero, slotId)}</div>
        <div class="relief-layer l-fg">${fg}</div>
        <div class="relief-glare"></div>
      </div>`;
  }

  function spiralPath(cx, cy, a, b, t0, t1, steps) {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const th = t0 + ((t1 - t0) * i) / steps;
      const r = a * Math.exp(b * th);
      d += `${i ? "L" : "M"}${(cx + r * Math.cos(th)).toFixed(1)},${(cy + r * Math.sin(th)).toFixed(1)}`;
    }
    return d;
  }

  function gamesArt() {
    let floor = "";
    for (let i = -6; i <= 6; i++) {
      floor += `<line x1="${240 + i * 14}" y1="196" x2="${240 + i * 74}" y2="300"/>`;
    }
    [204, 216, 234, 260, 296].forEach((y) => {
      floor += `<line x1="0" y1="${y}" x2="480" y2="${y}"/>`;
    });
    let pixels = "";
    const px = [[70, 64], [96, 98], [392, 58], [418, 112], [356, 38], [122, 44], [434, 162], [48, 152]];
    px.forEach(([x, y], i) => {
      const s = i % 3 === 0 ? 6 : 4;
      pixels += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="1" fill="${i % 2 ? "#e879f9" : "#a78bfa"}" fill-opacity="${i % 2 ? 0.72 : 0.86}"/>`;
    });
    return relief(
      "portal-games",
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="gx-glow" cx="50%" cy="46%" r="62%">
            <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.46"/>
            <stop offset="52%" stop-color="#6366f1" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="url(#gx-glow)"/>
        <g stroke="#c084fc" stroke-opacity="0.20" stroke-width="0.9">${floor}</g>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gx-orbit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#818cf8"/>
            <stop offset="55%" stop-color="#c084fc"/>
            <stop offset="100%" stop-color="#f0abfc"/>
          </linearGradient>
        </defs>
        <g transform="translate(240,148)" fill="none">
          <ellipse rx="154" ry="48" stroke="url(#gx-orbit)" stroke-width="1.6" stroke-opacity="0.62" transform="rotate(-12)"/>
          <ellipse rx="130" ry="38" stroke="#a5b4fc" stroke-width="1" stroke-opacity="0.42" stroke-dasharray="4 6" transform="rotate(14)"/>
        </g>
        ${pixels}
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gx-pad" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stop-color="#3b2d6b" stop-opacity="0.62"/>
            <stop offset="55%" stop-color="#22193f" stop-opacity="0.66"/>
            <stop offset="100%" stop-color="#120d26" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="gx-edge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f5f3ff" stop-opacity="0.95"/>
            <stop offset="50%" stop-color="#c084fc" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#818cf8" stop-opacity="0.82"/>
          </linearGradient>
          <radialGradient id="gx-btn" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="50%" stop-color="#f0abfc"/>
            <stop offset="100%" stop-color="#7c3aed"/>
          </radialGradient>
        </defs>
        <path d="M148,120 C148,96 168,86 190,86 L290,86 C312,86 332,96 332,120 L348,188 C354,212 336,228 315,222 C298,217 290,198 278,190 L202,190 C190,198 182,217 165,222 C144,228 126,212 132,188 Z"
          fill="url(#gx-pad)" stroke="url(#gx-edge)" stroke-width="2" stroke-linejoin="round"/>
        <g fill="#c4b5fd" fill-opacity="0.92">
          <rect x="180" y="124" width="12" height="36" rx="3"/>
          <rect x="168" y="136" width="36" height="12" rx="3"/>
        </g>
        <circle cx="292" cy="124" r="7" fill="url(#gx-btn)"/>
        <circle cx="308" cy="140" r="7" fill="url(#gx-btn)"/>
        <circle cx="276" cy="140" r="7" fill="url(#gx-btn)"/>
        <circle cx="292" cy="156" r="7" fill="url(#gx-btn)"/>
        <rect x="222" y="122" width="14" height="6" rx="3" fill="#a5b4fc" fill-opacity="0.8"/>
        <rect x="244" y="122" width="14" height="6" rx="3" fill="#a5b4fc" fill-opacity="0.8"/>
        <circle cx="214" cy="170" r="10" fill="#1e1640" stroke="#c084fc" stroke-opacity="0.7" stroke-width="1.4"/>
        <circle cx="266" cy="170" r="10" fill="#1e1640" stroke="#c084fc" stroke-opacity="0.7" stroke-width="1.4"/>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <path d="M392,190 l3,8 l8,3 l-8,3 l-3,8 l-3,-8 l-8,-3 l8,-3 z" fill="#f0abfc"/>
        <path d="M86,196 l2,6 l6,2 l-6,2 l-2,6 l-2,-6 l-6,-2 l6,-2 z" fill="#a78bfa"/>
        <path d="M240,50 l2.5,7 l7,2.5 l-7,2.5 l-2.5,7 l-2.5,-7 l-7,-2.5 l7,-2.5 z" fill="#e9d5ff" fill-opacity="0.9"/>
      </svg>`
    );
  }

  function knowledgeArt() {
    const contours = [
      "M-10,62 C80,34 160,92 250,58 S410,72 490,40",
      "M-10,92 C90,66 170,120 262,88 S420,100 490,72",
      "M-10,124 C70,104 180,146 270,118 S430,128 490,104",
    ]
      .map((d) => `<path d="${d}"/>`)
      .join("");
    const arcs = [
      [150, "#14b8a6", 0.22],
      [118, "#38bdf8", 0.22],
      [84, "#6366f1", 0.26],
      [48, "#a78bfa", 0.34],
    ]
      .map(([r, c, o]) => `<path d="M${240 - r},300 A${r},${r} 0 0 1 ${240 + r},300 Z" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-opacity="0.6" stroke-width="1.1"/>`)
      .join("");
    const acx = 158;
    const acy = 144;
    const a = 3.5;
    const b = 0.2;
    const shell = spiralPath(acx, acy, a, b, 0, 13.2, 160);
    let ribs = "";
    for (let th = 6.6; th <= 13.2; th += 0.42) {
      const rOut = a * Math.exp(b * th);
      const rIn = a * Math.exp(b * (th - Math.PI * 2));
      ribs += `<line x1="${(acx + rIn * Math.cos(th)).toFixed(1)}" y1="${(acy + rIn * Math.sin(th)).toFixed(1)}" x2="${(acx + rOut * Math.cos(th)).toFixed(1)}" y2="${(acy + rOut * Math.sin(th)).toFixed(1)}"/>`;
    }
    const zcx = 322;
    let tiers = "";
    [[132, 200], [104, 182], [76, 164], [48, 146]].forEach(([w, yb], i) => {
      const h = 18;
      tiers += `<polygon points="${zcx - w / 2},${yb} ${zcx + w / 2},${yb} ${zcx + w / 2 - 6},${yb - h} ${zcx - w / 2 + 6},${yb - h}" fill="url(#kx-stone)" fill-opacity="${0.62 + i * 0.08}" stroke="url(#kx-edge)" stroke-width="1.4" stroke-linejoin="round"/>`;
    });
    return relief(
      "portal-knowledge",
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="kx-glow" cx="50%" cy="44%" r="62%">
            <stop offset="0%" stop-color="#34d399" stop-opacity="0.40"/>
            <stop offset="50%" stop-color="#0ea5e9" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="url(#kx-glow)"/>
        <g fill="none" stroke="#5eead4" stroke-opacity="0.20" stroke-width="1">${contours}</g>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">${arcs}</svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="kx-shell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ecfeff"/>
            <stop offset="50%" stop-color="#5eead4"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
          <linearGradient id="kx-stone" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <linearGradient id="kx-edge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#e0e7ff" stop-opacity="0.92"/>
            <stop offset="55%" stop-color="#a5b4fc" stop-opacity="0.86"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.8"/>
          </linearGradient>
        </defs>
        <circle cx="${acx}" cy="${acy}" r="52" fill="#0c2a33" fill-opacity="0.48" stroke="#5eead4" stroke-opacity="0.34" stroke-width="1"/>
        <g stroke="#99f6e4" stroke-opacity="0.56" stroke-width="1">${ribs}</g>
        <path d="${shell}" fill="none" stroke="url(#kx-shell)" stroke-width="2.4" stroke-linecap="round"/>
        ${tiers}
        <rect x="${zcx - 5}" y="128" width="10" height="72" fill="#c7d2fe" fill-opacity="0.32"/>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <path d="M60,236 C130,200 160,250 230,214 S350,116 418,82" fill="none" stroke="#7dd3fc" stroke-opacity="0.8" stroke-width="1.5" stroke-dasharray="5 6"/>
        <circle cx="60" cy="236" r="4.2" fill="#34d399"/>
        <circle cx="418" cy="82" r="4.6" fill="#38bdf8"/>
        <g transform="translate(410,232)">
          <circle r="14" fill="#06202a" fill-opacity="0.6" stroke="#5eead4" stroke-opacity="0.7" stroke-width="1.2"/>
          <path d="M0,-10 L3,0 L0,10 L-3,0 Z" fill="#e0f2fe"/>
          <path d="M0,-10 L3,0 L-3,0 Z" fill="#34d399"/>
        </g>
      </svg>`
    );
  }

  const ART = { games: gamesArt, knowledge: knowledgeArt };
  const artFor = (id) => (ART[id] ? ART[id]() : "");

  /* ---------- Explore portals (pure artwork + title, jump hooks ready) ---------- */
  let portalsRendered = false;
  function renderExplore() {
    const grid = document.getElementById("explore-grid");
    if (!grid) return;
    const L = lang();
    const d = UI[L];
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText("explore-eyebrow", d.exploreEyebrow);
    setText("explore-title", d.exploreTitle);
    setText("explore-desc", d.exploreDesc);

    grid.innerHTML = SECTIONS.filter((s) => s.id !== current)
      .map((s) => {
        const meta = s[L];
        return `
        <a class="portal-card reveal${portalsRendered ? " in-view" : ""}" href="${esc(s.href)}" style="--accent: ${s.accent}; --accent-2: ${s.accent2};" data-portal="${s.id}" data-status="${s.status}" aria-label="${esc(meta.title)}">
          <div class="card-visual-frame portal-visual">${artFor(s.id)}</div>
          <div class="portal-info">
            <h3 class="portal-title">${esc(meta.title)}</h3>
          </div>
        </a>`;
      })
      .join("");
    portalsRendered = true;
    bindPortalInteractions(grid);
  }

  function bindPortalInteractions(container) {
    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    container.querySelectorAll(".portal-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (card.getAttribute("data-status") === "soon") {
          e.preventDefault();
          notifyComingSoon(card.getAttribute("data-portal"));
        }
      });
      if (!canHover) return;
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
        card.style.setProperty("--px", Math.max(-1, Math.min(1, (x / Math.max(r.width, 1) - 0.5) * 2)).toFixed(3));
        card.style.setProperty("--py", Math.max(-1, Math.min(1, (y / Math.max(r.height, 1) - 0.5) * 2)).toFixed(3));
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--px", "0");
        card.style.setProperty("--py", "0");
      });
    });
  }

  /* ---------- Footer section directory ---------- */
  function renderFooter() {
    const list = document.getElementById("footer-sections");
    const title = document.getElementById("footer-sections-title");
    const L = lang();
    if (title) title.textContent = UI[L].footerSections;
    if (!list) return;
    list.innerHTML = SECTIONS.map((s) => {
      const soon = s.status === "soon" ? ` <small class="footer-soon mono">${esc(UI[L].soonShort)}</small>` : "";
      return `<li><a href="${esc(s.href)}" data-footer-section="${s.id}" data-status="${s.status}"${s.id === current ? ' aria-current="page"' : ""}>${esc(s[L].label)}${soon}</a></li>`;
    }).join("");
    list.querySelectorAll("[data-footer-section]").forEach((a) => {
      a.addEventListener("click", (e) => {
        if (a.getAttribute("data-status") === "soon") {
          e.preventDefault();
          const el = document.getElementById("explore");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          notifyComingSoon(a.getAttribute("data-footer-section"));
        }
      });
    });
  }

  function renderAll() {
    renderExplore();
    renderFooter();
  }

  renderAll();

  let lastLang = lang();
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => {
      const next = lang();
      if (next !== lastLang) {
        lastLang = next;
        renderAll();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  window.POCRO_SECTIONS = {
    list: SECTIONS,
    current,
    lang,
    art: artFor,
    rerender: renderAll,
  };
})();
