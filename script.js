// --- 0. IMMEDIATE READY STATE (PRELOADER REMOVED) ---
window.__preloaderDone = true;

// --- 0.5 GA4 CUSTOM EVENT HELPER (SAFE NO-OP IF BLOCKED) ---
function trackEvent(eventName, params) {
  if (typeof window.gtag === "function") {
    try {
      window.gtag("event", eventName, params || {});
    } catch (_) {
      // Ignore analytics errors to never impact UX
    }
  }
}

// --- 0.6 TOAST NOTIFICATION HELPER ---
let _toastEl = null;
let _toastTimer = null;
function showToast(message) {
  if (!message) return;
  if (!_toastEl) {
    _toastEl = document.createElement("div");
    _toastEl.className = "toast-banner";
    _toastEl.setAttribute("role", "status");
    _toastEl.setAttribute("aria-live", "polite");
    _toastEl.innerHTML =
      '<span class="toast-dot" aria-hidden="true"></span>' +
      '<span class="toast-msg"></span>' +
      '<span class="toast-progress" aria-hidden="true"></span>';
    document.body.appendChild(_toastEl);
  }
  const msgEl = _toastEl.querySelector(".toast-msg");
  if (msgEl) msgEl.textContent = message;
  _toastEl.classList.remove("is-counting");
  void _toastEl.offsetWidth;
  _toastEl.classList.add("is-visible", "is-counting");
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    if (_toastEl) _toastEl.classList.remove("is-visible", "is-counting");
  }, 2400);
}

// --- 1. DARK / LIGHT THEME TOGGLE ---
let currentLang = localStorage.getItem("lang") === "vi" ? "vi" : "en";
const themeBtn = document.getElementById('themeBtn');

const SUN_ICON_SVG =
  '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const MOON_ICON_SVG =
  '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

function syncThemeButtonLabel() {
  if (!themeBtn) return;
  const isLight = document.body.classList.contains('light-theme');
  const icon = isLight ? MOON_ICON_SVG : SUN_ICON_SVG;
  const label =
    currentLang === "vi"
      ? (isLight ? 'Tối' : 'Sáng')
      : (isLight ? 'Dark' : 'Light');
  themeBtn.innerHTML = `${icon}<span>${label}</span>`;
}

function syncThemeColorMeta(isLight) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isLight ? "#f5f7fa" : "#0b0d14");
  }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
}
syncThemeColorMeta(savedTheme === 'light');
syncThemeButtonLabel();

if (themeBtn) {
  themeBtn.addEventListener('click', (e) => {
    const applyThemeChange = () => {
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');

      syncThemeColorMeta(isLight);
      syncThemeButtonLabel();
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      showToast(
        currentLang === "vi"
          ? isLight ? "Đã bật Giao diện Sáng" : "Đã bật Giao diện Tối"
          : isLight ? "Switched to Light Theme" : "Switched to Dark Theme"
      );
      trackEvent("toggle_theme", { theme: isLight ? "light" : "dark" });
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition !== "function" || reducedMotion) {
      applyThemeChange();
      return;
    }

    const rect = themeBtn.getBoundingClientRect();
    const x = e.clientX > 0 ? e.clientX : rect.left + rect.width / 2;
    const y = e.clientY > 0 ? e.clientY : rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    document.documentElement.classList.add("is-theme-transitioning");
    const transition = document.startViewTransition(applyThemeChange);

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 480,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      document.documentElement.classList.remove("is-theme-transitioning");
    });
  });
}

// --- 2. COPY EMAIL HELPER ---
function copyEmail(triggerEl) {
  const email = "aominhtam@gmail.com";
  const location =
    triggerEl && triggerEl.classList && triggerEl.classList.contains("contact-card")
      ? "contact_grid"
      : "hero";
  trackEvent("click_contact", { method: "copy_email", location });

  function showCopiedFeedback() {
    showToast(
      currentLang === "vi"
        ? `Đã sao chép email: ${email}`
        : `Copied email: ${email}`
    );

    if (triggerEl && triggerEl.classList && triggerEl.classList.contains("contact-card")) {
      const sub = triggerEl.querySelector(".contact-card-sub");
      if (sub) {
        const original = sub.innerHTML;
        sub.textContent = currentLang === "vi" ? "Đã sao chép" : "Copied";
        triggerEl.classList.add("is-copied");
        clearTimeout(triggerEl._copyTimer);
        triggerEl._copyTimer = setTimeout(() => {
          sub.innerHTML = original;
          triggerEl.classList.remove("is-copied");
        }, 2200);
      }
      return;
    }

    if (triggerEl && triggerEl.tagName === "BUTTON") {
      const labelEl = triggerEl.querySelector(".i18n-text");
      if (labelEl) {
        const original = labelEl.textContent;
        labelEl.textContent = currentLang === "vi" ? "Đã chép email" : "Email copied";
        triggerEl.classList.add("is-copied");
        clearTimeout(triggerEl._copyTimer);
        triggerEl._copyTimer = setTimeout(() => {
          labelEl.textContent = original;
          triggerEl.classList.remove("is-copied");
        }, 2200);
        return;
      }
      const original = triggerEl.innerHTML;
      triggerEl.textContent = currentLang === "vi" ? "Đã chép email" : "Email copied";
      clearTimeout(triggerEl._copyTimer);
      triggerEl._copyTimer = setTimeout(() => {
        triggerEl.innerHTML = original;
      }, 2200);
      return;
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(showCopiedFeedback).catch(() => {
      alert("Copy email manually: " + email);
    });
  } else {
    alert("Copy email manually: " + email);
  }
}

// --- 3. SCROLLSPY: HIGHLIGHT ACTIVE NAV LINK & SYNC URL HASH ON SCROLL ---
const sections = document.querySelectorAll("section[id]");
const navLinksList = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");
let navIndicator = null;

if (navLinksList && navLinks.length) {
  navIndicator = document.createElement("span");
  navIndicator.className = "nav-indicator";
  navIndicator.setAttribute("aria-hidden", "true");
  navLinksList.appendChild(navIndicator);
}

function updateNavIndicator() {
  if (!navIndicator || !navLinksList) return;
  const activeLink = navLinksList.querySelector("a.active");
  if (!activeLink || window.innerWidth <= 900) {
    navIndicator.classList.remove("is-ready");
    return;
  }
  const width = activeLink.offsetWidth;
  const left = activeLink.offsetLeft;
  if (width <= 0) return;
  navIndicator.style.width = `${width}px`;
  navIndicator.style.transform = `translateX(${left}px)`;
  navIndicator.classList.add("is-ready");
}

window.__updateNavIndicator = updateNavIndicator;
window.addEventListener("resize", updateNavIndicator, { passive: true });
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(updateNavIndicator).catch(() => {});
}

function syncUrlHash(sectionId) {
  if (!window.history || typeof window.history.replaceState !== "function") return;
  let pathname = window.location.pathname || "/";
  if (window.location.protocol !== "file:" && pathname.endsWith("/index.html")) {
    pathname = pathname.slice(0, -"index.html".length) || "/";
  }
  const targetHash = sectionId ? `#${sectionId}` : "";
  const hasTrailingEmptyHash = targetHash === "" && window.location.href.endsWith("#");
  const needsCleanPath = window.location.pathname !== pathname;
  if (window.location.hash === targetHash && !hasTrailingEmptyHash && !needsCleanPath) return;
  try {
    const cleanBase = `${pathname}${window.location.search}`;
    window.history.replaceState(null, "", targetHash ? `${cleanBase}${targetHash}` : cleanBase);
  } catch (_) {
    // Ignore history errors on restricted protocols (e.g. file://)
  }
}

// On HTTP/HTTPS, clean "../index.html" links on subpages to "../" so URLs never show /index.html#...
if (window.location.protocol !== "file:") {
  document.querySelectorAll('a[href^="../index.html"]').forEach((anchor) => {
    const raw = anchor.getAttribute("href") || "";
    anchor.setAttribute("href", raw.replace(/^\.\.\/index\.html/, "../"));
  });
}

function setActiveNav(sectionId, options) {
  const syncUrl = Boolean(options && options.syncUrl);
  if (navLinks.length) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
    });
    updateNavIndicator();
  }
  if (syncUrl) {
    const hashId = options && "hashId" in options ? options.hashId : sectionId;
    syncUrlHash(hashId);
  }
}

function updateScrollSpy(options) {
  if (!sections.length || !navLinks.length) return;
  const syncUrl = Boolean(options && options.syncUrl);
  const scrollY = window.scrollY || window.pageYOffset;
  const firstSectionTop = sections[0].offsetTop - 140;
  const atBottom =
    window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

  if (scrollY < firstSectionTop) {
    setActiveNav("", { syncUrl, hashId: "" });
    return;
  }

  if (atBottom) {
    const lastId = sections[sections.length - 1].getAttribute("id");
    if (lastId) setActiveNav(lastId, { syncUrl });
    return;
  }

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 140;
    const sectionId = current.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      setActiveNav(sectionId, { syncUrl });
    }
  });
}

window.addEventListener("scroll", () => updateScrollSpy({ syncUrl: true }), { passive: true });
window.addEventListener("load", () => updateScrollSpy({ syncUrl: true }));
updateScrollSpy({ syncUrl: false });

// Reset active nav and clear URL hash when clicking navbar logo at top
const navLogo = document.querySelector(".navbar .logo");
if (navLogo && navLogo.getAttribute("href") === "#") {
  navLogo.addEventListener("click", (e) => {
    e.preventDefault();
    setActiveNav("", { syncUrl: true, hashId: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// --- 4. PROJECT CATEGORY FILTER TABS, PAGINATION & HERO SHORTCUTS ---
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const heroFilterTriggers = document.querySelectorAll("[data-hero-filter]");
const projectPagination = document.getElementById("project-pagination");

const PROJECTS_PER_PAGE = 4;
let currentFilter = "all";
let currentProjectPage = 1;
let activeSkillMatchedSet = null;

function renderProjectPagination(totalItems) {
  if (!projectPagination) return;
  const totalPages = Math.ceil(totalItems / PROJECTS_PER_PAGE);
  if (totalPages <= 1) {
    projectPagination.innerHTML = "";
    return;
  }

  const pagesHtml = Array.from({ length: totalPages }, (_, idx) => {
    const page = idx + 1;
    const isActive = page === currentProjectPage;
    return `<button type="button" class="cert-page-btn${isActive ? " active" : ""}" data-page="${page}" aria-current="${isActive ? "page" : "false"}">${page}</button>`;
  }).join("");

  const prevLabel = currentLang === "vi" ? "&#8592; Trước" : "&#8592; Prev";
  const nextLabel = currentLang === "vi" ? "Tiếp &#8594;" : "Next &#8594;";

  projectPagination.innerHTML = `
    <button type="button" class="cert-page-btn" data-page="${currentProjectPage - 1}" ${currentProjectPage === 1 ? "disabled" : ""}>${prevLabel}</button>
    ${pagesHtml}
    <button type="button" class="cert-page-btn" data-page="${currentProjectPage + 1}" ${currentProjectPage === totalPages ? "disabled" : ""}>${nextLabel}</button>
  `;
}

function renderProjectsVisibility(animateTransition) {
  if (!filterBtns.length || !projectCards.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const useFlip = Boolean(animateTransition && !reducedMotion);
  const firstRects = new Map();
  if (useFlip) {
    projectCards.forEach((card) => {
      if (!card.classList.contains("is-hidden")) {
        const rect = card.getBoundingClientRect();
        firstRects.set(card, { top: rect.top, left: rect.left });
      }
    });
  }

  const hasSkillFilter = activeSkillMatchedSet instanceof Set;

  filterBtns.forEach((btn) => {
    const isMatch = !hasSkillFilter && btn.getAttribute("data-filter") === currentFilter;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
  });

  const matchingCards = Array.from(projectCards).filter((card) => {
    if (hasSkillFilter) return activeSkillMatchedSet.has(card);
    if (currentFilter === "all") return true;
    const categories = (card.getAttribute("data-categories") || "").split(/\s+/);
    return categories.includes(currentFilter);
  });

  const totalPages = Math.max(1, Math.ceil(matchingCards.length / PROJECTS_PER_PAGE));
  if (currentProjectPage > totalPages) currentProjectPage = 1;

  const start = (currentProjectPage - 1) * PROJECTS_PER_PAGE;
  const pageCards = new Set(matchingCards.slice(start, start + PROJECTS_PER_PAGE));

  let visibleIndex = 0;
  const newlyShown = [];
  const stayedVisible = [];

  projectCards.forEach((card) => {
    const shouldShow = pageCards.has(card);

    const wasVisible = firstRects.has(card);
    card.classList.toggle("is-hidden", !shouldShow);
    if (!shouldShow) {
      card.classList.remove("is-flipped");
    }

    if (shouldShow && animateTransition) {
      card.classList.remove("reveal-item", "is-revealed", "reveal-done");
    }

    if (shouldShow && useFlip) {
      card.classList.remove("is-filter-enter");
      if (wasVisible) {
        stayedVisible.push(card);
      } else {
        newlyShown.push({ card, index: visibleIndex });
      }
      visibleIndex += 1;
    } else if (!shouldShow) {
      card.classList.remove("is-filter-enter");
    }
  });

  if (useFlip) {
    // FLIP Play for cards that remained visible and shifted position
    stayedVisible.forEach((card) => {
      const firstPos = firstRects.get(card);
      const lastRect = card.getBoundingClientRect();
      const dx = firstPos.left - lastRect.left;
      const dy = firstPos.top - lastRect.top;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        card.style.transition = "none";
        card.style.transform = `translate(${dx}px, ${dy}px)`;
        void card.offsetWidth;
        card.style.transition = "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
        card.style.transform = "translate(0, 0)";
        setTimeout(() => {
          card.style.transition = "";
          card.style.transform = "";
        }, 400);
      }
    });

    // Smooth enter for newly revealed cards
    newlyShown.forEach(({ card, index }) => {
      void card.offsetWidth;
      card.style.setProperty("--filter-delay", `${Math.min(index * 45, 270)}ms`);
      card.classList.add("is-filter-enter");
    });
  }

  renderProjectPagination(matchingCards.length);
}

function applyProjectFilter(selectedFilter) {
  if (typeof window.__clearSkillCrossFilter === "function") {
    window.__clearSkillCrossFilter();
  }
  currentFilter = selectedFilter || "all";
  currentProjectPage = 1;
  renderProjectsVisibility(true);
  if (typeof updateScrollProgress === "function") updateScrollProgress();
}

if (filterBtns.length && projectCards.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter") || "all";
      applyProjectFilter(selected);
      trackEvent("filter_projects", { track: selected, source: "tab" });
    });
  });

  heroFilterTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const selected = trigger.getAttribute("data-hero-filter") || "all";
      applyProjectFilter(selected);
      trackEvent("filter_projects", { track: selected, source: "hero" });
    });
  });

  if (projectPagination) {
    projectPagination.addEventListener("click", (e) => {
      const btn = e.target.closest(".cert-page-btn");
      if (!btn || btn.disabled) return;
      const nextPage = Number(btn.dataset.page);
      if (!Number.isFinite(nextPage) || nextPage < 1) return;
      currentProjectPage = nextPage;
      renderProjectsVisibility(true);
      if (typeof updateScrollProgress === "function") updateScrollProgress();
      trackEvent("paginate_projects", {
        filter: activeSkillMatchedSet ? "skill" : currentFilter,
        page: currentProjectPage,
      });
    });
  }

  renderProjectsVisibility(false);
}

// --- 5. SCROLL READING PROGRESS BAR (ALL PAGES) ---
let updateScrollProgress = function () {};
(function initScrollProgress() {
  if (document.getElementById("scrollProgressBar")) return;

  const track = document.createElement("div");
  track.className = "scroll-progress-track";
  track.setAttribute("aria-hidden", "true");

  const bar = document.createElement("div");
  bar.id = "scrollProgressBar";
  bar.className = "scroll-progress-bar";
  track.appendChild(bar);
  document.body.prepend(track);

  updateScrollProgress = function () {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct =
      scrollable > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollable) * 100)) : 0;
    bar.style.width = `${pct.toFixed(2)}%`;
    const backBtn = document.getElementById("backToTopBtn");
    if (backBtn) {
      backBtn.style.setProperty("--scroll-pct", `${pct.toFixed(1)}%`);
    }
  };

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  updateScrollProgress();
})();

