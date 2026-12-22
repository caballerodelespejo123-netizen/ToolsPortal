// POCRO LABS — Premium UI behaviours: scroll progress, floating nav state, scroll-reveal,
// staggered card entrance, stat count-up, active nav links, back-to-top and modal parallax.
(function premiumUI() {
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("js-reveal");
  }

  /* ---------- Scroll-driven chrome ---------- */
  const progressEl = document.getElementById("scroll-progress");
  const heroEl = document.querySelector(".hero");
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressEl) progressEl.style.setProperty("--p", Math.min(1, y / max).toFixed(4));
      body.classList.toggle("is-scrolled", y > 24);
      body.classList.toggle("show-top", y > window.innerHeight * 0.9);
      body.classList.toggle("at-bottom", y > max - 140);
      if (heroEl && !reduceMotion) {
        const h = Math.max(1, heroEl.offsetHeight);
        heroEl.style.setProperty("--hero-p", Math.max(0, Math.min(1, y / (h * 0.85))).toFixed(4));
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  const backTop = document.getElementById("back-to-top");
  if (backTop) {
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  }

  /* ---------- Scroll reveal ---------- */
  let revealObserver = null;
  if (root.classList.contains("js-reveal")) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
  }

  window.pocroRevealCards = function pocroRevealCards(container) {
    if (!container) return;
    const cards = container.querySelectorAll(".deck-panel");
    if (!revealObserver) {
      cards.forEach((c) => c.classList.add("in-view"));
      return;
    }
    cards.forEach((card) => {
      const r = card.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96 && r.bottom > 0) {
        // Already on screen (e.g. filter / language re-render): animate in on next frame
        requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add("in-view")));
      } else {
        revealObserver.observe(card);
      }
    });
  };

  // Cards rendered before this script loaded
  const grid = document.getElementById("tools-grid");
  if (grid && grid.children.length) window.pocroRevealCards(grid);

  /* ---------- Stat count-up ---------- */
  function formatStat(el, value) {
    const suffix = el.getAttribute("data-suffix") || "";
    const target = Number(el.getAttribute("data-count-to")) || 0;
    const txt = target < 10 && !suffix ? String(value).padStart(2, "0") : String(value);
    el.textContent = `${txt}${suffix}`;
  }

  window.pocroRunCountUp = function pocroRunCountUp() {
    document.querySelectorAll("[data-count-to]").forEach((el) => {
      const target = Number(el.getAttribute("data-count-to")) || 0;
      if (reduceMotion) {
        formatStat(el, target);
        return;
      }
      const start = performance.now();
      const dur = 1300 + Math.min(900, target * 6);
      const from = 0;
      function step(now) {
        const k = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - k, 4);
        formatStat(el, Math.round(from + (target - from) * eased));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  };
  // Values are animated by renderSiteExtras() once tools.json has loaded.

  /* ---------- Active nav link ---------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sectionMap = navLinks
    .map((link) => {
      const id = (link.getAttribute("href") || "").replace("#", "");
      const target = id ? document.getElementById(id) : null;
      return target ? { link, target } : null;
    })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sectionMap.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const hit = sectionMap.find((s) => s.target === entry.target);
          if (!hit) return;
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove("is-active"));
            hit.link.classList.add("is-active");
          } else if (hit.link.classList.contains("is-active")) {
            hit.link.classList.remove("is-active");
          }
        });
      },
      { threshold: 0.25, rootMargin: "-20% 0px -45% 0px" }
    );
    sectionMap.forEach((s) => navObserver.observe(s.target));
  }

  /* ---------- Modal visual pointer parallax ---------- */
  const modalVisual = document.getElementById("modal-visual");
  if (modalVisual) {
    modalVisual.addEventListener("pointermove", (e) => {
      const r = modalVisual.getBoundingClientRect();
      const px = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      const py = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      modalVisual.style.setProperty("--px", Math.max(-1, Math.min(1, px)).toFixed(3));
      modalVisual.style.setProperty("--py", Math.max(-1, Math.min(1, py)).toFixed(3));
    });
    modalVisual.addEventListener("pointerleave", () => {
      modalVisual.style.setProperty("--px", "0");
      modalVisual.style.setProperty("--py", "0");
    });
  }
})();
