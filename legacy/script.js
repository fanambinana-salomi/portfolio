(() => {
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const easeOut = "cubic-bezier(0.22, 1, 0.36, 1)";
  const easeOutSoft = "cubic-bezier(0.16, 1, 0.3, 1)";

  const nav = document.querySelector("nav");
  const navHeight = () => (nav ? nav.getBoundingClientRect().height : 0);

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  function initialsFromAlt(alt) {
    const cleaned = String(alt || "")
      .replace(/logo|portrait|image/gi, "")
      .replace(/[^\p{L}\p{N}\s-]/gu, " ")
      .trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    const base = (parts[0] || "IMG").slice(0, 2);
    return base.toUpperCase();
  }

  function applyImageFallback(img) {
    if (!img || img.dataset.fallbackApplied === "1") return;
    img.dataset.fallbackApplied = "1";

    const kind = img.dataset.fallback || "generic";
    const alt = img.getAttribute("alt") || "Image";
    const parent = img.parentElement;
    if (!parent) return;

    img.classList.add("hidden");

    const badge = (text, className) => {
      const el = document.createElement("div");
      el.className = className;
      el.textContent = text;
      el.setAttribute("aria-hidden", "true");
      return el;
    };

    let fallbackEl = null;

    if (kind === "icon") {
      fallbackEl = badge(initialsFromAlt(alt), "w-14 h-14 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white flex items-center justify-center font-bold shadow-sm");
    } else if (kind === "portrait") {
      fallbackEl = document.createElement("div");
      fallbackEl.className =
        "w-64 h-64 md:w-72 md:h-80 rounded-2xl bg-gradient-to-br from-sky-100 via-white to-indigo-100 border-4 border-white shadow-xl flex items-center justify-center";
      const inner = badge("FS", "w-16 h-16 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white flex items-center justify-center font-bold shadow-sm");
      fallbackEl.appendChild(inner);
    } else if (kind === "project") {
      fallbackEl = badge(initialsFromAlt(alt), "h-20 w-28 rounded-2xl bg-white/70 border border-sky-100 text-indigo-700 flex items-center justify-center font-bold shadow-sm");
    } else {
      fallbackEl = badge(initialsFromAlt(alt), "h-20 w-28 rounded-2xl bg-white/70 border border-sky-100 text-indigo-700 flex items-center justify-center font-bold shadow-sm");
    }

    parent.appendChild(fallbackEl);
  }

  function wireImageFallbacks() {
    const imgs = Array.from(document.querySelectorAll("img"));
    imgs.forEach((img) => {
      img.addEventListener("error", () => applyImageFallback(img), { once: true });
      // Si l'image est déjà "cassée" au moment où le JS s'exécute
      if (img.complete && img.naturalWidth === 0) applyImageFallback(img);
    });
  }

  function setInitial(el, { y = 14, scale = 1, blur = 0 } = {}) {
    if (!el || el.dataset.animated === "1") return;
    el.style.opacity = "0";
    el.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
    if (blur) el.style.filter = `blur(${blur}px)`;
    el.style.willChange = "transform, opacity, filter";
  }

  function animateIn(
    el,
    {
      delay = 0,
      duration = 700,
      y = 14,
      scale = 1,
      blur = 0,
      easing = easeOut,
    } = {}
  ) {
    if (!el || el.dataset.animated === "1") return;
    el.dataset.animated = "1";

    if (prefersReducedMotion || !el.animate) {
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0) scale(1)";
      el.style.filter = "none";
      el.style.willChange = "auto";
      return;
    }

    el.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
          filter: blur ? `blur(${blur}px)` : "none",
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1)",
          filter: "none",
        },
      ],
      { duration, delay, easing, fill: "forwards" }
    ).finished.finally(() => {
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0) scale(1)";
      el.style.filter = "none";
      el.style.willChange = "auto";
    });
  }

  function revealOnScroll(elements, options = {}) {
    const els = Array.from(elements).filter(Boolean);
    if (!els.length) return;

    els.forEach((el) => setInitial(el, options.initial));

    if (prefersReducedMotion) {
      els.forEach((el) => animateIn(el, { ...options.animate, delay: 0 }));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          const index = Number(el.dataset.revealIndex || "0");
          animateIn(el, {
            ...options.animate,
            delay: (options.staggerMs || 70) * index,
          });
          io.unobserve(el);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.18,
      }
    );

    els.forEach((el, i) => {
      el.dataset.revealIndex = String(i);
      io.observe(el);
    });
  }

  // Navbar: entrée douce
  if (nav) {
    setInitial(nav, { y: -10, blur: 6 });
    animateIn(nav, { y: -10, blur: 6, duration: 650, easing: easeOutSoft });
  }

  wireImageFallbacks();

  // Navbar mobile: menu hamburger (responsive)
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navPanel = document.querySelector("[data-nav-panel]");

  const isMenuOpen = () => navToggle?.getAttribute("aria-expanded") === "true";

  function closeMenu({ focusToggle = false } = {}) {
    if (!navToggle || !navPanel) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Ouvrir le menu");
    navPanel.style.maxHeight = "0px";
    navPanel.style.opacity = "0";
    if (focusToggle) navToggle.focus();
  }

  function openMenu() {
    if (!navToggle || !navPanel) return;
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Fermer le menu");
    // max-height animé: on mesure la hauteur réelle
    navPanel.style.opacity = "1";
    navPanel.style.maxHeight = `${navPanel.scrollHeight}px`;
  }

  function toggleMenu() {
    if (isMenuOpen()) closeMenu({ focusToggle: true });
    else openMenu();
  }

  if (navToggle && navPanel) {
    // état initial propre
    closeMenu();

    navToggle.addEventListener("click", (e) => {
      e.preventDefault();
      toggleMenu();
    });

    // Ferme au clic en dehors
    document.addEventListener("click", (e) => {
      if (!isMenuOpen()) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      const clickedInsideNav = !!target.closest("nav");
      if (!clickedInsideNav) closeMenu();
    });

    // Ferme avec Échap
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!isMenuOpen()) return;
      closeMenu({ focusToggle: true });
    });

    // Si on repasse en desktop, on ferme le menu mobile
    const mq = window.matchMedia ? window.matchMedia("(min-width: 768px)") : null;
    if (mq) {
      const onChange = () => {
        if (mq.matches) closeMenu();
        else closeMenu();
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else mq.addListener(onChange);
    }

    // Si le contenu change (ex: rotation), on recalcul la hauteur quand c'est ouvert
    window.addEventListener(
      "resize",
      () => {
        if (!isMenuOpen()) return;
        navPanel.style.maxHeight = `${navPanel.scrollHeight}px`;
      },
      { passive: true }
    );
  }

  // Accueil: animation en cascade au chargement
  const accueil = document.querySelector("#accueil");
  if (accueil) {
    const heroItems = accueil.querySelectorAll("h1, h2, p, a");
    Array.from(heroItems).forEach((el) => setInitial(el, { y: 16, blur: 4 }));
    Array.from(heroItems).forEach((el, i) => {
      animateIn(el, {
        y: 16,
        blur: 4,
        delay: 180 + i * 90,
        duration: 800,
        easing: easeOut,
      });
    });
  }

  // À propos: apparition au scroll + image un peu plus “premium”
  const apropos = document.querySelector("#a-propos");
  if (apropos) {
    const items = apropos.querySelectorAll("h2, p, img");
    revealOnScroll(items, {
      initial: { y: 18, blur: 6, scale: 0.995 },
      animate: { y: 18, blur: 6, scale: 0.995, duration: 850 },
      staggerMs: 90,
    });
  }

  // Skills: cartes qui montent et se posent
  const skills = document.querySelector("#Skills");
  if (skills) {
    const title = skills.querySelectorAll("h2");
    revealOnScroll(title, {
      initial: { y: 14, blur: 5 },
      animate: { y: 14, blur: 5, duration: 800 },
      staggerMs: 0,
    });

    const cards = skills.querySelectorAll(".grid > div");
    revealOnScroll(cards, {
      initial: { y: 20, blur: 6, scale: 0.985 },
      animate: {
        y: 20,
        blur: 6,
        scale: 0.985,
        duration: 900,
        easing: "cubic-bezier(0.2, 1.1, 0.2, 1)",
      },
      staggerMs: 70,
    });

    // Petit “tilt” très léger au survol (optionnel + safe)
    if (!prefersReducedMotion) {
      cards.forEach((card) => {
        let raf = 0;
        const onMove = (e) => {
          if (raf) cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            const r = card.getBoundingClientRect();
            const mx = (e.clientX - r.left) / r.width;
            const my = (e.clientY - r.top) / r.height;
            const rx = (0.5 - my) * 4; // degrés
            const ry = (mx - 0.5) * 6;
            card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
            card.style.transition = "transform 120ms ease-out";
          });
        };
        const onLeave = () => {
          if (raf) cancelAnimationFrame(raf);
          card.style.transition = "transform 250ms ease-out";
          card.style.transform = "";
        };
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
      });
    }
  }

  // Projects: titre, intro et cartes
  const projects = document.querySelector("#Projects");
  if (projects) {
    const head = projects.querySelectorAll("h2, p");
    revealOnScroll(head, {
      initial: { y: 14, blur: 5 },
      animate: { y: 14, blur: 5, duration: 850 },
      staggerMs: 90,
    });

    const cards = projects.querySelectorAll("article");
    revealOnScroll(cards, {
      initial: { y: 22, blur: 7, scale: 0.99 },
      animate: { y: 22, blur: 7, scale: 0.99, duration: 900 },
      staggerMs: 120,
    });
  }

  // Contact: apparition au scroll
  const contact = document.querySelector("#Contact");
  if (contact) {
    const head = contact.querySelectorAll("h2, p");
    revealOnScroll(head, {
      initial: { y: 14, blur: 5 },
      animate: { y: 14, blur: 5, duration: 850 },
      staggerMs: 90,
    });
    const cards = contact.querySelectorAll("div.bg-white\\/80, form.bg-white\\/80");
    revealOnScroll(cards, {
      initial: { y: 22, blur: 7, scale: 0.99 },
      animate: { y: 22, blur: 7, scale: 0.99, duration: 900 },
      staggerMs: 120,
    });
  }

  // Scroll fluide (avec correction si l'ID n'existe pas)
  const anchorFixMap = new Map([
    ["#About", "#a-propos"],
    ["#about", "#a-propos"],
  ]);

  document.addEventListener("click", (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;

    const rawHref = a.getAttribute("href");
    if (!rawHref || rawHref === "#") return;

    const href = anchorFixMap.get(rawHref) || rawHref;
    const target = document.querySelector(href);
    if (!target) return; // section absente: on ne bloque pas

    e.preventDefault();

    // Si menu mobile ouvert, on le ferme avant de scroller
    if (typeof closeMenu === "function" && isMenuOpen && isMenuOpen()) closeMenu();

    requestAnimationFrame(() => {
      const top =
        target.getBoundingClientRect().top + window.scrollY - navHeight() - 14;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  });

  // Mise en valeur du lien actif (sur les sections existantes)
  const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  const sections = ["#accueil", "#a-propos", "#Skills", "#Projects", "#Contact"]
    .map((sel) => document.querySelector(sel))
    .filter(Boolean);

  function setActiveLink(sectionId) {
    if (!navLinks.length) return;
    navLinks.forEach((link) => {
      link.style.color = "";
      link.style.fontWeight = "";
    });
    const link =
      navLinks.find((l) => l.getAttribute("href") === `#${sectionId}`) ||
      (sectionId === "a-propos"
        ? navLinks.find((l) => anchorFixMap.get(l.getAttribute("href")) === "#a-propos")
        : null);
    if (!link) return;
    link.style.color = "#4f46e5"; // indigo-600
    link.style.fontWeight = "600";
  }

  if (sections.length && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible || !visible.target || !visible.target.id) return;
        setActiveLink(visible.target.id);
      },
      { root: null, threshold: [0.25, 0.4, 0.6], rootMargin: "-15% 0px -65% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  } else if (sections.length) {
    // en mode réduit: on fixe un lien par défaut
    setActiveLink(sections[0].id);
  }

  // Petit “parallax” très subtil sur l'image À propos (si présente)
  if (!prefersReducedMotion && apropos) {
    const img = apropos.querySelector("img");
    if (img) {
      img.style.willChange = "transform";
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const r = apropos.getBoundingClientRect();
          const vh = window.innerHeight || 1;
          const progress = clamp((vh - r.top) / (vh + r.height), 0, 1);
          const y = (0.5 - progress) * 14; // px
          img.style.transform = `translate3d(0, ${y}px, 0)`;
          ticking = false;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }
})();