// --- 6. BACK TO TOP FLOATING BUTTON (ALL PAGES) ---
(function initBackToTop() {
  if (document.getElementById("backToTopBtn")) return;
  const btn = document.createElement("button");
  btn.id = "backToTopBtn";
  btn.className = "back-to-top";
  btn.type = "button";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = "&uarr; Top";
  document.body.appendChild(btn);

  function updateVisibility() {
    if (window.scrollY > 360) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  btn.addEventListener("click", () => {
    setActiveNav("", { syncUrl: true, hashId: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

// --- 7. MOBILE HAMBURGER MENU (ALL PAGES) ---
(function initMobileNav() {
  const navbar = document.querySelector(".navbar");
  const navActions = document.querySelector(".nav-actions");
  const navMenu = document.querySelector(".nav-links");
  if (!navbar || !navActions || !navMenu || document.getElementById("mobileMenuBtn")) return;

  const MENU_ICON_SVG =
    '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>';
  const CLOSE_ICON_SVG =
    '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  const menuBtn = document.createElement("button");
  menuBtn.id = "mobileMenuBtn";
  menuBtn.className = "nav-menu-btn";
  menuBtn.type = "button";
  menuBtn.setAttribute("aria-label", "Toggle navigation menu");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.innerHTML = MENU_ICON_SVG;
  navActions.appendChild(menuBtn);

  function closeMenu() {
    navbar.classList.remove("is-mobile-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.innerHTML = MENU_ICON_SVG;
  }

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navbar.classList.toggle("is-mobile-open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuBtn.innerHTML = isOpen ? CLOSE_ICON_SVG : MENU_ICON_SVG;
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (e) => {
    if (navbar.classList.contains("is-mobile-open") && !navbar.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
})();

// --- 8. IN-PAGE IMAGE LIGHTBOX GALLERY (DIAGRAMS & CHARTS) ---
(function initImageLightbox() {
  const targets = document.querySelectorAll(".detail-figure img, .evidence-card img");
  if (!targets.length) return;

  const galleryItems = Array.from(targets).map((img) => {
    const parentLink = img.closest("a");
    return {
      img,
      clickable: parentLink || img,
      src: parentLink ? parentLink.getAttribute("href") : img.src,
      alt: img.alt || "Expanded figure",
      getCaption: () => {
        const fig = img.closest(".detail-figure");
        const ev = img.closest(".evidence-card");
        if (fig && fig.querySelector("figcaption")) {
          return fig.querySelector("figcaption").textContent.trim();
        }
        if (ev && ev.querySelector(".evidence-caption")) {
          return ev.querySelector(".evidence-caption").textContent.trim();
        }
        return img.alt || "";
      },
    };
  });

  const backdrop = document.createElement("div");
  backdrop.id = "imageLightbox";
  backdrop.className = "lightbox-backdrop";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close image preview">&times;</button>
    <button type="button" class="lightbox-nav lightbox-nav--prev" aria-label="Previous image">&lsaquo;</button>
    <button type="button" class="lightbox-nav lightbox-nav--next" aria-label="Next image">&rsaquo;</button>
    <div class="lightbox-dialog">
      <img class="lightbox-img" src="" alt="" />
      <div class="lightbox-bar">
        <span class="lightbox-caption"></span>
        <span class="lightbox-meta-right">
          <span class="lightbox-counter"></span>
          <a class="lightbox-open-raw" href="#" target="_blank" rel="noopener noreferrer">Open Full Size ↗</a>
        </span>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const lbImg = backdrop.querySelector(".lightbox-img");
  const lbCaption = backdrop.querySelector(".lightbox-caption");
  const lbCounter = backdrop.querySelector(".lightbox-counter");
  const lbRaw = backdrop.querySelector(".lightbox-open-raw");
  const lbClose = backdrop.querySelector(".lightbox-close");
  const lbPrev = backdrop.querySelector(".lightbox-nav--prev");
  const lbNext = backdrop.querySelector(".lightbox-nav--next");
  const lbDialog = backdrop.querySelector(".lightbox-dialog");

  let activeIndex = 0;
  let touchStartX = null;

  if (galleryItems.length <= 1) {
    lbPrev.style.display = "none";
    lbNext.style.display = "none";
    lbCounter.style.display = "none";
  }

  function renderSlide(index) {
    const total = galleryItems.length;
    activeIndex = ((index % total) + total) % total;
    const item = galleryItems[activeIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.getCaption();
    lbRaw.href = item.src;
    if (total > 1) {
      lbCounter.textContent = `${activeIndex + 1} / ${total}`;
    }
  }

  function openLightbox(index) {
    renderSlide(index);
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    trackEvent("open_lightbox", { image_src: galleryItems[activeIndex].src || "" });
  }

  function closeLightbox() {
    if (!backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryItems.forEach((item, idx) => {
    item.clickable.addEventListener("click", (e) => {
      e.preventDefault();
      openLightbox(idx);
    });
  });

  lbPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    renderSlide(activeIndex - 1);
  });
  lbNext.addEventListener("click", (e) => {
    e.stopPropagation();
    renderSlide(activeIndex + 1);
  });

  lbDialog.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
      }
    },
    { passive: true }
  );

  lbDialog.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (galleryItems.length > 1 && Math.abs(dx) > 45) {
        renderSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    },
    { passive: true }
  );

  lbClose.addEventListener("click", closeLightbox);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!backdrop.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (galleryItems.length > 1 && e.key === "ArrowLeft") renderSlide(activeIndex - 1);
    else if (galleryItems.length > 1 && e.key === "ArrowRight") renderSlide(activeIndex + 1);
  });
})();

// --- 9. GA4 CUSTOM EVENT TRACKING (CASE STUDIES & CONTACT LINKS) ---
(function initAnalyticsTracking() {
  function extractSlug(anchor) {
    const explicit = anchor.getAttribute("data-case-slug");
    if (explicit) return explicit;
    const href = anchor.getAttribute("href") || "";
    const match = href.match(/([^/]+)\.html$/i);
    return match ? match[1] : href;
  }

  function detectLinkLocation(el) {
    if (el.closest(".contact-grid")) return "contact_grid";
    if (el.closest(".hero")) return "hero";
    if (el.closest(".project-card")) return "project_card";
    if (el.closest(".detail-card")) return "case_study";
    if (el.closest("#certifications")) return "credentials";
    return "other";
  }

  document.addEventListener("click", (e) => {
    const anchor = e.target.closest("a");
    if (!anchor) return;

    // Case study navigation clicks (thumbnails, card buttons, prev/next bar)
    if (anchor.classList.contains("project-thumb")) {
      trackEvent("open_case_study", {
        project_slug: extractSlug(anchor),
        source: "card_thumb",
      });
      return;
    }

    if (anchor.classList.contains("case-nav-link")) {
      trackEvent("open_case_study", {
        project_slug: extractSlug(anchor),
        source: anchor.classList.contains("case-nav-link--prev") ? "prev_nav" : "next_nav",
      });
      return;
    }

    const href = anchor.getAttribute("href") || "";
    if (href.startsWith("projects/") && href.endsWith(".html")) {
      trackEvent("open_case_study", {
        project_slug: extractSlug(anchor),
        source: "card_btn",
      });
      return;
    }

    if (href.endsWith(".pdf")) {
      trackEvent("open_resume", { location: detectLinkLocation(anchor) });
      return;
    }

    // Contact & outbound profile clicks
    if (href.startsWith("mailto:")) {
      trackEvent("click_contact", {
        method: "send_email",
        location: detectLinkLocation(anchor),
      });
    } else if (href.includes("cal.com")) {
      trackEvent("click_contact", {
        method: "cal_com",
        location: detectLinkLocation(anchor),
      });
    } else if (href.includes("linkedin.com")) {
      trackEvent("click_contact", {
        method: "linkedin",
        location: detectLinkLocation(anchor),
      });
    } else if (href.includes("github.com/AOMINHTAM")) {
      trackEvent("click_contact", {
        method: "github",
        location: detectLinkLocation(anchor),
      });
    } else if (href.includes("facebook.com")) {
      trackEvent("click_contact", {
        method: "community_share",
        location: detectLinkLocation(anchor),
      });
    }
  });
})();

// --- 10. CAREER ROADMAP 3D FLIP CARDS (TOUCH & KEYBOARD) ---
(function initRoadmapFlipCards() {
  const cards = document.querySelectorAll(".flip-card");
  if (!cards.length) return;

  const hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)");

  function toggleCard(card) {
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
  }

  cards.forEach((card) => {
    const EDGE_MARGIN = 22;

    card.addEventListener("pointermove", (e) => {
      if (!hoverCapable.matches || card.classList.contains("is-flipped")) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (
        x >= EDGE_MARGIN &&
        x <= rect.width - EDGE_MARGIN &&
        y >= EDGE_MARGIN &&
        y <= rect.height - EDGE_MARGIN
      ) {
        card.classList.add("is-flipped");
        card.setAttribute("aria-pressed", "true");
      }
    });

    card.addEventListener("pointerleave", () => {
      if (!hoverCapable.matches) return;
      card.classList.remove("is-flipped");
      card.setAttribute("aria-pressed", "false");
    });

    card.addEventListener("click", () => {
      if (!hoverCapable.matches) {
        toggleCard(card);
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard(card);
      }
    });
  });
})();

// --- 10.5 PROJECT 3D FLIP CARDS (TOUCH, CLOSE BUTTON & KEYBOARD) ---
(function initProjectFlipCards() {
  const cards = document.querySelectorAll(".project-flip-card");
  if (!cards.length) return;

  const hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)");

  function closeCard(card) {
    card.classList.remove("is-flipped");
    if (document.activeElement && card.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  }

  cards.forEach((card) => {
    const EDGE_MARGIN = 22;
    let closedManually = false;

    const closeBtn = card.querySelector(".project-flip-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closedManually = true;
        closeCard(card);
      });
    }

    card.addEventListener("pointermove", (e) => {
      if (!hoverCapable.matches || closedManually || card.classList.contains("is-flipped")) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (
        x >= EDGE_MARGIN &&
        x <= rect.width - EDGE_MARGIN &&
        y >= EDGE_MARGIN &&
        y <= rect.height - EDGE_MARGIN
      ) {
        cards.forEach((other) => {
          if (other !== card) other.classList.remove("is-flipped");
        });
        card.classList.add("is-flipped");
      }
    });

    card.addEventListener("pointerleave", () => {
      closedManually = false;
      if (!hoverCapable.matches) return;
      closeCard(card);
    });

    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      if (!hoverCapable.matches) {
        const willFlip = !card.classList.contains("is-flipped");
        cards.forEach((other) => {
          if (other !== card) other.classList.remove("is-flipped");
        });
        card.classList.toggle("is-flipped", willFlip);
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.target !== card) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("is-flipped");
      } else if (e.key === "Escape") {
        closeCard(card);
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (hoverCapable.matches) return;
    if (!e.target.closest(".project-flip-card")) {
      cards.forEach((card) => card.classList.remove("is-flipped"));
    }
  });
})();

// --- 11. BILINGUAL I18N (EN / VI) ENGINE ---
(function initBilingualI18n() {
  const navActions = document.querySelector(".nav-actions");
  if (!navActions || document.getElementById("langBtn")) return;

  const langBtn = document.createElement("button");
  langBtn.id = "langBtn";
  langBtn.className = "lang-toggle";
  langBtn.type = "button";
  langBtn.setAttribute("aria-label", "Switch language between English and Vietnamese");
  navActions.insertBefore(langBtn, navActions.firstChild);

  const path = (window.location.pathname || "").replace(/\\/g, "/");
  const isNotFound = Boolean(document.querySelector(".not-found-card"));
  const projMatch = !isNotFound && path.match(/\/projects\/([^/]+?)\.html$/i);
  const pageId = isNotFound ? "notfound" : projMatch ? projMatch[1] : "home";
  const i18nBase = isNotFound
    ? window.location.protocol === "file:" ? "i18n" : "/i18n"
    : projMatch
      ? "../i18n"
      : "i18n";
  const pageScriptPath = isNotFound
    ? `${i18nBase}/common.js`
    : projMatch
      ? `${i18nBase}/projects/${pageId}.js`
      : `${i18nBase}/${pageId}.js`;

  const SELECTORS = [
    "nav .nav-links a",
    ".status-badge span:last-child",
    ".sub-headline",
    ".hero-title",
    ".hero-role",
    ".hero-tagline",
    ".hero-desc",
    ".i18n-text",
    ".cta-row a",
    ".cta-row button",
    ".resume-link-text",
    ".location-tag",
    ".avatar-caption",
    "h1", "h2", "h3", "h3 a", "h4",
    ".section-title",
    ".section-lead",
    ".card-body p",
    ".timeline-date",
    ".timeline-role",
    ".timeline-desc",
    ".exp-tab-label",
    ".exp-org",
    ".exp-role",
    ".exp-badge-current",
    ".exp-date span",
    ".exp-desc",
    ".pipeline-pulse-title",
    ".pipeline-pulse-link",
    ".skill-card .card-sub",
    ".skill-tier-label",
    ".skill-applied",
    ".filter-btn",
    ".project-badge",
    ".project-hook",
    ".project-metric-label",
    ".project-flip-hint",
    ".project-card .project-desc",
    ".project-card .project-bullets li",
    ".project-card .project-highlights li",
    ".project-card .project-links a",
    ".project-thumb-caption span",
    ".project-card .project-actions a",
    ".cert-status",
    ".cert-issuer",
    ".cert-action a",
    ".roadmap-horizon",
    ".roadmap-years",
    ".flip-year-display",
    ".flip-front-tag",
    ".flip-hint",
    ".roadmap-list li",
    ".contact-sub",
    ".contact-cta a",
    ".contact-card-title",
    ".contact-card-sub",
    ".footer-updated",
    "footer p:last-child",
    ".back-link",
    ".detail-meta span",
    ".scope-item",
    ".detail-block > p",
    ".detail-block > ul li",
    ".detail-block > ol li",
    ".method-box p",
    ".method-box li",
    ".callout p",
    ".callout li",
    ".hypothesis-note",
    "figcaption",
    ".evidence-caption",
    ".detail-card .project-actions a",
    ".case-nav-dir",
    ".case-nav-title",
    ".not-found-badge",
    ".not-found-desc",
    "table:not(.profile-sql-table) th",
    "table:not(.profile-sql-table) td",
    ".sim-eyebrow",
    ".sim-controls button",
    ".sim-node span",
    ".lineage-hint",
    ".lineage-col-label",
    ".lineage-node--gold span",
    ".compare-badge",
    ".compare-list li",
    ".finops-bar-label",
    ".finops-alert",
    ".finops-disclaimer",
    ".funnel-control-head label",
    ".funnel-range-scale span",
    ".funnel-assumption-label",
    ".funnel-sku-title",
    ".funnel-step-meta span",
    ".funnel-out-label",
  ];

  const _tmpl = document.createElement("template");
  function canonHtml(raw) {
    _tmpl.innerHTML = raw;
    return _tmpl.innerHTML.replace(/\s+/g, " ").trim();
  }

  const originalEn = new WeakMap();
  const originalTitle = document.title;
  const loadedScripts = new Set();

  function loadScript(src) {
    if (loadedScripts.has(src)) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = () => {
        loadedScripts.add(src);
        resolve();
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function collectTargets() {
    const set = new Set();
    SELECTORS.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.closest("svg")) return;
        if (el.querySelector(".i18n-text, .resume-link-text, .hero-role")) return;
        if (el.tagName === "H3" && el.children.length === 1 && el.children[0].tagName === "A") {
          return;
        }
        set.add(el);
      });
    });
    return Array.from(set).filter(
      (el) => !Array.from(set).some((other) => other !== el && other.contains(el))
    );
  }

  function renderLangButton(lang) {
    langBtn.innerHTML =
      `<span class="lang-opt ${lang === "en" ? "is-active" : ""}">EN</span>` +
      `<span class="lang-sep">/</span>` +
      `<span class="lang-opt ${lang === "vi" ? "is-active" : ""}">VI</span>`;
    langBtn.setAttribute("aria-pressed", String(lang === "vi"));
  }

  function syncExtraDynamicText(lang) {
    syncThemeButtonLabel();
    if (typeof renderProjectsVisibility === "function") {
      renderProjectsVisibility();
    }
    const backBtn = document.getElementById("backToTopBtn");
    if (backBtn) {
      backBtn.innerHTML = lang === "vi" ? "&uarr; Lên đầu" : "&uarr; Top";
      backBtn.setAttribute("aria-label", lang === "vi" ? "Lên đầu trang" : "Back to top");
    }
    const lbRaw = document.querySelector(".lightbox-open-raw");
    if (lbRaw) {
      lbRaw.textContent = lang === "vi" ? "Mở ảnh gốc ↗" : "Open Full Size ↗";
    }
    if (typeof window.__refreshCertBadge === "function") {
      window.__refreshCertBadge();
    }
    if (typeof window.__refreshAboutQuery === "function") {
      window.__refreshAboutQuery();
    }
  }

  async function applyLanguage(lang, isUserAction) {
    currentLang = lang === "vi" ? "vi" : "en";
    localStorage.setItem("lang", currentLang);
    document.documentElement.lang = currentLang;
    renderLangButton(currentLang);

    const targets = collectTargets();
    targets.forEach((el) => {
      if (!originalEn.has(el)) {
        originalEn.set(el, el.innerHTML);
      }
    });

    if (currentLang === "vi") {
      try {
        await Promise.all([
          loadScript(`${i18nBase}/common.js`),
          loadScript(pageScriptPath),
        ]);
      } catch (_) {
        currentLang = "en";
        localStorage.setItem("lang", "en");
        document.documentElement.lang = "en";
        renderLangButton("en");
        return;
      }

      const store = window.__I18N_VI__ || {};
      const merged = Object.assign({}, store.common || {}, store[pageId] || {});
      const map = new Map();
      Object.keys(merged).forEach((k) => {
        map.set(canonHtml(k), merged[k]);
      });

      const titles = store.titles || {};
      if (titles[pageId]) {
        document.title = titles[pageId];
      }

      if (typeof window.__cancelTextAnimations === "function") {
        window.__cancelTextAnimations();
      }

      targets.forEach((el) => {
        const orig = originalEn.get(el);
        const tr = map.get(canonHtml(orig));
        if (tr !== undefined) {
          el.innerHTML = tr;
        }
      });
    } else {
      if (typeof window.__cancelTextAnimations === "function") {
        window.__cancelTextAnimations();
      }

      document.title = originalTitle;
      targets.forEach((el) => {
        const orig = originalEn.get(el);
        if (orig !== undefined) {
          el.innerHTML = orig;
        }
      });
    }

    syncExtraDynamicText(currentLang);
    if (typeof window.__updateNavIndicator === "function") {
      window.__updateNavIndicator();
    }
    if (typeof window.__refreshPipelineBar === "function") {
      window.__refreshPipelineBar();
    }
    if (typeof window.__refreshCaseStudyMeta === "function") {
      window.__refreshCaseStudyMeta();
    }
    if (typeof window.__refreshAwsWidgets === "function") {
      window.__refreshAwsWidgets();
    }
    if (typeof window.__refreshGlobalWidgets === "function") {
      window.__refreshGlobalWidgets();
    }
    if (typeof window.__refreshFunnelWidget === "function") {
      window.__refreshFunnelWidget();
    }
    if (typeof updateScrollProgress === "function") updateScrollProgress();
    if (isUserAction) {
      showToast(currentLang === "vi" ? "Đã chuyển sang Tiếng Việt" : "Switched to English");
      trackEvent("switch_language", { language: currentLang, page: pageId });
    }
  }

  langBtn.addEventListener("click", () => {
    const next = currentLang === "vi" ? "en" : "vi";
    applyLanguage(next, true);
  });

  // Cache pristine English HTML synchronously before any text animations mutate DOM
  collectTargets().forEach((el) => {
    if (!originalEn.has(el)) {
      originalEn.set(el, el.innerHTML);
    }
  });

  renderLangButton(currentLang);
  window.__i18nReadyPromise =
    currentLang === "vi" ? applyLanguage("vi", false) : Promise.resolve();
})();

