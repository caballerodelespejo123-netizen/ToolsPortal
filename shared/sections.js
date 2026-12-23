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
        <div class="relief-foil"></div>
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
    // Style 8: High-Voltage Electric Plasma Lissajous Knot & Suspended Polyhedral Crystal Shards
    let floor = "";
    for (let i = -8; i <= 8; i++) {
      floor += `<line x1="${240 + i * 16}" y1="192" x2="${240 + i * 86}" y2="300"/>`;
    }
    [198, 208, 222, 242, 268, 298].forEach((y) => {
      floor += `<line x1="0" y1="${y}" x2="480" y2="${y}"/>`;
    });
    // Procedural high-energy trefoil/Lissajous neon plasma ribbon path
    let knotD = "";
    for (let i = 0; i <= 180; i++) {
      const t = (i / 180) * Math.PI * 2;
      const x = 240 + Math.sin(t) * 116 + Math.sin(3 * t) * 44;
      const y = 140 + Math.cos(2 * t) * 58 + Math.sin(t) * 18;
      knotD += `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    }
    knotD += "Z";
    let knotD2 = "";
    for (let i = 0; i <= 180; i++) {
      const t = (i / 180) * Math.PI * 2 + 0.35;
      const x = 240 + Math.cos(t) * 134 - Math.sin(2 * t) * 32;
      const y = 142 + Math.sin(3 * t) * 46;
      knotD2 += `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    }
    knotD2 += "Z";
    return relief(
      "portal-games",
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="gx-glow" cx="50%" cy="48%" r="64%">
            <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.44"/>
            <stop offset="52%" stop-color="#e879f9" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="gx-horizon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#818cf8" stop-opacity="0"/>
            <stop offset="50%" stop-color="#f0abfc" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#818cf8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#gx-glow)"/>
        <g stroke="#c084fc" stroke-opacity="0.22" stroke-width="0.9">${floor}</g>
        <line x1="0" y1="192" x2="480" y2="192" stroke="url(#gx-horizon)" stroke-width="1.8"/>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gx-plasma" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#60a5fa"/>
            <stop offset="48%" stop-color="#c084fc"/>
            <stop offset="100%" stop-color="#f0abfc"/>
          </linearGradient>
        </defs>
        <!-- Multi-pass neon plasma halo + hot filament core -->
        <path d="${knotD2}" fill="none" stroke="#818cf8" stroke-opacity="0.24" stroke-width="8"/>
        <path d="${knotD2}" fill="none" stroke="#c4b5fd" stroke-opacity="0.58" stroke-width="1.6" stroke-dasharray="6 7"/>
        <path d="${knotD}" fill="none" stroke="#e879f9" stroke-opacity="0.20" stroke-width="11"/>
        <path d="${knotD}" fill="none" stroke="url(#gx-plasma)" stroke-opacity="0.90" stroke-width="3.2"/>
        <path d="${knotD}" fill="none" stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.1"/>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gx-facet-l" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6366f1" stop-opacity="0.46"/>
            <stop offset="100%" stop-color="#171136" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="gx-facet-r" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f0abfc" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="#2e1065" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="gx-edge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.98"/>
            <stop offset="50%" stop-color="#e879f9" stop-opacity="0.90"/>
            <stop offset="100%" stop-color="#818cf8" stop-opacity="0.88"/>
          </linearGradient>
        </defs>
        <!-- Suspended central polyhedral octahedron crystal -->
        <g transform="translate(240, 140)">
          <polygon points="0,-64 -52,2 0,18" fill="url(#gx-facet-l)" stroke="url(#gx-edge)" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="0,-64 52,2 0,18" fill="url(#gx-facet-r)" stroke="url(#gx-edge)" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="0,66 -52,2 0,18" fill="#1e1b4b" fill-opacity="0.68" stroke="url(#gx-edge)" stroke-width="1.6" stroke-linejoin="round"/>
          <polygon points="0,66 52,2 0,18" fill="#3b0764" fill-opacity="0.62" stroke="url(#gx-edge)" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="0" cy="4" r="9" fill="#ffffff" fill-opacity="0.86"/>
        </g>
        <!-- Flanking zero-gravity polyhedron shards -->
        <polygon points="104,114 126,136 102,158 84,134" fill="url(#gx-facet-l)" stroke="#c084fc" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="376,108 398,132 374,154 358,128" fill="url(#gx-facet-r)" stroke="#f0abfc" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <path d="M240,118 l3,22 l22,3 l-22,3 l-3,22 l-3,-22 l-22,-3 l22,-3 z" fill="#ffffff" fill-opacity="0.62"/>
        <path d="M134,76 l2.5,7 l7,2.5 l-7,2.5 l-2.5,7 l-2.5,-7 l-7,-2.5 l7,-2.5 z" fill="#a78bfa"/>
        <path d="M356,214 l2.5,7 l7,2.5 l-7,2.5 l-2.5,7 l-2.5,-7 l-7,-2.5 l7,-2.5 z" fill="#f0abfc"/>
        <rect x="74" y="182" width="5" height="5" rx="1" fill="#818cf8" fill-opacity="0.85"/>
        <rect x="404" y="84" width="6" height="6" rx="1" fill="#f0abfc" fill-opacity="0.85"/>
      </svg>`
    );
  }

  function knowledgeArt() {
    // Style 9: Museum Topographic Engraving, Stippled Golden-Ratio Ammonite & Ancient Observatory
    let contours = "";
    for (let k = 0; k < 8; k++) {
      const y0 = 32 + k * 28;
      const amp = 14 + (k % 3) * 8;
      const op = (0.14 + (k % 2) * 0.09).toFixed(2);
      const col = k < 3 ? "#5eead4" : (k < 6 ? "#38bdf8" : "#818cf8");
      contours += `<path d="M-10,${y0} C90,${y0 - amp} 170,${y0 + amp} 260,${y0 - amp * 0.6} S400,${y0 + amp * 0.8} 490,${y0 - amp * 0.5}" stroke="${col}" stroke-opacity="${op}" stroke-width="1"/>`;
    }
    const acx = 152;
    const acy = 152;
    const a = 3.2;
    const b = 0.205;
    const shell = spiralPath(acx, acy, a, b, 0, 14.0, 170);
    let ribs = "";
    let dots = "";
    for (let th = 5.4; th <= 14.0; th += 0.36) {
      const rOut = a * Math.exp(b * th);
      const rIn = a * Math.exp(b * (th - Math.PI * 2));
      const x1 = acx + rIn * Math.cos(th);
      const y1 = acy + rIn * Math.sin(th);
      const x2 = acx + rOut * Math.cos(th);
      const y2 = acy + rOut * Math.sin(th);
      ribs += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
      const xm = (x1 + x2) * 0.5;
      const ym = (y1 + y2) * 0.5;
      dots += `<circle cx="${xm.toFixed(1)}" cy="${ym.toFixed(1)}" r="${(1.1 + (th / 14) * 1.4).toFixed(2)}" fill="${th > 10.5 ? "#ecfeff" : "#5eead4"}" fill-opacity="0.82"/>`;
    }
    const zcx = 334;
    let tiers = "";
    [[140, 212], [110, 192], [80, 172], [52, 152], [28, 134]].forEach(([w, yb], i) => {
      const h = 19;
      tiers += `<polygon points="${zcx - w / 2},${yb} ${zcx + w / 2},${yb} ${zcx + w / 2 - 6},${yb - h} ${zcx - w / 2 + 6},${yb - h}" fill="url(#kx-stone)" fill-opacity="${0.58 + i * 0.08}" stroke="url(#kx-edge)" stroke-width="1.4" stroke-linejoin="round"/>`;
    });
    return relief(
      "portal-knowledge",
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="kx-glow" cx="50%" cy="44%" r="64%">
            <stop offset="0%" stop-color="#34d399" stop-opacity="0.38"/>
            <stop offset="52%" stop-color="#0ea5e9" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="url(#kx-glow)"/>
        <g fill="none">${contours}</g>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <!-- Long-exposure celestial star-trail arcs over ancient horizon -->
        <g fill="none" stroke-linecap="round">
          <path d="M210,18 A176,176 0 0 1 456,144" stroke="#7dd3fc" stroke-opacity="0.30" stroke-width="1.2"/>
          <path d="M244,10 A142,142 0 0 1 438,128" stroke="#5eead4" stroke-opacity="0.36" stroke-width="1.1" stroke-dasharray="14 8"/>
          <path d="M276,8 A108,108 0 0 1 416,112" stroke="#c4b5fd" stroke-opacity="0.38" stroke-width="1.1"/>
        </g>
        <!-- Deep-earth cross-section concentric strata arcs at bottom -->
        <path d="M84,300 A156,156 0 0 1 396,300 Z" fill="#14b8a6" fill-opacity="0.16" stroke="#2dd4bf" stroke-opacity="0.45" stroke-width="1.1"/>
        <path d="M126,300 A114,114 0 0 1 354,300 Z" fill="#38bdf8" fill-opacity="0.16" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.1"/>
        <path d="M174,300 A66,66 0 0 1 306,300 Z" fill="#6366f1" fill-opacity="0.22" stroke="#a5b4fc" stroke-opacity="0.50" stroke-width="1.1"/>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="kx-shell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="50%" stop-color="#5eead4"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
          <linearGradient id="kx-stone" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <linearGradient id="kx-edge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ecfeff" stop-opacity="0.94"/>
            <stop offset="55%" stop-color="#7dd3fc" stop-opacity="0.86"/>
            <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.82"/>
          </linearGradient>
          <linearGradient id="kx-ray" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ecfeff" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Left: Stippled golden-ratio ammonite plate -->
        <circle cx="${acx}" cy="${acy}" r="58" fill="#06222c" fill-opacity="0.48" stroke="#5eead4" stroke-opacity="0.42" stroke-width="1.1"/>
        <g stroke="#99f6e4" stroke-opacity="0.50" stroke-width="0.95">${ribs}</g>
        ${dots}
        <path d="${shell}" fill="none" stroke="url(#kx-shell)" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Right: Stepped ancient observatory catching zenith star beam -->
        <polygon points="${zcx - 8},115 ${zcx + 8},115 ${zcx + 30},24 ${zcx - 30},24" fill="url(#kx-ray)" opacity="0.34"/>
        ${tiers}
        <rect x="${zcx - 5}" y="115" width="10" height="97" fill="#bae6fd" fill-opacity="0.28"/>
      </svg>`,
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <!-- Geodesic expedition arc linking paleontology & ancient ruins -->
        <path d="M62,238 C142,196 176,244 242,202 S352,102 424,70" fill="none" stroke="#7dd3fc" stroke-opacity="0.86" stroke-width="1.6" stroke-dasharray="5 6"/>
        <circle cx="62" cy="238" r="4.5" fill="#34d399" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1"/>
        <circle cx="424" cy="70" r="4.8" fill="#38bdf8" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1"/>
        <g transform="translate(414, 232)">
          <circle r="15" fill="#06202a" fill-opacity="0.64" stroke="#5eead4" stroke-opacity="0.78" stroke-width="1.2"/>
          <path d="M0,-11 L3.2,0 L0,11 L-3.2,0 Z" fill="#e0f2fe"/>
          <path d="M0,-11 L3.2,0 L-3.2,0 Z" fill="#34d399"/>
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