// --- 13. SUBTLE SCROLL REVEAL STAGGER ---
(function initAmbientMotion() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCaseStudy = Boolean(document.querySelector(".detail-header"));

  if (isCaseStudy) {
    document.body.classList.add("is-case-study");
  }

  // Subtle staggered scroll reveal for homepage & case study blocks
  const hasHomeSections = document.querySelectorAll("section[id]").length > 0;
  if ((!hasHomeSections && !isCaseStudy) || reducedMotion || typeof IntersectionObserver !== "function") {
    return;
  }

  document.documentElement.classList.add("js-anim");

  const revealGroups = hasHomeSections
    ? [
        { selector: "#about .card-body", step: 0 },
        { selector: "#experience .timeline-item", step: 50 },
        { selector: "#architecture .pipeline-pulse-card", step: 0 },
        { selector: "#architecture .skill-card", step: 45 },
        { selector: "#projects .project-card:not(.is-hidden)", step: 45 },
        { selector: "#certifications .cert-card", step: 45 },
        { selector: "#roadmap .flip-card", step: 45 },
        { selector: "#contact .contact-card", step: 45 },
      ]
    : [
        { selector: ".detail-header .detail-meta span", step: 40 },
        { selector: ".detail-card .detail-block", step: 0 },
        { selector: ".scope-box .scope-item", step: 45 },
        { selector: ".evidence-grid .evidence-card", step: 50 },
        { selector: ".case-nav .case-nav-link", step: 50 },
      ];

  const targets = [];
  revealGroups.forEach((group) => {
    document.querySelectorAll(group.selector).forEach((el, idx) => {
      const delay = Math.min(idx * group.step, 180);
      el.classList.add("reveal-item");
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.dataset.revealDelay = String(delay);
      targets.push(el);
    });
  });

  if (!targets.length) return;

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        revealObserver.unobserve(el);
        el.classList.add("is-revealed");
        const delay = Number(el.dataset.revealDelay || "0");
        setTimeout(() => {
          el.classList.add("reveal-done");
        }, delay + 400);
      });
    },
    { threshold: isCaseStudy ? 0.01 : 0.08, rootMargin: "0px 0px -16px 0px" }
  );

  targets.forEach((el) => revealObserver.observe(el));
})();

// --- 14. INTERACTIVE ELT PIPELINE NODES (HOMEPAGE) ---
(function initInteractivePipeline() {
  const nodes = document.querySelectorAll(".pipeline-node[data-pipeline-node]");
  const bar = document.getElementById("pipelineDetailBar");
  if (!nodes.length || !bar) return;

  const SPECS = {
    s3: {
      stage: "01 Ingest",
      en: "Amazon S3: Versioned <code>raw/</code> landing zone fires <code>s3:ObjectCreated:*</code> events with zero polling.",
      vi: "Amazon S3: Vùng lưu trữ <code>raw/</code> có Versioning tự phát sự kiện <code>s3:ObjectCreated:*</code> không cần cron quét.",
    },
    sqs: {
      stage: "02 Queue",
      en: "SQS + DLQ: <code>20s</code> Long Polling, <code>VisibilityTimeout=900s</code>, <code>maxReceiveCount=3</code> + CloudWatch/SNS alarm.",
      vi: "SQS + DLQ: Long Polling <code>20s</code>, <code>VisibilityTimeout=900s</code>, <code>maxReceiveCount=3</code> kèm cảnh báo CloudWatch/SNS.",
    },
    airflow: {
      stage: "03 Trigger",
      en: "Airflow 3 (AssetWatcher): Event-driven DAG trigger yields <strong>0 empty runs</strong> and <strong>$0</strong> idle compute.",
      vi: "Airflow 3 (AssetWatcher): Kích hoạt DAG theo sự kiện đạt <strong>0 lần chạy rỗng</strong> và <strong>$0</strong> chi phí chờ.",
    },
    redshift: {
      stage: "04 Load",
      en: "Redshift Serverless: Two-phase <code>TEMP TABLE</code> swap + CSV header guard + <code>ops.pipeline_ingestion_audit</code> Safe ACK.",
      vi: "Redshift Serverless: Swap <code>TEMP TABLE</code> hai pha + kiểm tra header CSV + Safe ACK ghi nhận tại <code>ops.pipeline_ingestion_audit</code>.",
    },
    dbt: {
      stage: "05 Model",
      en: "dbt Core + MetricFlow: Builds a 2-Fact/3-Dim Star Schema, <strong>36 governed metrics</strong> &amp; runs <strong>161 tests</strong>.",
      vi: "dbt Core + MetricFlow: Dựng Star Schema 2-Fact/3-Dim, <strong>36 chỉ số chuẩn hóa</strong> &amp; chạy <strong>161 kiểm thử tự động</strong>.",
    },
  };

  let activeKey = "s3";

  function selectNode(key) {
    const spec = SPECS[key] || SPECS.s3;
    activeKey = key in SPECS ? key : "s3";

    nodes.forEach((btn) => {
      const match = btn.getAttribute("data-pipeline-node") === activeKey;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });

    const stageEl = bar.querySelector(".pipeline-detail-stage");
    const textEl = bar.querySelector(".pipeline-detail-text");
    if (stageEl) stageEl.textContent = spec.stage;
    if (textEl) textEl.innerHTML = currentLang === "vi" ? spec.vi : spec.en;
  }

  nodes.forEach((btn) => {
    const key = btn.getAttribute("data-pipeline-node");
    btn.addEventListener("click", () => selectNode(key));
    btn.addEventListener("mouseenter", () => selectNode(key));
    btn.addEventListener("focus", () => selectNode(key));
  });

  window.__refreshPipelineBar = () => selectNode(activeKey);
  selectNode(activeKey);
})();

// --- 15. CASE STUDY MINI-TOC & READING TIME ---
(function initCaseStudyMeta() {
  const detailCard = document.querySelector(".detail-card");
  const detailMeta = document.querySelector(".detail-meta");
  if (!detailCard) return;

  const headings = Array.from(detailCard.querySelectorAll(".detail-block h2"));
  let readMetaSpan = null;
  let tocNav = null;

  function computeMinutes() {
    const text = (detailCard.textContent || "").trim();
    const words = text ? text.split(/\s+/).length : 0;
    return Math.max(1, Math.round(words / 200));
  }

  function renderReadTime() {
    if (!detailMeta) return;
    if (!readMetaSpan) {
      readMetaSpan = document.createElement("span");
      readMetaSpan.className = "reading-time-meta";
      detailMeta.appendChild(readMetaSpan);
    }
    const mins = computeMinutes();
    readMetaSpan.innerHTML =
      currentLang === "vi"
        ? `<strong>Thời lượng:</strong> ~${mins} phút đọc`
        : `<strong>Read Time:</strong> ~${mins} min`;
  }

  function buildOrRefreshToc() {
    if (headings.length < 2) return;
    if (!tocNav) {
      tocNav = document.createElement("nav");
      tocNav.className = "case-toc";
      tocNav.setAttribute("aria-label", "Case study sections");
      detailCard.insertBefore(tocNav, detailCard.firstChild);
    }
    tocNav.innerHTML = "";
    headings.forEach((h2, idx) => {
      if (!h2.id) h2.id = `case-sec-${idx + 1}`;
      const pill = document.createElement("a");
      pill.href = `#${h2.id}`;
      pill.className = "case-toc-pill";
      pill.textContent = h2.textContent.trim();
      tocNav.appendChild(pill);
    });
  }

  function updateActiveToc() {
    if (!tocNav || !headings.length) return;
    const pills = tocNav.querySelectorAll(".case-toc-pill");
    let activeIdx = 0;
    const offset = 135;
    headings.forEach((h2, idx) => {
      if (h2.getBoundingClientRect().top <= offset) {
        activeIdx = idx;
      }
    });
    pills.forEach((p, idx) => p.classList.toggle("is-active", idx === activeIdx));
  }

  renderReadTime();
  buildOrRefreshToc();
  updateActiveToc();
  window.addEventListener("scroll", updateActiveToc, { passive: true });

  window.__refreshCaseStudyMeta = function () {
    renderReadTime();
    buildOrRefreshToc();
    updateActiveToc();
  };
})();

// --- 17. AWS V5.4.0 SIMULATOR, DBT LINEAGE & BEFORE/AFTER SLIDER ---
(function initAwsInteractiveWidgets() {
  const isVi = () => document.documentElement.lang === "vi";

  // 17a. Interactive V5.4.0 CloudOps Pipeline Simulator
  let refreshSimLang = null;
  (function initAwsPipelineSimulator() {
    const root = document.getElementById("awsPipelineSimulator");
    if (!root) return;

    const dlqBadge = document.getElementById("simDlqBadge");
    const cwBadge = document.getElementById("simCwBadge");
    const costBadge = document.getElementById("simCostBadge");
    const btnValid = document.getElementById("simBtnValid");
    const btnCorrupt = document.getElementById("simBtnCorrupt");
    const btnRedrive = document.getElementById("simBtnRedrive");
    const consoleEl = document.getElementById("simConsole");
    if (!dlqBadge || !cwBadge || !costBadge || !btnValid || !btnCorrupt || !btnRedrive || !consoleEl) return;

    let timers = [];
    let dlqCount = 0;
    let inAlarm = false;
    let hasExecuted = false;

    function clearTimers() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    }

    function scheduleStep(delay, fn) {
      const id = setTimeout(fn, delay);
      timers.push(id);
    }

    function clearVisuals() {
      root.querySelectorAll("[data-sim-node]").forEach((el) => {
        el.classList.remove("is-active", "is-success", "is-fault");
      });
      root.querySelectorAll("[data-sim-edge]").forEach((el) => {
        el.classList.remove("is-active", "is-fault");
      });
    }

    function setNodeState(key, state) {
      const el = root.querySelector(`[data-sim-node="${key}"]`);
      if (!el) return;
      el.classList.remove("is-active", "is-success", "is-fault");
      if (state) el.classList.add(state);
    }

    function setEdgeState(key, state) {
      const el = root.querySelector(`[data-sim-edge="${key}"]`);
      if (!el) return;
      el.classList.remove("is-active", "is-fault");
      if (state) el.classList.add(state);
    }

    function updateBadges() {
      dlqBadge.textContent = `SQS DLQ: ${dlqCount}`;
      dlqBadge.classList.toggle("sim-pill--alarm", dlqCount > 0);
      dlqBadge.classList.toggle("sim-pill--ok", dlqCount === 0 && hasExecuted);

      cwBadge.textContent = `CloudWatch: ${inAlarm ? "ALARM" : "OK"}`;
      cwBadge.classList.toggle("sim-pill--alarm", inAlarm);
      cwBadge.classList.toggle("sim-pill--ok", !inAlarm);

      costBadge.textContent = isVi() ? "Compute nhàn rỗi: $0.00" : "Idle Compute: $0.00";
      btnRedrive.disabled = dlqCount === 0;
      btnRedrive.classList.toggle("is-ready", dlqCount > 0);
    }

    function appendLog(text, tone) {
      const line = document.createElement("div");
      line.className = `sim-log-line${tone ? ` sim-log-${tone}` : ""}`;
      line.textContent = text;
      consoleEl.appendChild(line);
      consoleEl.scrollTop = consoleEl.scrollHeight;
    }

    function renderIdlePrompt() {
      consoleEl.innerHTML = "";
      appendLog(
        isVi()
          ? '[sẵn sàng] Bấm "Chạy lô Olist hợp lệ" hoặc "Bơm file lỗi (Test DLQ)" để mô phỏng luồng chạy V5.4.0.'
          : '[ready] Click "Push Valid Olist Batch" or "Inject Corrupt File" to simulate V5.4.0 runtime behavior.',
        "muted"
      );
    }

    btnValid.addEventListener("click", () => {
      hasExecuted = true;
      clearTimers();
      clearVisuals();
      consoleEl.innerHTML = "";
      const vi = isVi();

      scheduleStep(0, () => {
        setNodeState("s3", "is-active");
        appendLog(
          vi
            ? "[00ms] S3 PutObject: olist/raw/2026_batch/ (99.441 đơn) -> s3:ObjectCreated:*"
            : "[00ms] S3 PutObject: olist/raw/2026_batch/ (99,441 orders) -> s3:ObjectCreated:*"
        );
      });
      scheduleStep(280, () => {
        setNodeState("s3", "is-success");
        setEdgeState("s3-sqs", "is-active");
        setNodeState("sqs", "is-active");
        appendLog(
          vi
            ? "[280ms] SQS Main Queue: AssetWatcher 20s Long Poll nhận 1 batch (VisibilityTimeout=900s)."
            : "[280ms] SQS Main Queue: AssetWatcher 20s Long Poll dequeued 1 batch message (VisibilityTimeout=900s)."
        );
      });
      scheduleStep(580, () => {
        setNodeState("sqs", "is-success");
        setEdgeState("sqs-airflow", "is-active");
        setNodeState("airflow", "is-active");
        appendLog(
          vi
            ? "[580ms] Airflow 3 AssetWatcher: TriggeringAssetEventsAccessor (Mapping) kích hoạt DAG; 0 lượt cron rỗng."
            : "[580ms] Airflow 3 AssetWatcher: TriggeringAssetEventsAccessor (Mapping) triggered DAG run; 0 empty cron runs."
        );
      });
      scheduleStep(900, () => {
        setNodeState("airflow", "is-success");
        setEdgeState("airflow-redshift", "is-active");
        setNodeState("redshift", "is-active");
        appendLog(
          vi
            ? "[900ms] Redshift Hoán đổi 2 Pha: Đã kiểm tra header CSV & TEMP TABLE (>0 dòng) -> COMMIT (DELETE + INSERT) -> SWAPPED."
            : "[900ms] Redshift Two-Phase Swap: Validated CSV headers + non-empty TEMP TABLEs -> COMMIT (DELETE + INSERT) -> SWAPPED."
        );
      });
      scheduleStep(1240, () => {
        setNodeState("redshift", "is-success");
        setEdgeState("redshift-dbt", "is-active");
        setNodeState("dbt", "is-success");
        updateBadges();
        appendLog(
          vi
            ? "[1240ms] dbt Core & Safe ACK: 161 dbt tests & 36 MetricFlow KPIs ĐẠT -> ops.pipeline_ingestion_audit = COMPLETED -> SQS DeleteMessage ACK."
            : "[1240ms] dbt Core & Safe ACK: 161 dbt tests & 36 MetricFlow KPIs OK -> ops.pipeline_ingestion_audit = COMPLETED -> SQS DeleteMessage ACK."
        );
      });
      scheduleStep(1520, () => {
        appendLog(
          vi
            ? "[hoàn tất] 17/17 tasks đạt (200 OK) | Redshift tạm nghỉ -> Compute nhàn rỗi: $0.00"
            : "[done] 17/17 tasks passed (200 OK) | Redshift paused -> Idle Compute: $0.00",
          "ok"
        );
      });

      trackEvent("simulator_run", { mode: "valid_batch", page: "aws-data-pipeline" });
    });

    btnCorrupt.addEventListener("click", () => {
      hasExecuted = true;
      clearTimers();
      clearVisuals();
      consoleEl.innerHTML = "";
      const vi = isVi();

      scheduleStep(0, () => {
        setNodeState("s3", "is-active");
        appendLog(
          vi
            ? "[00ms] S3 PutObject: olist/raw/poison_empty_orders.csv (0 dòng dữ liệu)."
            : "[00ms] S3 PutObject: olist/raw/poison_empty_orders.csv (0 data rows)."
        );
      });
      scheduleStep(260, () => {
        setNodeState("s3", "is-success");
        setEdgeState("s3-sqs", "is-active");
        setNodeState("sqs", "is-active");
        appendLog(
          vi
            ? "[260ms] SQS -> Airflow: Nhận message, chạy Task 1 CSV Header & Empty-Stage Guard."
            : "[260ms] SQS -> Airflow: Dequeued message, running Task 1 CSV Header & Empty-Stage Guard."
        );
      });
      scheduleStep(560, () => {
        setEdgeState("s3-sqs", null);
        setNodeState("sqs", "is-fault");
        setNodeState("airflow", "is-fault");
        appendLog(
          vi
            ? "[560ms] [LỖI] ensure_non_empty_stage() báo ValueError (0 dòng)! Đã rollback Redshift; bảng đích nguyên vẹn."
            : "[560ms] [ERROR] ensure_non_empty_stage() raised ValueError (0 rows)! Redshift rolled back; target tables untouched.",
          "err"
        );
      });
      scheduleStep(900, () => {
        setEdgeState("sqs-airflow", "is-fault");
        appendLog(
          vi
            ? "[900ms] SQS Redelivery: Giữ nguyên ACK -> thử lại 3/3 lần (maxReceiveCount=3) -> chuyển file lỗi sang SQS DLQ."
            : "[900ms] SQS Redelivery: ACK withheld -> retried 3/3 times (maxReceiveCount=3) -> routing poison batch to SQS DLQ.",
          "warn"
        );
      });
      scheduleStep(1220, () => {
        dlqCount += 1;
        inAlarm = true;
        setNodeState("dlq", "is-fault");
        updateBadges();
        appendLog(
          vi
            ? `[1220ms] SQS DLQ: Đã cô lập batch lỗi an toàn (Số tin trong DLQ = ${dlqCount}).`
            : `[1220ms] SQS DLQ: Poison batch isolated safely (DLQ depth = ${dlqCount}).`,
          "err"
        );
      });
      scheduleStep(1520, () => {
        setEdgeState("dlq-cw", "is-fault");
        setNodeState("cw", "is-fault");
        appendLog(
          vi
            ? "[1520ms] CloudWatch Alarm: ApproximateNumberOfMessagesVisible >= 1 -> Chuyển trạng thái OK -> ALARM."
            : "[1520ms] CloudWatch Alarm: ApproximateNumberOfMessagesVisible >= 1 -> State changed OK -> ALARM.",
          "err"
        );
      });
      scheduleStep(1820, () => {
        setEdgeState("cw-sns", "is-fault");
        setNodeState("sns", "is-fault");
        appendLog(
          vi
            ? '[1820ms] SNS Topic: Đã gửi email cảnh báo sự cố tới Gmail. Bấm "Khôi phục DLQ" để chạy lại.'
            : '[1820ms] SNS Topic: Dispatched real-time incident email alert. Click "Redrive DLQ" to recover.',
          "warn"
        );
      });

      trackEvent("simulator_run", { mode: "inject_corrupt", page: "aws-data-pipeline" });
    });

    btnRedrive.addEventListener("click", () => {
      if (dlqCount === 0) return;
      hasExecuted = true;
      clearTimers();
      clearVisuals();
      consoleEl.innerHTML = "";
      const vi = isVi();

      scheduleStep(0, () => {
        setNodeState("dlq", "is-active");
        appendLog(
          vi
            ? "[00ms] Thao tác vận hành: Đã thay file CSV chuẩn lên S3; kích hoạt SQS DLQ Redrive -> Main Queue."
            : "[00ms] Operator Action: Replaced bad CSV on S3; initiated SQS DLQ Redrive -> Main Queue.",
          "warn"
        );
      });
      scheduleStep(350, () => {
        dlqCount = 0;
        updateBadges();
        setNodeState("dlq", "is-success");
        setNodeState("sqs", "is-active");
        appendLog(
          vi
            ? "[350ms] SQS Main Queue: Nạp lại message khôi phục và ánh xạ idempotent vào cùng audit_id."
            : "[350ms] SQS Main Queue: Re-ingested recovered message deterministically mapped to original audit_id."
        );
      });
      scheduleStep(700, () => {
        setNodeState("sqs", "is-success");
        setEdgeState("sqs-airflow", "is-active");
        setNodeState("airflow", "is-active");
        appendLog(
          vi
            ? "[700ms] Airflow 3: Task 1 + verify_safe_to_ack_when_raw_missing() vượt qua kiểm tra an toàn."
            : "[700ms] Airflow 3: Task 1 + verify_safe_to_ack_when_raw_missing() safety gate passed."
        );
      });
      scheduleStep(1050, () => {
        setNodeState("airflow", "is-success");
        setEdgeState("airflow-redshift", "is-active");
        setNodeState("redshift", "is-success");
        appendLog(
          vi
            ? "[1050ms] Redshift & Sổ Audit: Trạng thái chuyển FAILED -> SWAPPED -> ARCHIVED -> COMPLETED."
            : "[1050ms] Redshift & Audit Ledger: State transitioned FAILED -> SWAPPED -> ARCHIVED -> COMPLETED.",
          "ok"
        );
      });
      scheduleStep(1380, () => {
        inAlarm = false;
        setEdgeState("redshift-dbt", "is-active");
        setNodeState("dbt", "is-success");
        setNodeState("cw", "is-success");
        updateBadges();
        appendLog(
          vi
            ? "[1380ms] Khôi phục hoàn tất: CloudWatch về OK | DLQ = 0 | Compute nhàn rỗi: $0.00."
            : "[1380ms] Recovery Complete: CloudWatch Alarms back to OK | DLQ = 0 | Idle Compute: $0.00.",
          "ok"
        );
      });

      trackEvent("simulator_run", { mode: "redrive_dlq", page: "aws-data-pipeline" });
    });

    updateBadges();
    refreshSimLang = () => {
      updateBadges();
      if (!hasExecuted) renderIdlePrompt();
    };
  })();

  // 17b. Interactive dbt-Style Data Lineage Explorer
  let refreshLineage = null;
  (function initDbtLineageExplorer() {
    const root = document.getElementById("dbtLineageExplorer");
    const stageEl = document.getElementById("lineageStage");
    const colsEl = stageEl ? stageEl.querySelector(".lineage-cols") : null;
    const svgEl = document.getElementById("lineageSvg");
    const infoEl = document.getElementById("lineageInfo");
    if (!root || !stageEl || !colsEl || !svgEl || !infoEl) return;

    const EDGES = [
      ["raw_orders", "stg_orders"],
      ["raw_items", "stg_items"],
      ["raw_payments", "stg_payments"],
      ["raw_reviews", "stg_reviews"],
      ["raw_customers", "stg_customers"],
      ["raw_sellers", "stg_sellers"],
      ["stg_orders", "fct_orders"],
      ["stg_items", "fct_orders"],
      ["stg_payments", "fct_orders"],
      ["stg_reviews", "fct_orders"],
      ["stg_customers", "fct_orders"],
      ["stg_orders", "fct_order_items"],
      ["stg_items", "fct_order_items"],
      ["stg_sellers", "fct_order_items"],
      ["stg_customers", "dim_customers"],
      ["stg_orders", "dim_customers"],
      ["stg_payments", "dim_customers"],
      ["stg_sellers", "dim_sellers"],
      ["stg_items", "dim_sellers"],
    ];

    const NODE_INFO = {
      raw_orders: {
        en: "<strong>Bronze <code>raw_orders</code></strong> &rarr; Order timestamps & status &rarr; feeds <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_customers</code>.",
        vi: "<strong>Bronze <code>raw_orders</code></strong> &rarr; Mốc thời gian & trạng thái đơn &rarr; cấp dữ liệu cho <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_customers</code>.",
      },
      raw_items: {
        en: "<strong>Bronze <code>raw_order_items</code></strong> &rarr; Line-item price, freight & seller ID &rarr; feeds <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_sellers</code>.",
        vi: "<strong>Bronze <code>raw_order_items</code></strong> &rarr; Giá sản phẩm, phí ship & mã người bán &rarr; nuôi <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_sellers</code>.",
      },
      raw_payments: {
        en: "<strong>Bronze <code>raw_payments</code></strong> &rarr; Multi-installment payment value &rarr; reconciled into <code>fct_orders</code> & <code>dim_customers</code>.",
        vi: "<strong>Bronze <code>raw_payments</code></strong> &rarr; Giá trị thanh toán nhiều kỳ &rarr; đối soát vào <code>fct_orders</code> & <code>dim_customers</code>.",
      },
      raw_reviews: {
        en: "<strong>Bronze <code>raw_reviews</code></strong> &rarr; Customer 1–5 review scores &rarr; linked to 3-stage delivery SLA in <code>fct_orders</code>.",
        vi: "<strong>Bronze <code>raw_reviews</code></strong> &rarr; Điểm đánh giá 1–5 sao &rarr; gắn với SLA giao hàng 3 chặng tại <code>fct_orders</code>.",
      },
      raw_customers: {
        en: "<strong>Bronze <code>raw_customers</code></strong> &rarr; Zip/state geo & surrogate IDs &rarr; feeds <code>fct_orders</code> & unique-buyer <code>dim_customers</code>.",
        vi: "<strong>Bronze <code>raw_customers</code></strong> &rarr; Mã vùng & ID thay thế &rarr; cấp dữ liệu cho <code>fct_orders</code> & <code>dim_customers</code>.",
      },
      raw_sellers: {
        en: "<strong>Bronze <code>raw_sellers</code></strong> &rarr; 3,095 marketplace sellers & geo state &rarr; feeds <code>stg_sellers</code> & <code>dim_sellers</code>.",
        vi: "<strong>Bronze <code>raw_sellers</code></strong> &rarr; 3.095 nhà bán hàng & bang/thành phố &rarr; cấp dữ liệu cho <code>stg_sellers</code> & <code>dim_sellers</code>.",
      },
      stg_orders: {
        en: "<strong>Silver <code>stg_orders</code></strong> &rarr; Cleaned status & 3-stage SLA timestamps &rarr; used by <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_customers</code>.",
        vi: "<strong>Silver <code>stg_orders</code></strong> &rarr; Chuẩn hóa trạng thái & mốc SLA 3 chặng &rarr; dùng bởi <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_customers</code>.",
      },
      stg_items: {
        en: "<strong>Silver <code>stg_order_items</code></strong> &rarr; Line-item price & freight &rarr; shared by <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_sellers</code>.",
        vi: "<strong>Silver <code>stg_order_items</code></strong> &rarr; Giá & phí vận chuyển từng dòng &rarr; dùng cho <code>fct_orders</code>, <code>fct_order_items</code> & <code>dim_sellers</code>.",
      },
      stg_payments: {
        en: "<strong>Silver <code>stg_payments</code></strong> &rarr; Summed installments per <code>order_id</code> &rarr; feeds <code>fct_orders</code> & <code>dim_customers</code>.",
        vi: "<strong>Silver <code>stg_payments</code></strong> &rarr; Cộng gộp các kỳ thanh toán theo <code>order_id</code> &rarr; nuôi <code>fct_orders</code> & <code>dim_customers</code>.",
      },
      stg_reviews: {
        en: "<strong>Silver <code>stg_reviews</code></strong> &rarr; Deduplicated latest score per order &rarr; feeds <code>fct_orders</code>.",
        vi: "<strong>Silver <code>stg_reviews</code></strong> &rarr; Lọc trùng lấy điểm đánh giá mới nhất mỗi đơn &rarr; nuôi <code>fct_orders</code>.",
      },
      stg_customers: {
        en: "<strong>Silver <code>stg_customers</code></strong> &rarr; Maps <code>customer_id</code> &rarr; true <code>customer_unique_id</code> for <code>fct_orders</code> & <code>dim_customers</code>.",
        vi: "<strong>Silver <code>stg_customers</code></strong> &rarr; Ánh xạ <code>customer_id</code> &rarr; <code>customer_unique_id</code> cho <code>fct_orders</code> & <code>dim_customers</code>.",
      },
      stg_sellers: {
        en: "<strong>Silver <code>stg_sellers</code></strong> &rarr; Standardized seller city/state attributes &rarr; feeds <code>fct_order_items</code> & <code>dim_sellers</code>.",
        vi: "<strong>Silver <code>stg_sellers</code></strong> &rarr; Chuẩn hóa thông tin vùng miền người bán &rarr; nuôi <code>fct_order_items</code> & <code>dim_sellers</code>.",
      },
      fct_orders: {
        en: "<strong>Gold <code>fct_orders</code></strong> (99,441 rows, <code>DISTKEY(customer_unique_id)</code>) &larr; Traces <code>affected_order_ids</code> across 5 sources + 3-stage SLA & MetricFlow KPIs.",
        vi: "<strong>Gold <code>fct_orders</code></strong> (99.441 dòng, <code>DISTKEY(customer_unique_id)</code>) &larr; Quét <code>affected_order_ids</code> từ 5 nguồn + SLA 3 chặng & MetricFlow.",
      },
      fct_order_items: {
        en: "<strong>Gold <code>fct_order_items</code></strong> (112,650 rows, <code>DISTKEY(order_id)</code>) &larr; Line-item Fact linking products, sellers & orders with <code>is_seller_late_dispatch</code>.",
        vi: "<strong>Gold <code>fct_order_items</code></strong> (112.650 dòng, <code>DISTKEY(order_id)</code>) &larr; Bảng Fact chi tiết nối sản phẩm, người bán & đơn kèm cờ <code>is_seller_late_dispatch</code>.",
      },
      dim_customers: {
        en: "<strong>Gold <code>dim_customers</code></strong> (96,096 unique buyers) &larr; Deduplicated at <code>customer_unique_id</code> grain so LTV sums match <code>fct_orders</code> without double-counting.",
        vi: "<strong>Gold <code>dim_customers</code></strong> (96.096 khách duy nhất) &larr; Chuẩn hóa về grain <code>customer_unique_id</code> giúp tổng LTV khớp 100% <code>fct_orders</code>.",
      },
      dim_sellers: {
        en: "<strong>Gold <code>dim_sellers</code></strong> (3,095 sellers, <code>DISTSTYLE ALL</code>) &larr; Powers Seller-vs-Carrier SLA root-cause breakdowns (9.32% late dispatch rate).",
        vi: "<strong>Gold <code>dim_sellers</code></strong> (3.095 người bán, <code>DISTSTYLE ALL</code>) &larr; Phân tích nguyên nhân trễ đơn từ Nhà bán vs. Vận chuyển (9,32% giao trễ).",
      },
    };

    const upAdj = new Map();
    const downAdj = new Map();
    EDGES.forEach(([u, v]) => {
      if (!downAdj.has(u)) downAdj.set(u, []);
      if (!upAdj.has(v)) upAdj.set(v, []);
      downAdj.get(u).push(v);
      upAdj.get(v).push(u);
    });

    function collectReachable(startId) {
      const nodes = new Set([startId]);
      const upQ = [startId];
      while (upQ.length) {
        const cur = upQ.shift();
        (upAdj.get(cur) || []).forEach((prev) => {
          if (!nodes.has(prev)) {
            nodes.add(prev);
            upQ.push(prev);
          }
        });
      }
      const downQ = [startId];
      while (downQ.length) {
        const cur = downQ.shift();
        (downAdj.get(cur) || []).forEach((next) => {
          if (!nodes.has(next)) {
            nodes.add(next);
            downQ.push(next);
          }
        });
      }
      return nodes;
    }

    const nodeEls = Array.from(root.querySelectorAll("[data-lineage-id]"));
    let pinnedId = null;
    let activeId = null;

    function drawEdges() {
      const colsRect = colsEl.getBoundingClientRect();
      if (!colsRect.width || !colsRect.height) return;

      svgEl.style.left = `${colsEl.offsetLeft}px`;
      svgEl.style.top = `${colsEl.offsetTop}px`;
      svgEl.style.width = `${colsRect.width}px`;
      svgEl.style.height = `${colsRect.height}px`;
      svgEl.setAttribute("viewBox", `0 0 ${colsRect.width} ${colsRect.height}`);
      svgEl.innerHTML = "";

      const ns = "http://www.w3.org/2000/svg";
      EDGES.forEach(([fromId, toId]) => {
        const fromEl = root.querySelector(`[data-lineage-id="${fromId}"]`);
        const toEl = root.querySelector(`[data-lineage-id="${toId}"]`);
        if (!fromEl || !toEl) return;

        const r1 = fromEl.getBoundingClientRect();
        const r2 = toEl.getBoundingClientRect();
        const x1 = r1.right - colsRect.left;
        const y1 = r1.top - colsRect.top + r1.height / 2;
        const x2 = r2.left - colsRect.left;
        const y2 = r2.top - colsRect.top + r2.height / 2;
        const dx = Math.max(24, (x2 - x1) * 0.5);

        const path = document.createElementNS(ns, "path");
        path.setAttribute("class", "lineage-path");
        path.setAttribute("data-from", fromId);
        path.setAttribute("data-to", toId);
        path.setAttribute("d", `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
        svgEl.appendChild(path);
      });

      if (activeId) applyHighlight(activeId);
    }

    function updateInfoBar(id) {
      const vi = isVi();
      if (!id || !NODE_INFO[id]) {
        infoEl.innerHTML = vi
          ? "Chọn hoặc rê chuột vào bảng Gold (ví dụ: <code>fct_orders</code>) để truy vết đầy đủ từ Bronze &rarr; Silver."
          : "Select or hover a Gold mart (e.g. <code>fct_orders</code>) to trace its exact Bronze &rarr; Silver lineage.";
        return;
      }
      infoEl.innerHTML = vi ? NODE_INFO[id].vi : NODE_INFO[id].en;
    }

    function applyHighlight(id) {
      activeId = id;
      const paths = svgEl.querySelectorAll(".lineage-path");
      if (!id) {
        nodeEls.forEach((n) => n.classList.remove("is-highlighted", "is-dimmed"));
        paths.forEach((p) => p.classList.remove("is-highlighted", "is-dimmed"));
        updateInfoBar(null);
        return;
      }

      const reachable = collectReachable(id);
      nodeEls.forEach((el) => {
        const nid = el.getAttribute("data-lineage-id");
        const on = reachable.has(nid);
        el.classList.toggle("is-highlighted", on);
        el.classList.toggle("is-dimmed", !on);
      });

      paths.forEach((p) => {
        const u = p.getAttribute("data-from");
        const v = p.getAttribute("data-to");
        const on = reachable.has(u) && reachable.has(v);
        p.classList.toggle("is-highlighted", on);
        p.classList.toggle("is-dimmed", !on);
      });

      updateInfoBar(id);
    }

    nodeEls.forEach((el) => {
      const id = el.getAttribute("data-lineage-id");
      el.addEventListener("mouseenter", () => applyHighlight(id));
      el.addEventListener("focus", () => applyHighlight(id));
      el.addEventListener("click", () => {
        pinnedId = pinnedId === id ? null : id;
        applyHighlight(pinnedId);
        trackEvent("lineage_explore", { node: id, page: "aws-data-pipeline" });
      });
    });

    stageEl.addEventListener("mouseleave", () => {
      applyHighlight(pinnedId);
    });

    drawEdges();
    window.addEventListener("resize", drawEdges);
    window.addEventListener("load", drawEdges);
    refreshLineage = () => {
      requestAnimationFrame(() => {
        drawEdges();
        updateInfoBar(activeId);
      });
    };
  })();

  // 17c. Before / After Comparison Slider
  (function initBeforeAfterSlider() {
    const stage = document.getElementById("compareStage");
    const range = document.getElementById("compareRange");
    const pctLabel = document.getElementById("comparePctLabel");
    if (!stage || !range || !pctLabel) return;

    function syncSplit(val) {
      const parsed = Number(val);
      const n = Math.round(Math.min(100, Math.max(0, Number.isFinite(parsed) ? parsed : 50)));
      range.value = String(n);
      stage.style.setProperty("--split", `${n}%`);
      pctLabel.textContent = `${n}% / ${100 - n}%`;
    }

    function updateFromPointer(clientX) {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      syncSplit(pct);
    }

    let dragging = false;
    range.addEventListener("pointerdown", (e) => {
      dragging = true;
      if (typeof range.setPointerCapture === "function") {
        try {
          range.setPointerCapture(e.pointerId);
        } catch (_) {
          // ignore if synthetic event
        }
      }
      updateFromPointer(e.clientX);
    });
    range.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromPointer(e.clientX);
    });
    const stopDrag = () => {
      dragging = false;
    };
    range.addEventListener("pointerup", stopDrag);
    range.addEventListener("pointercancel", stopDrag);
    range.addEventListener("input", () => syncSplit(range.value));
    syncSplit(range.value);
  })();

  // 17d. Interactive FinOps & Scale Cost Estimator
  let refreshFinops = null;
  (function initFinopsEstimator() {
    const root = document.getElementById("finopsEstimator");
    const range = document.getElementById("finopsRange");
    const scaleBadge = document.getElementById("finopsScaleBadge");
    const srvCost = document.getElementById("finopsServerlessCost");
    const clsCost = document.getElementById("finopsClusterCost");
    const srvBar = document.getElementById("finopsServerlessBar");
    const clsBar = document.getElementById("finopsClusterBar");
    const summaryEl = document.getElementById("finopsSummary");
    const alertEl = document.getElementById("finopsArchAlert");
    if (!root || !range || !scaleBadge || !srvCost || !clsCost || !srvBar || !clsBar || !summaryEl || !alertEl) {
      return;
    }

    const TIERS = [
      {
        enBadge: "Scale: 100K orders/mo",
        viBadge: "Quy mô: 100K đơn/tháng",
        srvCost: "~$1.80",
        clsCost: "~$180",
        srvWidth: 3,
        clsWidth: 25,
        alert: false,
        enSummary:
          "Baseline Olist volume (~99.4K orders): Event-driven AssetWatcher triggers <strong>0 empty runs</strong> and Redshift pauses to <strong>$0 idle compute</strong> (~99% modeled savings vs. 24/7 cluster).",
        viSummary:
          "Quy mô Olist hiện tại (~99.4K đơn): AssetWatcher hướng sự kiện tạo <strong>0 lượt chạy rỗng</strong> và Redshift tự nghỉ ở mức <strong>$0 compute nhàn rỗi</strong> (tiết kiệm ~99% theo mô hình ước tính so với cluster 24/7).",
      },
      {
        enBadge: "Scale: 1M orders/mo",
        viBadge: "Quy mô: 1M đơn/tháng",
        srvCost: "~$14",
        clsCost: "~$180",
        srvWidth: 6,
        clsWidth: 25,
        alert: false,
        enSummary:
          "10x Olist scale (1M orders/mo): Redshift Serverless scales for batch bursts then pauses to zero; SQS stays comfortably inside the AWS Free Tier (~92% modeled savings).",
        viSummary:
          "Quy mô gấp 10 lần (1M đơn/tháng): Redshift Serverless chỉ tính giây RPU lúc xử lý lô rồi tự ngắt về $0; SQS vẫn nằm gọn trong AWS Free Tier (tiết kiệm ~92% theo ước tính).",
      },
      {
        enBadge: "Scale: 10M orders/mo",
        viBadge: "Quy mô: 10M đơn/tháng",
        srvCost: "~$95",
        clsCost: "~$360",
        srvWidth: 15,
        clsWidth: 50,
        alert: false,
        enSummary:
          "100x growth (10M orders/mo): Longer incremental <code>delete+insert</code> runs raise active RPU-seconds, yet still outperform a 24/7 multi-node provisioned warehouse (~74% modeled savings).",
        viSummary:
          "Tăng trưởng gấp 100 lần (10M đơn/tháng): Các nhịp incremental <code>delete+insert</code> kéo dài thời gian chạy RPU nhưng vẫn rẻ hơn nhiều so với warehouse chạy liên tục 24/7 (tiết kiệm ~74%).",
      },
      {
        enBadge: "Scale: 50M+ orders/mo",
        viBadge: "Quy mô: 50M+ đơn/tháng",
        srvCost: "~$410",
        clsCost: "~$720",
        srvWidth: 57,
        clsWidth: 100,
        alert: true,
        enSummary:
          "500x+ hyper-scale (50M+ orders/mo): Monolithic Python CSV checks saturate single-worker RAM before Redshift COPY starts — triggers the architectural split below.",
        viSummary:
          "Siêu quy mô 500x+ (50M+ đơn/tháng): Kiểm tra CSV đơn luồng bằng Python bắt đầu chạm ngưỡng RAM trước khi vào Redshift COPY — kích hoạt cảnh báo tách tầng kiến trúc bên dưới.",
      },
    ];

    const presetBtns = Array.from(root.querySelectorAll(".finops-preset[data-finops-idx]"));

    function renderTier(idx, fromUser) {
      const i = Math.min(TIERS.length - 1, Math.max(0, Number(idx) || 0));
      const t = TIERS[i];
      const vi = isVi();
      range.value = String(i);
      presetBtns.forEach((b) => {
        b.classList.toggle("is-active", Number(b.dataset.finopsIdx) === i);
      });
      scaleBadge.textContent = vi ? t.viBadge : t.enBadge;
      scaleBadge.classList.toggle("sim-pill--alarm", t.alert);
      scaleBadge.classList.toggle("sim-pill--ok", !t.alert);
      const unit = vi ? "/ tháng" : "/ mo";
      srvCost.textContent = `${t.srvCost} ${unit}`;
      clsCost.textContent = `${t.clsCost} ${unit}`;
      srvBar.style.width = `${t.srvWidth}%`;
      clsBar.style.width = `${t.clsWidth}%`;
      summaryEl.innerHTML = vi ? t.viSummary : t.enSummary;
      alertEl.hidden = !t.alert;
      if (fromUser) {
        trackEvent("finops_scale_select", { tier_index: i, label: t.enBadge });
      }
    }

    range.addEventListener("input", () => renderTier(range.value, true));
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => renderTier(btn.dataset.finopsIdx, true));
    });

    renderTier(range.value, false);
    refreshFinops = () => renderTier(range.value, false);
  })();

  window.__refreshAwsWidgets = function () {
    if (typeof refreshSimLang === "function") refreshSimLang();
    if (typeof refreshLineage === "function") refreshLineage();
    if (typeof refreshFinops === "function") refreshFinops();
  };
})();

// --- 18. DEVTOOLS CONSOLE EGG, LIVE TELEMETRY BAR & SCHEMA X-RAY OVERLAY ---
(function initEngineerPolish() {
  const isVi = () => document.documentElement.lang === "vi";
  const inProjectsDir = /\/projects\/[^/]+\.html$/i.test((window.location.pathname || "").replace(/\\/g, "/"));
  const resumeHref = inProjectsDir ? "../assets/Ao-Minh-Tam-Resume.pdf" : "assets/Ao-Minh-Tam-Resume.pdf";

  // 18a. DevTools Console Banner & window.hireTam()
  (function initDevToolsEgg() {
    const profile = {
      candidate: "Ao Minh Tam",
      role: "Data / Analytics Engineering Intern",
      university: "HCMUNRE (IT Year 3)",
      flagship: "AWS Event-Driven ELT V5.4.0 (S3 -> SQS/DLQ -> Airflow 3 -> Redshift & DuckDB -> dbt MetricFlow)",
      email: "aominhtam@gmail.com",
      github: "https://github.com/AOMINHTAM",
      cal: "https://cal.com/aominhtam",
      quickAction: "Run window.hireTam() in this console to copy email & open CV PDF",
    };

    try {
      console.log(
        "%c AO MINH TAM // STEEL COBALT DATA PORTFOLIO %c  Tip: type hireTam() or press Shift + X for Schema Overlay",
        "background:#60a5fa;color:#0a0c10;font-weight:800;padding:4px 8px;border-radius:4px;",
        "color:#93c5fd;font-weight:600;font-family:monospace;"
      );
      console.log("%cProfile Telemetry:", "color:#9ca3af;font-weight:700;", profile);
    } catch (_) {
      // Ignore consoles without styling support
    }

    window.hireTam = function () {
      const email = "aominhtam@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      window.open(resumeHref, "_blank", "noopener,noreferrer");
      if (typeof showToast === "function") {
        showToast(
          isVi()
            ? "Đã mở CV PDF và sao chép aominhtam@gmail.com"
            : "Opened CV PDF and copied aominhtam@gmail.com"
        );
      }
      return {
        status: "ready_for_interview",
        copiedEmail: email,
        cvOpened: resumeHref,
      };
    };
  })();

  // 18b. Schema X-Ray Overlay (Shift + X)
  (function initSchemaXRay() {
    // Assign semantic dbt/DWH labels cleanly without crowding DOM
    const schemaPairs = [
      [".hero", "[MART: fct_candidate_profile]"],
      ["#about", "[DIM: dim_summary]"],
      ["#experience", "[DIM: dim_education_activities]"],
      ["#architecture", "[STG: stg_tech_stack]"],
      ["#projects", "[MART: fct_project_case_studies]"],
      ["#certifications", "[DIM: dim_credentials]"],
      ["#roadmap", "[SCD2: dim_career_roadmap]"],
      ["#contact", "[EVENT: contact_cta_stream]"],
      [".detail-header", "[MART: case_study_metadata]"],
      [".scope-box", "[SRC: raw_dataset_scope]"],
      ["#awsPipelineSimulator", "[STREAM: sqs_dlq_simulator]"],
      ["#dbtLineageExplorer", "[DAG: dbt_lineage_graph]"],
      ["#beforeAfterSlider", "[DIFF: bronze_vs_gold]"],
      ["#finopsEstimator", "[FINOPS: rpu_scale_estimator]"],
      [".case-nav", "[NAV: dim_case_study_links]"],
    ];
    schemaPairs.forEach(([sel, label]) => {
      const el = document.querySelector(sel);
      if (el && !el.hasAttribute("data-schema-label")) {
        el.setAttribute("data-schema-label", label);
      }
    });
    document.querySelectorAll(".detail-block").forEach((el, idx) => {
      if (!el.hasAttribute("data-schema-label")) {
        el.setAttribute("data-schema-label", `[MDL: section_${idx + 1}]`);
      }
    });

    function toggleXRay() {
      const enabled = document.body.classList.toggle("is-xray-mode");
      if (typeof showToast === "function") {
        showToast(
          isVi()
            ? enabled
              ? "Chế độ Schema X-Ray: BẬT (Shift + X)"
              : "Chế độ Schema X-Ray: TẮT"
            : enabled
              ? "Schema X-Ray Overlay: ON (Shift + X)"
              : "Schema X-Ray Overlay: OFF"
        );
      }
      trackEvent("toggle_schema_xray", { enabled });
    }

    document.addEventListener("keydown", (e) => {
      if (!e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key !== "X" && e.key !== "x") return;
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || document.activeElement?.isContentEditable) {
        return;
      }
      e.preventDefault();
      toggleXRay();
    });
  })();

  window.__refreshGlobalWidgets = function () {
    if (typeof window.__refreshSkillCrossFilter === "function") window.__refreshSkillCrossFilter();
    if (typeof window.__refreshCheatSheet === "function") window.__refreshCheatSheet();
  };
})();

// --- 19. SKILL CROSS-FILTER, DA FUNNEL WHAT-IF & VIM NAVIGATION ---
(function initCraftAndDaInteractive() {
  const isVi = () => document.documentElement.lang === "vi";

  // 19b. Skill -> Project Cross-Filter on Homepage
  (function initSkillProjectCrossFilter() {
    const skillTags = document.querySelectorAll(".skill-card .tech-tags span");
    const projectsList = document.querySelector(".projects-list");
    const cards = Array.from(document.querySelectorAll(".project-card"));
    if (!skillTags.length || !projectsList || !cards.length) return;

    const banner = document.createElement("div");
    banner.id = "skillFilterBanner";
    banner.className = "skill-filter-banner";
    banner.hidden = true;
    projectsList.parentNode.insertBefore(banner, projectsList);

    const SKILL_MATCHERS = [
      { test: "python", tokens: ["python"] },
      { test: "sql", tokens: ["sql", "redshift", "snowflake", "dbt"] },
      { test: "plotly", tokens: ["plotly", "seaborn", "matplotlib"] },
      { test: "power bi", tokens: ["bi csvs", "star schema", "self-serve bi"] },
      { test: "apriori", tokens: ["apriori", "mlxtend"] },
      { test: "s3", tokens: ["s3"] },
      { test: "sqs", tokens: ["sqs"] },
      { test: "redshift", tokens: ["redshift"] },
      { test: "cloudformation", tokens: ["cloudformation"] },
      { test: "cloudwatch", tokens: ["cloudwatch", "sns"] },
      { test: "snowflake", tokens: ["snowflake"] },
      { test: "airflow", tokens: ["airflow"] },
      { test: "dbt", tokens: ["dbt"] },
      { test: "star schema", tokens: ["star schema", "fct_orders"] },
      { test: "docker", tokens: ["docker"] },
      { test: "github actions", tokens: ["28/28 unit tests", "cloudformation", "sqlfluff"] },
      { test: "unit testing", tokens: ["28/28 unit tests", "unit tests"] },
      { test: "duckdb", tokens: ["duckdb"] },
    ];

    let activeTagEl = null;
    let activeTagLabel = "";
    let lastMatchCount = 0;

    function resolveTokens(labelLower) {
      const hits = SKILL_MATCHERS.filter((m) =>
        new RegExp(`\\b${m.test.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(labelLower)
      );
      if (!hits.length) return [labelLower];
      return Array.from(new Set(hits.flatMap((m) => m.tokens)));
    }

    function renderBanner() {
      if (!activeTagEl) {
        banner.hidden = true;
        banner.innerHTML = "";
        return;
      }
      const vi = isVi();
      const countText = vi
        ? `${lastMatchCount} dự án`
        : `${lastMatchCount} ${lastMatchCount === 1 ? "match" : "matches"}`;
      banner.hidden = false;
      banner.innerHTML = vi
        ? `<span>Đang lọc theo kỹ năng: <strong>${activeTagLabel}</strong> (${countText})</span><button type="button" class="skill-clear-btn" id="clearSkillFilterBtn">Xóa lọc &times;</button>`
        : `<span>Filtered by skill: <strong>${activeTagLabel}</strong> (${countText})</span><button type="button" class="skill-clear-btn" id="clearSkillFilterBtn">Clear &times;</button>`;
      const clearBtn = document.getElementById("clearSkillFilterBtn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => clearCrossFilter(true));
      }
    }

    function resetSkillStateOnly() {
      activeTagEl = null;
      activeTagLabel = "";
      lastMatchCount = 0;
      activeSkillMatchedSet = null;
      skillTags.forEach((s) => s.classList.remove("is-skill-selected"));
      cards.forEach((c) => c.classList.remove("is-skill-match"));
      renderBanner();
    }

    function clearCrossFilter(shouldRender) {
      const wasActive = Boolean(activeSkillMatchedSet);
      resetSkillStateOnly();
      if (shouldRender && wasActive && typeof renderProjectsVisibility === "function") {
        currentProjectPage = 1;
        renderProjectsVisibility(true);
        if (typeof updateScrollProgress === "function") updateScrollProgress();
      }
    }

    window.__clearSkillCrossFilter = () => clearCrossFilter(false);
    window.__refreshSkillCrossFilter = renderBanner;

    function handleTagActivate(tagEl) {
      if (activeTagEl === tagEl) {
        clearCrossFilter(true);
        return;
      }

      const label = tagEl.textContent.trim();
      const tokens = resolveTokens(label.toLowerCase());
      const matched = cards.filter((card) => {
        const hay = card.textContent.toLowerCase();
        return tokens.some((tk) => hay.includes(tk));
      });

      if (!matched.length) {
        if (typeof showToast === "function") {
          showToast(
            isVi()
              ? `${label}: Đã áp dụng trong thực hành phân tích dữ liệu (repo hiện tại tập trung SQL/Python).`
              : `${label}: Working knowledge applied in tabular audits (repos showcase SQL/Python/dbt).`
          );
        }
        return;
      }

      activeTagEl = tagEl;
      activeTagLabel = label;
      lastMatchCount = matched.length;
      activeSkillMatchedSet = new Set(matched);
      skillTags.forEach((s) => s.classList.toggle("is-skill-selected", s === tagEl));
      cards.forEach((card) => {
        card.classList.toggle("is-skill-match", activeSkillMatchedSet.has(card));
      });

      currentProjectPage = 1;
      if (typeof renderProjectsVisibility === "function") {
        renderProjectsVisibility(true);
      }
      if (typeof updateScrollProgress === "function") updateScrollProgress();

      renderBanner();

      const target = document.getElementById("projects");
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 78;
        window.scrollTo({ top, behavior: "smooth" });
      }
      trackEvent("skill_cross_filter", { skill: label, matches: matched.length });
    }

    skillTags.forEach((tagEl) => {
      tagEl.setAttribute("role", "button");
      tagEl.setAttribute("tabindex", "0");
      tagEl.addEventListener("click", () => handleTagActivate(tagEl));
      tagEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleTagActivate(tagEl);
        }
      });
    });
  })();

  // 19c. Interactive DA Funnel What-If Simulator (projects/product-funnel.html)
  (function initFunnelWhatIfSimulator() {
    const root = document.getElementById("funnelWhatIfSimulator");
    const dropRange = document.getElementById("funnelDropoffRange");
    const loveRange = document.getElementById("funnelLoveRange");
    if (!root || !dropRange || !loveRange) return;

    const CATALOG_SESSIONS = 261231;
    const FUZZY_PDP = 162525;
    const FUZZY_CART = 69957;
    const FUZZY_CART_TO_ORDER = 23861 / 69957;
    const LOVE_BASE_SHARE = 26033 / CATALOG_SESSIONS;
    const LOVE_PDP_TO_CART = 14485 / 26033;
    const LOVE_CART_TO_ORDER = 4803 / 14485;
    const BASE_TOTAL_ORDERS = 23861 + 4803;

    let assumedAov = 50;
    const aovBtns = Array.from(root.querySelectorAll("[data-funnel-aov]"));

    const dropValEl = document.getElementById("funnelDropoffVal");
    const loveValEl = document.getElementById("funnelLoveVal");
    const deltaBadge = document.getElementById("funnelDeltaBadge");
    const fuzzyPdpText = document.getElementById("fuzzyPdpText");
    const fuzzyCartText = document.getElementById("fuzzyCartText");
    const fuzzyOrderText = document.getElementById("fuzzyOrderText");
    const fuzzyOrderBar = document.getElementById("fuzzyOrderBar");
    const lovePdpText = document.getElementById("lovePdpText");
    const lovePdpBar = document.getElementById("lovePdpBar");
    const loveCartText = document.getElementById("loveCartText");
    const loveCartBar = document.getElementById("loveCartBar");
    const loveOrderText = document.getElementById("loveOrderText");
    const loveOrderBar = document.getElementById("loveOrderBar");
    const totalEl = document.getElementById("funnelTotalOrders");
    const incEl = document.getElementById("funnelIncOrders");
    const revEl = document.getElementById("funnelRevLift");

    function fmtNum(n) {
      return Number(n).toLocaleString("en-US");
    }

    function updateSimulation() {
      const dropoff = Number(dropRange.value);
      const loveLiftPts = Number(loveRange.value);
      const vi = isVi();

      const dropRecovery = Math.max(0, 66 - dropoff) / 100;
      const fuzzyRate = FUZZY_CART_TO_ORDER + dropRecovery;
      const fuzzyOrders = Math.round(FUZZY_CART * fuzzyRate);

      const loveShare = LOVE_BASE_SHARE + loveLiftPts / 100;
      const lovePdp = Math.round(CATALOG_SESSIONS * loveShare);
      const loveCart = Math.round(lovePdp * LOVE_PDP_TO_CART);
      const loveRate = LOVE_CART_TO_ORDER + dropRecovery;
      const loveOrders = Math.round(loveCart * loveRate);

      const simTotal = fuzzyOrders + loveOrders;
      const incOrders = Math.max(0, simTotal - BASE_TOTAL_ORDERS);
      const revLift = incOrders * assumedAov;

      if (dropValEl) {
        dropValEl.textContent =
          dropoff === 66
            ? vi ? "66% (Gốc)" : "66% (Baseline)"
            : `${dropoff}%`;
      }
      if (loveValEl) {
        loveValEl.textContent = `+${loveLiftPts}% pts (${(loveShare * 100).toFixed(1)}%)`;
      }
      if (deltaBadge) {
        deltaBadge.textContent = vi ? `Tăng thêm: +${fmtNum(incOrders)} đơn` : `Delta: +${fmtNum(incOrders)} orders`;
      }

      if (fuzzyPdpText) fuzzyPdpText.textContent = `${fmtNum(FUZZY_PDP)} (62.2%)`;
      if (fuzzyCartText) fuzzyCartText.textContent = `${fmtNum(FUZZY_CART)} (43.0%)`;
      if (fuzzyOrderText) fuzzyOrderText.textContent = `${fmtNum(fuzzyOrders)} (${(fuzzyRate * 100).toFixed(1)}%)`;
      if (fuzzyOrderBar) fuzzyOrderBar.style.width = `${Math.min(100, (fuzzyOrders / FUZZY_PDP) * 100).toFixed(1)}%`;

      if (lovePdpText) lovePdpText.textContent = `${fmtNum(lovePdp)} (${(loveShare * 100).toFixed(1)}%)`;
      if (lovePdpBar) lovePdpBar.style.width = `${Math.min(100, (lovePdp / FUZZY_PDP) * 100).toFixed(1)}%`;
      if (loveCartText) loveCartText.textContent = `${fmtNum(loveCart)} (55.6%)`;
      if (loveCartBar) loveCartBar.style.width = `${Math.min(100, (loveCart / FUZZY_PDP) * 100).toFixed(1)}%`;
      if (loveOrderText) loveOrderText.textContent = `${fmtNum(loveOrders)} (${(loveRate * 100).toFixed(1)}%)`;
      if (loveOrderBar) loveOrderBar.style.width = `${Math.min(100, (loveOrders / FUZZY_PDP) * 100).toFixed(1)}%`;

      if (totalEl) totalEl.textContent = fmtNum(simTotal);
      if (incEl) incEl.textContent = `+${fmtNum(incOrders)}`;
      if (revEl) revEl.textContent = `+$${fmtNum(revLift)}`;
    }

    dropRange.addEventListener("input", updateSimulation);
    loveRange.addEventListener("input", updateSimulation);
    aovBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        assumedAov = Number(btn.getAttribute("data-funnel-aov")) || 50;
        aovBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        updateSimulation();
        trackEvent("funnel_aov_select", { aov: assumedAov });
      });
    });

    updateSimulation();
    window.__refreshFunnelWidget = updateSimulation;
  })();

  // 19d. Vim-Style Section Navigation (j / k / gg / G) & ? Cheat Sheet Modal
  (function initVimNavigation() {
    let modal = null;

    function buildCheatModal() {
      if (modal) return modal;
      modal = document.createElement("div");
      modal.id = "shortcutCheatModal";
      modal.className = "cheat-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "cheatModalTitle");
      modal.innerHTML = '<div class="cheat-dialog"><div class="cheat-head"><h3 id="cheatModalTitle">Keyboard Shortcuts</h3><button type="button" class="cheat-close" id="cheatCloseBtn">&times;</button></div><div class="cheat-list" id="cheatModalList"></div></div>';
      document.body.appendChild(modal);

      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeCheat();
      });
      const closeBtn = document.getElementById("cheatCloseBtn");
      if (closeBtn) closeBtn.addEventListener("click", closeCheat);
      renderCheatContent();
      return modal;
    }

    function renderCheatContent() {
      if (!modal) return;
      const vi = isVi();
      const titleEl = document.getElementById("cheatModalTitle");
      const listEl = document.getElementById("cheatModalList");
      if (titleEl) titleEl.textContent = vi ? "Phím tắt Điều hướng (Vim & Dev)" : "Keyboard Shortcuts (Vim & Dev)";
      if (!listEl) return;

      const rows = vi
        ? [
            [["j", "k"], "Nhảy xuống / lên từng mục trang"],
            [["g", "g"], "Cuộn nhanh lên đầu trang"],
            [["Shift", "G"], "Cuộn nhanh xuống cuối trang"],
            [["Shift", "X"], "Bật / tắt chế độ Schema X-Ray Overlay"],
            [["&larr;", "&rarr;"], "Chuyển ảnh khi đang mở Lightbox"],
            [["?"], "Mở / đóng bảng hướng dẫn phím tắt"],
            [["Esc"], "Đóng hộp thoại hoặc ảnh đang phóng to"],
          ]
        : [
            [["j", "k"], "Jump to next / previous page section"],
            [["g", "g"], "Scroll to top of page"],
            [["Shift", "G"], "Jump to bottom of page"],
            [["Shift", "X"], "Toggle Schema X-Ray blueprint overlay"],
            [["&larr;", "&rarr;"], "Previous / Next image in Lightbox"],
            [["?"], "Toggle this shortcuts cheat sheet"],
            [["Esc"], "Close modal or enlarged diagram"],
          ];

      listEl.innerHTML = rows
        .map(
          ([keys, desc]) =>
            `<div class="cheat-row"><span>${desc}</span><span class="cheat-keys">${keys
              .map((k) => `<kbd>${k}</kbd>`)
              .join("")}</span></div>`
        )
        .join("");
    }

    function openCheat() {
      buildCheatModal();
      renderCheatContent();
      modal.classList.add("is-open");
    }

    function closeCheat() {
      if (modal) modal.classList.remove("is-open");
    }

    window.__openCheatSheet = openCheat;
    window.__refreshCheatSheet = renderCheatContent;

    function getStops() {
      const els = Array.from(document.querySelectorAll("header.hero, section[id], .detail-header, .detail-block, footer"));
      return els.filter((el) => el.offsetParent !== null && !el.closest(".is-hidden"));
    }

    function jumpSection(dir) {
      const stops = getStops();
      if (!stops.length) return;
      const navOffset = 86;
      const curY = window.scrollY + navOffset + 8;

      if (dir > 0) {
        const next = stops.find((el) => el.getBoundingClientRect().top + window.scrollY > curY);
        if (next) {
          window.scrollTo({ top: next.getBoundingClientRect().top + window.scrollY - navOffset, behavior: "smooth" });
        }
      } else {
        const prev = [...stops].reverse().find((el) => el.getBoundingClientRect().top + window.scrollY < curY - 24);
        if (prev) {
          window.scrollTo({ top: Math.max(0, prev.getBoundingClientRect().top + window.scrollY - navOffset), behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    }

    let lastGTime = 0;
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const active = document.activeElement;
      const tag = (active && active.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || active?.isContentEditable) return;

      if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
        e.preventDefault();
        closeCheat();
        return;
      }

      if (e.key === "?") {
        e.preventDefault();
        if (modal && modal.classList.contains("is-open")) closeCheat();
        else openCheat();
        return;
      }

      if (document.querySelector(".lightbox-backdrop.is-open")) return;

      if (e.key === "j" && !e.shiftKey) {
        e.preventDefault();
        jumpSection(1);
      } else if (e.key === "k" && !e.shiftKey) {
        e.preventDefault();
        jumpSection(-1);
      } else if (e.key === "g" && !e.shiftKey) {
        const now = Date.now();
        if (now - lastGTime < 650) {
          e.preventDefault();
          lastGTime = 0;
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          lastGTime = now;
        }
      } else if (e.key === "G" && e.shiftKey) {
        e.preventDefault();
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
      }
    });
  })();
})();

// --- DYNAMIC CERTIFICATIONS RENDERER & FILTER ---
(function initCertifications() {
  const CERTIFICATIONS_DATA = [
    {
      title: "Google Advanced Data Analytics Professional Certificate (v.2)",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.credly.com/badges/a9af9c8d-f25a-4c7a-8ad6-629b83f2ea93/public_url",
      logoType: "google"
    },
    {
      title: "Google Data Analytics Professional Certificate (v.3)",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.credly.com/badges/68e1f325-f29c-4998-be7f-bd7fdf9a663a/public_url",
      logoType: "google"
    },
    {
      title: "The Power of Statistics",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/071O7F04NYJX",
      logoType: "google"
    },
    {
      title: "Google Data Analytics",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/specialization/S9TSGXMAOI4B",
      logoType: "google"
    },
    {
      title: "Google Business Intelligence Professional Certificate (v.2)",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.credly.com/go/zwGdQCRW",
      logoType: "google"
    },
    {
      title: "Analyze Data to Answer Questions",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/8984Z491G2AL",
      logoType: "google"
    },
    {
      title: "Go Beyond the Numbers: Translate Data into Insights",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/AYPBJLF0JD76",
      logoType: "google"
    },
    {
      title: "Process Data from Dirty to Clean",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/YIM8R8YHM9MC",
      logoType: "google"
    },
    {
      title: "Prepare Data for Exploration",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/VECTIOS68E5Y",
      logoType: "google"
    },
    {
      title: "Ask Questions to Make Data-Driven Decisions",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/HHQHBOWB0BM0",
      logoType: "google"
    },
    {
      title: "Accelerate Your Job Search with AI",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/OIH4IJB0SKO7",
      logoType: "google"
    },
    {
      title: "Decisions, Decisions: Dashboards and Reports",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/AWUOAK2AV2AH",
      logoType: "google"
    },
    {
      title: "The Path to Insights: Data Models and Pipelines",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/UF97F9MVNBZY",
      logoType: "google"
    },
    {
      title: "Crash Course on Python",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/X4DJM6582U3V",
      logoType: "google"
    },
    {
      title: "Hello, Python!",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/RPT5YM8C5OUB",
      logoType: "google"
    },
    {
      title: "Introducing Data Analytics and Analytical Thinking",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/FAPM23DP4VVR",
      logoType: "google"
    },
    {
      title: "Foundations of Project Management",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/SZZK8YHB8NAF",
      logoType: "google"
    },
    {
      title: "Foundations of Business Intelligence",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/RJM167UP6L8Y",
      logoType: "google"
    },
    {
      title: "Foundations of Digital Marketing and E-commerce",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/HUGJ9TW9OEBB",
      logoType: "google"
    },
    {
      title: "Foundations of Data Science",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/certificate/SHYRYBGRTMYA",
      logoType: "google"
    },
    {
      title: "Foundations: Data, Data, Everywhere",
      issuer: "Google",
      date: "Dec 2026",
      url: "https://www.coursera.org/account/accomplishments/certificate/QAMWAVE13Y6I",
      logoType: "google"
    },
    {
      title: "AI Career Readiness Training",
      issuer: "ASEAN Foundation",
      date: "Nov 2026",
      url: "images/certs/asean_ai_career_readiness.jpg",
      logoType: "image",
      logoSrc: "images/certs/logo-asean.png"
    },
    {
      title: "dbt Fundamentals — Verified Credential",
      issuer: "dbt Labs",
      date: "Verified",
      url: "https://credentials.getdbt.com/daf3523f-38ca-48fe-9b95-548d6ca7da8d",
      logoType: "image",
      logoSrc: "images/certs/logo-dbt.svg"
    }
  ];

  const LOGO_SVGS = {
    google: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.14H1.03v3.14C3.04 21.14 7.21 24 12 24Z"/><path fill="#FBBC05" d="M5.03 14.01c-.25-.73-.39-1.52-.39-2.34 0-.82.14-1.61.39-2.34V6.19H1.03A11.97 11.97 0 0 0 0 11.67c0 1.94.46 3.77 1.03 5.48l4-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.04 2.86 1.03 6.86l4 3.14c.98-2.95 3.73-5.25 6.97-5.25Z"/></svg>`
  };

  const filterBar = document.getElementById("cert-filter-bar");
  const grid = document.getElementById("cert-grid");
  const pagination = document.getElementById("cert-pagination");
  const badge = document.getElementById("cert-verified-badge");
  if (!filterBar || !grid) return;

  function syncCertBadge() {
    if (!badge) return;
    badge.textContent =
      currentLang === "vi"
        ? `${CERTIFICATIONS_DATA.length} chứng chỉ`
        : `${CERTIFICATIONS_DATA.length} verified`;
  }
  syncCertBadge();

  const ITEMS_PER_PAGE = 6;
  let activeIssuer = "All";
  let currentPage = 1;

  function getIssuerCounts() {
    const counts = { All: CERTIFICATIONS_DATA.length };
    CERTIFICATIONS_DATA.forEach((c) => {
      counts[c.issuer] = (counts[c.issuer] || 0) + 1;
    });
    return counts;
  }

  function renderLogo(cert) {
    if (cert.logoType === "google" && LOGO_SVGS.google) {
      return LOGO_SVGS.google;
    }
    if (cert.logoType === "image" && cert.logoSrc) {
      return `<img src="${cert.logoSrc}" alt="${cert.issuer} logo" loading="lazy">`;
    }
    return `<span class="cert-logo-text">${cert.logoText || cert.issuer}</span>`;
  }

  function renderFilters() {
    const counts = getIssuerCounts();
    const issuers = Object.keys(counts);
    filterBar.innerHTML = issuers
      .map((issuer) => {
        const isActive = issuer === activeIssuer;
        const label = issuer === "All" && currentLang === "vi" ? "Tất cả" : issuer;
        return `<button type="button" class="cert-filter-pill${isActive ? " active" : ""}" data-issuer="${issuer}" role="tab" aria-selected="${isActive}">
          <span>${label}</span>
          <span class="cert-filter-count">${counts[issuer]}</span>
        </button>`;
      })
      .join("");
  }

  function renderPagination(totalItems) {
    if (!pagination) return;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    if (totalPages <= 1) {
      pagination.innerHTML = "";
      return;
    }

    const pagesHtml = Array.from({ length: totalPages }, (_, idx) => {
      const page = idx + 1;
      const isActive = page === currentPage;
      return `<button type="button" class="cert-page-btn${isActive ? " active" : ""}" data-page="${page}" aria-current="${isActive ? "page" : "false"}">${page}</button>`;
    }).join("");

    const prevLabel = currentLang === "vi" ? "&#8592; Trước" : "&#8592; Prev";
    const nextLabel = currentLang === "vi" ? "Tiếp &#8594;" : "Next &#8594;";

    pagination.innerHTML = `
      <button type="button" class="cert-page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>${prevLabel}</button>
      ${pagesHtml}
      <button type="button" class="cert-page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>${nextLabel}</button>
    `;
  }

  function renderCards() {
    const filtered =
      activeIssuer === "All"
        ? CERTIFICATIONS_DATA
        : CERTIFICATIONS_DATA.filter((c) => c.issuer === activeIssuer);

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const list = filtered.slice(start, start + ITEMS_PER_PAGE);
    const verifyLabel = currentLang === "vi" ? "Xác thực &#8599;" : "Verify &#8599;";

    grid.innerHTML = list
      .map(
        (cert) => `
      <article class="card cert-card">
        <div class="cert-card-top">
          <div class="cert-logo-box">${renderLogo(cert)}</div>
          <div class="cert-meta">
            <h3 class="cert-title" title="${cert.title}">${cert.title}</h3>
            <span class="cert-issuer-line">${cert.issuer}</span>
          </div>
        </div>
        <div class="cert-card-footer">
          <span class="cert-date">${cert.date}</span>
          <a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">${verifyLabel}</a>
        </div>
      </article>`
      )
      .join("");

    renderPagination(filtered.length);
  }

  window.__refreshCertBadge = function () {
    syncCertBadge();
    renderFilters();
    renderCards();
  };

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".cert-filter-pill");
    if (!btn) return;
    activeIssuer = btn.dataset.issuer || "All";
    currentPage = 1;
    renderFilters();
    renderCards();
  });

  if (pagination) {
    pagination.addEventListener("click", (e) => {
      const btn = e.target.closest(".cert-page-btn");
      if (!btn || btn.disabled) return;
      const nextPage = Number(btn.dataset.page);
      if (!Number.isFinite(nextPage) || nextPage < 1) return;
      currentPage = nextPage;
      renderCards();
    });
  }

  renderFilters();
  renderCards();
})();

// --- ABOUT PROFILE SQL VIEW ---
(function initProfileSqlView() {
  const modeBtns = document.querySelectorAll(".about-mode-btn[data-about-mode]");
  const summaryPanel = document.getElementById("aboutPanelSummary");
  const sqlPanel = document.getElementById("aboutPanelSql");
  const presetsWrap = document.getElementById("aboutSqlPresets");
  const editorEl = document.getElementById("aboutSqlEditor");
  const runBtn = document.getElementById("aboutSqlRunBtn");
  const resetBtn = document.getElementById("aboutSqlResetBtn");
  const dotEl = document.getElementById("aboutSqlDot");
  const statusEl = document.getElementById("aboutSqlStatus");
  const schemaBtn = document.getElementById("aboutSqlSchemaBtn");
  const schemaLabelEl = document.getElementById("aboutSqlSchemaLabel");
  const schemaDrawerEl = document.getElementById("aboutSqlSchema");
  const shortcutEl = document.getElementById("aboutSqlShortcut");
  const metaEl = document.getElementById("aboutSqlMeta");
  const errorEl = document.getElementById("aboutSqlError");
  const tableEl = document.getElementById("aboutSqlTable");
  if (
    !modeBtns.length ||
    !summaryPanel ||
    !sqlPanel ||
    !presetsWrap ||
    !editorEl ||
    !runBtn ||
    !metaEl ||
    !tableEl
  ) {
    return;
  }

  const SQL_JS_CDN_BASE = "https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/";
  const MAX_RENDER_ROWS = 100;

  const DW_TABLES = [
    {
      name: "mart_candidate_profile",
      columns: ["name", "target_roles", "education", "location", "languages"],
      ddl: `CREATE TABLE mart_candidate_profile (
        name TEXT NOT NULL,
        target_roles TEXT NOT NULL,
        education TEXT NOT NULL,
        location TEXT NOT NULL,
        languages TEXT NOT NULL
      );`,
      insertSql: "INSERT INTO mart_candidate_profile (name, target_roles, education, location, languages) VALUES (?, ?, ?, ?, ?);",
      rows: [
        [
          "Ao Minh Tâm",
          "DA / DE / Analytics Engineer Intern",
          "HCMUNRE (IT Year 3, 2024–2028)",
          "Ho Chi Minh City, VN",
          "Vietnamese (Native), English (Intermediate)",
        ],
      ],
    },
    {
      name: "dim_experience",
      columns: ["entry_order", "period", "start_year", "entry_type", "role", "organization", "track", "highlights"],
      ddl: `CREATE TABLE dim_experience (
        entry_order INTEGER PRIMARY KEY,
        period TEXT NOT NULL,
        start_year INTEGER NOT NULL,
        entry_type TEXT NOT NULL,
        role TEXT NOT NULL,
        organization TEXT NOT NULL,
        track TEXT NOT NULL,
        highlights TEXT NOT NULL
      );`,
      insertSql: "INSERT INTO dim_experience (entry_order, period, start_year, entry_type, role, organization, track, highlights) VALUES (?, ?, ?, ?, ?, ?, ?, ?);",
      rows: [
        [
          1,
          "2024 – Expected 2028",
          2024,
          "Education",
          "B.Sc. Information Technology (Year 3)",
          "HCMUNRE",
          "DBMS · SQL · Modeling · Cloud ELT",
          "Coursework & labs in Relational DBMS, Kimball modeling, Python analytics, and cloud data workflows.",
        ],
        [
          2,
          "2026",
          2026,
          "Cloud Program",
          "AWS First Cloud Journey (FCJ) Trainee",
          "AWS Community Program",
          "S3 · SQS · CloudFormation · Redshift",
          "Applied FCJ cloud patterns to build an event-driven, idempotent ELT pipeline processing 99,441 Olist orders at $0 idle compute.",
        ],
        [
          3,
          "Jan 2027 – Present",
          2027,
          "Internship",
          "Data Engineer Intern",
          "Reputyze Asia",
          "Data Pipelines · PostgreSQL · Reliability",
          "Incoming Data Engineer Intern supporting data pipeline engineering, relational database workflows, and platform data reliability.",
        ],
      ],
    },
    {
      name: "stg_technical_skills",
      columns: ["domain_order", "domain", "hands_on", "working_knowledge"],
      ddl: `CREATE TABLE stg_technical_skills (
        domain_order INTEGER PRIMARY KEY,
        domain TEXT NOT NULL,
        hands_on TEXT NOT NULL,
        working_knowledge TEXT NOT NULL
      );`,
      insertSql: "INSERT INTO stg_technical_skills (domain_order, domain, hands_on, working_knowledge) VALUES (?, ?, ?, ?);",
      rows: [
        [1, "Analytics & BI", "Python (Pandas, NumPy), SQL, Plotly, Seaborn", "Power BI (DAX), Excel, mlxtend (Apriori)"],
        [2, "Cloud & Warehouse", "AWS S3, SQS + DLQ, Redshift Serverless", "CloudFormation (IaC), CloudWatch/SNS, Snowflake, DuckDB"],
        [3, "Orchestration & CI", "Apache Airflow 3, dbt Core & MetricFlow, Star Schema", "Docker, GitHub Actions CI, Unittest / Pytest"],
      ],
    },
    {
      name: "dim_projects",
      columns: ["id", "title", "category", "tier", "featured", "timeline", "primary_metric", "stack"],
      ddl: `CREATE TABLE dim_projects (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        tier TEXT NOT NULL,
        featured INTEGER NOT NULL,
        timeline TEXT NOT NULL,
        primary_metric TEXT NOT NULL,
        stack TEXT NOT NULL
      );`,
      insertSql: "INSERT INTO dim_projects (id, title, category, tier, featured, timeline, primary_metric, stack) VALUES (?, ?, ?, ?, ?, ?, ?, ?);",
      rows: [
        ["aws-data-pipeline", "AWS E-Commerce Modern Data Pipeline", "DE", "flagship", 1, "Oct – Nov 2026", "99,441 orders · 36 MetricFlow KPIs · 161 dbt tests · $0 idle compute", "AWS CloudFormation, S3 / SQS + DLQ, Redshift & DuckDB, Airflow 3 & dbt MetricFlow"],
        ["data-pipeline", "Automated Cloud ELT (Snowflake & dbt)", "DE", "flagship", 1, "Jun 2026", "Star Schema marts (fct_orders) · automated key-integrity checks", "Snowflake, dbt Core, Airflow (Cosmos), Docker & SQL"],
        ["rfm-segmentation", "Customer 360 & Dynamic RFM Segmentation", "DA", "case_study", 1, "Sep 2026", ">53% revenue ($3.45M+) from <29% VIPs across 17,415 buyers", "Python, Pandas & NumPy, Seaborn, squarify"],
        ["product-funnel", "Product & Conversion Funnel Diagnostics", "DA", "case_study", 1, "Sep 2026", "66% checkout drop-off across 261,231 sessions · Love Bear 55.6% cart rate", "Python, Plotly (Funnel), Pandas & NumPy, Seaborn"],
        ["cohort-retention", "Cohort & Customer Retention Dynamics", "DA", "case_study", 0, "Sep 2026", "1%–3% M1 B2C repeat rate vs. 5%–6% M5/M8 B2B restock cycles", "Python, Pandas & NumPy, Seaborn, Matplotlib"],
        ["user-journey-sankey", "User Journey & Traffic Flow Sankey", "DA", "case_study", 0, "Sep 2026", "261,231 engaged sessions mapped (from 1.18M+ pageviews after filtering 211,640 bounces)", "Python, Plotly (Sankey), Pandas, NumPy"],
        ["market-basket", "Market Basket & Bundling Strategy", "DA", "case_study", 0, "Aug – Sep 2026", "4.25x lift bundles (45% confidence) across 25,728 orders", "Python, mlxtend (Apriori), Pandas, Seaborn"],
        ["abc-inventory", "Customer Profitability (Pareto ABC)", "DA", "case_study", 0, "Sep 2026", "2,254 Group A VIPs (12.94%) drive 80% of profit; 1,754 left uncovered by 500-gift cap", "Python, Pandas & NumPy, Seaborn, Matplotlib"],
        ["pareto-revenue", "E-Commerce Revenue Pareto (80/20)", "DA", "case_study", 0, "Sep 2026", "80.4% net revenue from 2 of 4 catalog SKUs across 32,313 orders", "Python, Pandas & NumPy, Matplotlib, Seaborn"],
        ["olist-dbt-ae-lab", "Olist dbt Analytics Engineering Lab", "DE", "practice_lab", 0, "Dec 2026", "14 dbt models · 115 data tests · 3 unit tests · 2 enforced contracts · SCD2", "dbt Core 1.12, DuckDB, Model Contracts, SQLFluff"],
      ],
    },
    {
      name: "fct_portfolio_highlights",
      columns: ["scope", "metric_focus", "verified_output"],
      ddl: `CREATE TABLE fct_portfolio_highlights (
        scope TEXT NOT NULL,
        metric_focus TEXT NOT NULL,
        verified_output TEXT NOT NULL
      );`,
      insertSql: "INSERT INTO fct_portfolio_highlights (scope, metric_focus, verified_output) VALUES (?, ?, ?);",
      rows: [
        ["AWS Event-Driven ELT (v5.4.0)", "Pipeline & Governance", "99,441 orders · 36 MetricFlow KPIs · 161 dbt tests · $0 idle compute"],
        ["Olist dbt AE Practice Lab", "Pure AE Craft (dbt 1.12)", "14 models · 115 data tests · 3 unit tests · 2 enforced contracts · SCD2"],
        ["Customer 360 & RFM", "VIP Concentration", "17,415 buyers · <29% VIPs drive >53% revenue ($3.45M+)"],
        ["Product Funnel Diagnostics", "Checkout Bottleneck", "261,231 sessions · 66% checkout drop-off · Love Bear 55.6% cart rate"],
        ["Credentials & Training", "Verified Badges", "23 certificates (Google, dbt Labs, ASEAN Foundation)"],
      ],
    },
  ];

  const PRESETS = {
    candidate: {
      labelEn: "Candidate",
      labelVi: "Hồ sơ",
      sql: "SELECT name, target_roles, education, location, languages\nFROM mart_candidate_profile;",
      cols: ["name", "target_roles", "education", "location", "languages"],
      rows: DW_TABLES[0].rows,
    },
    experience: {
      labelEn: "Experience",
      labelVi: "Kinh nghiệm",
      sql: "SELECT period, entry_type, role, organization, track\nFROM dim_experience\nORDER BY start_year DESC, entry_order;",
      cols: ["period", "entry_type", "role", "organization", "track"],
      rows: DW_TABLES[1].rows
        .slice()
        .sort((a, b) => b[2] - a[2] || a[0] - b[0])
        .map((r) => [r[1], r[3], r[4], r[5], r[6]]),
    },
    projects: {
      labelEn: "Projects by category",
      labelVi: "Dự án theo nhóm",
      sql: "SELECT category, tier, COUNT(*) AS project_count,\n       GROUP_CONCAT(title, ' · ') AS projects\nFROM dim_projects\nGROUP BY category, tier\nORDER BY category DESC, project_count DESC;",
      cols: ["category", "tier", "project_count", "projects"],
      rows: [
        [
          "DE",
          "flagship",
          2,
          "AWS E-Commerce Modern Data Pipeline · Automated Cloud ELT (Snowflake & dbt)",
        ],
        ["DE", "practice_lab", 1, "Olist dbt Analytics Engineering Lab"],
        [
          "DA",
          "case_study",
          7,
          "Customer 360 & Dynamic RFM Segmentation · Product & Conversion Funnel Diagnostics · Cohort & Customer Retention Dynamics · User Journey & Traffic Flow Sankey · Market Basket & Bundling Strategy · Customer Profitability (Pareto ABC) · E-Commerce Revenue Pareto (80/20)",
        ],
      ],
    },
    stack: {
      labelEn: "Core stack",
      labelVi: "Công nghệ lõi",
      sql: "SELECT domain, hands_on, working_knowledge\nFROM stg_technical_skills\nORDER BY domain_order;",
      cols: ["domain", "hands_on", "working_knowledge"],
      rows: DW_TABLES[2].rows.map((r) => [r[1], r[2], r[3]]),
    },
    highlights: {
      labelEn: "Verified highlights",
      labelVi: "Số liệu xác thực",
      sql: "SELECT scope, metric_focus, verified_output\nFROM fct_portfolio_highlights;",
      cols: ["scope", "metric_focus", "verified_output"],
      rows: DW_TABLES[4].rows,
    },
  };

  let activePreset = "candidate";
  let engineState = "idle"; // "idle" | "loading" | "ready" | "fallback"
  let dbInstance = null;
  let dbPromise = null;
  let lastRender = {
    cols: PRESETS.candidate.cols,
    rows: PRESETS.candidate.rows,
    elapsedMs: null,
    truncated: false,
    liveEngine: false,
  };

  function escapeHtml(val) {
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setError(message) {
    if (!errorEl) return;
    if (!message) {
      errorEl.textContent = "";
      errorEl.hidden = true;
      return;
    }
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function loadExternalScript(src, timeoutMs) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing && typeof window.initSqlJs === "function") {
        resolve();
        return;
      }
      if (existing) {
        existing.remove();
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      let settled = false;
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        script.remove();
        reject(new Error("Timed out loading SQLite WASM"));
      }, timeoutMs || 10000);

      script.onload = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        if (typeof window.initSqlJs === "function") {
          resolve();
        } else {
          reject(new Error("initSqlJs global unavailable"));
        }
      };

      script.onerror = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        script.remove();
        reject(new Error("Failed to load sql.js script"));
      };

      document.head.appendChild(script);
    });
  }

  function ensureSqlDb() {
    if (dbInstance) return Promise.resolve(dbInstance);
    if (dbPromise) return dbPromise;

    engineState = "loading";
    renderUiChrome();

    dbPromise = (async () => {
      try {
        if (typeof window.initSqlJs !== "function") {
          await loadExternalScript(`${SQL_JS_CDN_BASE}sql-wasm.js`, 10000);
        }
        const SQL = await window.initSqlJs({
          locateFile: (file) => `${SQL_JS_CDN_BASE}${file}`,
        });
        const db = new SQL.Database();
        DW_TABLES.forEach((tbl) => {
          db.run(tbl.ddl);
          tbl.rows.forEach((row) => db.run(tbl.insertSql, row));
        });
        dbInstance = db;
        engineState = "ready";
        renderUiChrome();
        return db;
      } catch (err) {
        dbPromise = null;
        engineState = "fallback";
        renderUiChrome();
        throw err;
      }
    })();

    return dbPromise;
  }

  function stripCommentsAndLiterals(rawSql) {
    let uncommented = "";
    let strippedLiterals = "";
    let i = 0;
    const len = rawSql.length;

    while (i < len) {
      const ch = rawSql[i];
      const next = i + 1 < len ? rawSql[i + 1] : "";

      if (ch === "-" && next === "-") {
        i += 2;
        while (i < len && rawSql[i] !== "\n") i += 1;
        uncommented += " ";
        strippedLiterals += " ";
        continue;
      }

      if (ch === "/" && next === "*") {
        i += 2;
        while (i < len && !(rawSql[i] === "*" && rawSql[i + 1] === "/")) i += 1;
        i += 2;
        uncommented += " ";
        strippedLiterals += " ";
        continue;
      }

      if (ch === "'" || ch === '"') {
        const quote = ch;
        let lit = ch;
        i += 1;
        while (i < len) {
          const qch = rawSql[i];
          lit += qch;
          if (qch === quote) {
            if (i + 1 < len && rawSql[i + 1] === quote) {
              lit += quote;
              i += 2;
              continue;
            }
            i += 1;
            break;
          }
          i += 1;
        }
        uncommented += lit;
        strippedLiterals += `${quote}x${quote}`;
        continue;
      }

      uncommented += ch;
      strippedLiterals += ch;
      i += 1;
    }

    return { uncommented: uncommented.trim(), strippedLiterals: strippedLiterals.trim() };
  }

  function validateReadOnlySql(rawSql) {
    const vi = currentLang === "vi";
    const { uncommented, strippedLiterals } = stripCommentsAndLiterals(rawSql || "");
    if (!uncommented) {
      return {
        ok: false,
        message: vi ? "Vui lòng nhập câu truy vấn SQL (SELECT / WITH)." : "Enter a SQL query starting with SELECT or WITH.",
      };
    }

    const normalizedStripped = strippedLiterals.replace(/;+\s*$/, "");
    if (normalizedStripped.includes(";")) {
      return {
        ok: false,
        message: vi
          ? "Sandbox chỉ chạy từng câu truy vấn đơn (không hỗ trợ nhiều lệnh ;)."
          : "Read-only sandbox executes a single statement at a time.",
      };
    }

    if (/\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE|ATTACH|DETACH|PRAGMA|VACUUM|REINDEX)\b/i.test(normalizedStripped)) {
      return {
        ok: false,
        message: vi
          ? "Sandbox chỉ đọc (read-only): chỉ hỗ trợ truy vấn SELECT / WITH / EXPLAIN."
          : "Read-only sandbox: write/DDL statements are disabled (SELECT / WITH / EXPLAIN only).",
      };
    }

    if (!/^(SELECT|WITH|EXPLAIN)\b/i.test(uncommented)) {
      return {
        ok: false,
        message: vi
          ? "Chỉ hỗ trợ truy vấn bắt đầu bằng SELECT, WITH hoặc EXPLAIN."
          : "Only SELECT, WITH, or EXPLAIN queries are supported.",
      };
    }

    return { ok: true };
  }

  function renderTable(cols, rows) {
    if (!cols.length) {
      tableEl.innerHTML = "";
      return;
    }
    const vi = currentLang === "vi";
    const headHtml = `<thead><tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>`;
    if (!rows.length) {
      tableEl.innerHTML = `${headHtml}<tbody><tr><td colspan="${cols.length}">${
        vi ? "Không có dòng dữ liệu khớp điều kiện." : "0 rows returned."
      }</td></tr></tbody>`;
      return;
    }
    const bodyHtml = rows
      .map(
        (row) =>
          `<tr>${row
            .map((cell) =>
              cell === null || cell === undefined
                ? `<td><span class="profile-sql-null">NULL</span></td>`
                : `<td>${escapeHtml(cell)}</td>`
            )
            .join("")}</tr>`
      )
      .join("");
    tableEl.innerHTML = `${headHtml}<tbody>${bodyHtml}</tbody>`;
  }

  function renderMeta() {
    const vi = currentLang === "vi";
    const count = lastRender.rows.length;
    const rowLabel = vi ? `${count} dòng` : `${count} ${count === 1 ? "row" : "rows"}`;
    const capNote = lastRender.truncated
      ? vi
        ? ` (hiển thị ${MAX_RENDER_ROWS} dòng đầu)`
        : ` (first ${MAX_RENDER_ROWS} shown)`
      : "";

    if (lastRender.liveEngine && lastRender.elapsedMs !== null) {
      metaEl.textContent = `✓ ${rowLabel}${capNote} · ${lastRender.elapsedMs.toFixed(1)} ms · SQLite WASM`;
    } else {
      metaEl.textContent = vi
        ? `${rowLabel}${capNote} · dữ liệu preset`
        : `${rowLabel}${capNote} · preset snapshot`;
    }
  }

  function renderSchemaDrawer() {
    if (!schemaDrawerEl) return;
    schemaDrawerEl.innerHTML = DW_TABLES.map(
      (tbl) =>
        `<button type="button" class="profile-sql-schema-item" data-sql-table="${escapeHtml(tbl.name)}">
          <span class="profile-sql-schema-table">${escapeHtml(tbl.name)}</span>
          <span class="profile-sql-schema-cols">${escapeHtml(tbl.columns.join(" · "))}</span>
        </button>`
    ).join("");
  }

  function renderUiChrome() {
    const vi = currentLang === "vi";

    if (dotEl && statusEl) {
      dotEl.classList.remove("is-ready", "is-fallback");
      if (engineState === "ready") {
        dotEl.classList.add("is-ready");
        statusEl.textContent = vi ? "· đã kết nối (SQLite WASM)" : "· connected (SQLite WASM)";
      } else if (engineState === "loading") {
        statusEl.textContent = vi ? "· đang tải SQLite WASM..." : "· loading SQLite WASM...";
      } else if (engineState === "fallback") {
        dotEl.classList.add("is-fallback");
        statusEl.textContent = vi ? "· chế độ preset (offline)" : "· preset mode (offline)";
      } else {
        statusEl.textContent = vi ? "· sẵn sàng" : "· ready";
      }
    }

    if (schemaLabelEl) schemaLabelEl.textContent = vi ? "lược đồ bảng" : "schema";
    if (runBtn && !runBtn.disabled) runBtn.textContent = vi ? "▶ Chạy" : "▶ Run";
    if (resetBtn) resetBtn.textContent = vi ? "Đặt lại" : "Reset";
    if (shortcutEl) shortcutEl.textContent = "Ctrl+Enter";

    presetsWrap.innerHTML = Object.keys(PRESETS)
      .map((key) => {
        const item = PRESETS[key];
        const isActive = key === activePreset;
        const label = vi ? item.labelVi : item.labelEn;
        return `<button type="button" class="profile-sql-preset${isActive ? " is-active" : ""}" data-sql-preset="${key}" aria-pressed="${isActive}">${label}</button>`;
      })
      .join("");

    renderMeta();
  }

  function executeLiveSql(sqlText) {
    const check = validateReadOnlySql(sqlText);
    if (!check.ok) {
      setError(check.message);
      return false;
    }

    setError("");
    const t0 = performance.now();
    let stmt = null;
    try {
      stmt = dbInstance.prepare(sqlText);
      const cols = stmt.getColumnNames();
      const rows = [];
      let truncated = false;
      while (stmt.step()) {
        if (rows.length >= MAX_RENDER_ROWS) {
          truncated = true;
          break;
        }
        rows.push(stmt.get());
      }
      const elapsedMs = Math.max(0.1, performance.now() - t0);
      lastRender = { cols, rows, elapsedMs, truncated, liveEngine: true };
      renderTable(cols, rows);
      renderMeta();
      return true;
    } catch (err) {
      setError(err && err.message ? `SQLite error: ${err.message}` : "Invalid SQL query.");
      return false;
    } finally {
      if (stmt) stmt.free();
    }
  }

  function autoResizeEditor() {
    if (sqlPanel.hidden) return;
    editorEl.style.height = "auto";
    editorEl.style.height = `${Math.min(Math.max(editorEl.scrollHeight + 2, 92), 240)}px`;
  }

  function applyPreset(key, options) {
    const opts = options || {};
    const spec = PRESETS[key] || PRESETS.candidate;
    activePreset = key in PRESETS ? key : "candidate";
    editorEl.value = spec.sql;
    autoResizeEditor();
    setError("");
    renderUiChrome();

    if (dbInstance) {
      executeLiveSql(spec.sql);
    } else {
      lastRender = {
        cols: spec.cols,
        rows: spec.rows,
        elapsedMs: null,
        truncated: false,
        liveEngine: false,
      };
      renderTable(spec.cols, spec.rows);
      renderMeta();
    }

    if (opts.track !== false) {
      trackEvent("about_sql_preset", { preset: activePreset });
    }
  }

  async function handleRunClick() {
    const sqlText = editorEl.value;
    const matchedPreset = Object.keys(PRESETS).find((k) => PRESETS[k].sql.trim() === sqlText.trim());
    activePreset = matchedPreset || "";
    renderUiChrome();

    const check = validateReadOnlySql(sqlText);
    if (!check.ok) {
      setError(check.message);
      return;
    }

    if (dbInstance) {
      if (executeLiveSql(sqlText)) {
        trackEvent("about_sql_run", { custom: !matchedPreset });
      }
      return;
    }

    const vi = currentLang === "vi";
    runBtn.disabled = true;
    runBtn.textContent = vi ? "Đang tải..." : "Loading...";
    try {
      await ensureSqlDb();
      if (executeLiveSql(sqlText)) {
        trackEvent("about_sql_run", { custom: !matchedPreset });
      }
    } catch (_) {
      if (matchedPreset) {
        applyPreset(matchedPreset, { track: false });
      } else {
        setError(
          vi
            ? "Không thể tải SQLite WASM (offline/chặn CDN). Bạn vẫn có thể dùng các preset phía trên."
            : "Could not load SQLite WASM offline. Static presets above remain available."
        );
      }
    } finally {
      runBtn.disabled = false;
      renderUiChrome();
    }
  }

  function setMode(mode) {
    const showSql = mode === "sql";
    modeBtns.forEach((btn) => {
      const match = btn.getAttribute("data-about-mode") === mode;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });
    summaryPanel.hidden = showSql;
    sqlPanel.hidden = !showSql;

    if (showSql) {
      if (!editorEl.value.trim()) {
        applyPreset(activePreset || "candidate", { track: false });
      } else {
        autoResizeEditor();
        renderUiChrome();
      }
      if (!dbInstance && engineState === "idle") {
        ensureSqlDb()
          .then(() => {
            if (!sqlPanel.hidden && editorEl.value.trim()) {
              executeLiveSql(editorEl.value);
            }
          })
          .catch(() => {});
      }
    }

    trackEvent("about_view_mode", { mode });
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-about-mode") || "summary";
      setMode(mode);
    });
  });

  presetsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".profile-sql-preset");
    if (!btn) return;
    const key = btn.getAttribute("data-sql-preset");
    if (!key || !(key in PRESETS)) return;
    applyPreset(key, { track: true });
  });

  if (schemaBtn && schemaDrawerEl) {
    schemaBtn.addEventListener("click", () => {
      const nextOpen = schemaDrawerEl.hidden;
      schemaDrawerEl.hidden = !nextOpen;
      schemaBtn.setAttribute("aria-expanded", String(nextOpen));
    });

    schemaDrawerEl.addEventListener("click", (e) => {
      const item = e.target.closest(".profile-sql-schema-item");
      if (!item) return;
      const tbl = item.getAttribute("data-sql-table");
      if (!tbl) return;
      activePreset = "";
      editorEl.value = `SELECT *\nFROM ${tbl}\nLIMIT 10;`;
      autoResizeEditor();
      schemaDrawerEl.hidden = true;
      schemaBtn.setAttribute("aria-expanded", "false");
      handleRunClick();
    });
  }

  runBtn.addEventListener("click", handleRunClick);

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      applyPreset(activePreset || "candidate", { track: false });
    });
  }

  editorEl.addEventListener("input", autoResizeEditor);

  editorEl.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleRunClick();
    }
  });

  function checkSqlDeepLink() {
    const h = (window.location.hash || "").toLowerCase();
    if (h === "#sql" || h === "#about-sql") {
      setMode("sql");
      const aboutSec = document.getElementById("about");
      if (aboutSec) {
        aboutSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  window.addEventListener("hashchange", checkSqlDeepLink);

  window.__refreshAboutQuery = function refreshAboutQueryLang() {
    renderUiChrome();
    if (!lastRender.liveEngine && lastRender.rows.length === 0) {
      renderTable(lastRender.cols, lastRender.rows);
    }
  };

  renderSchemaDrawer();
  applyPreset("candidate", { track: false });
  checkSqlDeepLink();
})();

// --- EXPERIENCE CATEGORY TABS ---
(function initExperienceTabs() {
  const tabs = Array.from(document.querySelectorAll(".exp-tab[data-exp-tab]"));
  const panels = Array.from(document.querySelectorAll(".exp-panel[data-exp-panel]"));
  if (!tabs.length || !panels.length) return;

  function activateTab(tabKey) {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.expTab === tabKey;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.expPanel !== tabKey;
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.expTab));
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIdx].focus();
      activateTab(tabs[nextIdx].dataset.expTab);
    });
  });
})();
