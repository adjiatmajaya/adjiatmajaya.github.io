/* =========================================================
   LOGIKA INTERAKTIF — M. ADJI ATMAJAYA (JAYA)
   ========================================================= */

(() => {
  "use strict";

  const state = {
    category: "Semua",
    year: "Semua",
    lastTrigger: null
  };

  const SOCIAL_ICONS = {
    github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .5Z"/></svg>`,
    instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    youtube: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.11-2.12C19.53 3.58 12 3.58 12 3.58s-7.53 0-9.39.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.12c1.86.5 9.39.5 9.39.5s7.53 0 9.39-.5a3 3 0 0 0 2.11-2.12A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"/></svg>`,
    email: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`,
    default: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
  };

  const els = {
    brandName: document.getElementById("brand-name"),
    menuBtn: document.getElementById("mobile-menu-btn"),
    nav: document.getElementById("primary-nav"),
    heroGreeting: document.getElementById("hero-greeting"),
    witaClock: document.getElementById("wita-clock"),
    heroName: document.getElementById("hero-name"),
    heroRole: document.getElementById("hero-role"),
    heroTagline: document.getElementById("hero-tagline"),
    heroContactBtn: document.getElementById("hero-contact-btn"),
    heroPhotoWrap: document.getElementById("hero-photo-wrap"),
    heroPhoto: document.getElementById("hero-photo"),
    aboutParagraphs: document.getElementById("about-paragraphs"),
    socialIcons: document.getElementById("social-icons"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    copyEmailLabel: document.getElementById("copy-email-label"),
    projectCount: document.getElementById("project-count"),
    filterCategories: document.getElementById("filter-categories"),
    filterYears: document.getElementById("filter-years"),
    projectGrid: document.getElementById("project-grid"),
    emptyState: document.getElementById("empty-state"),
    galleryTrack: document.getElementById("gallery-track"),
    galleryPrev: document.getElementById("gallery-prev"),
    galleryNext: document.getElementById("gallery-next"),
    experienceList: document.getElementById("experience-list"),
    footerCopy: document.getElementById("footer-copy"),
    footerEmail: document.getElementById("footer-email"),
    backToTop: document.getElementById("back-to-top"),
    modal: document.getElementById("project-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalMedia: document.getElementById("modal-media"),
    modalMeta: document.getElementById("modal-meta"),
    modalTitle: document.getElementById("modal-title"),
    modalRole: document.getElementById("modal-role"),
    modalSummary: document.getElementById("modal-summary"),
    modalHighlights: document.getElementById("modal-highlights"),
    modalTools: document.getElementById("modal-tools"),
    modalLinkWrap: document.getElementById("modal-link-wrap")
  };

  function escapeHTML(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function bindFallback(container) {
    const img = container.querySelector("img");
    if (!img) {
      container.classList.add("is-fallback");
      return;
    }
    const trigger = () => container.classList.add("is-fallback");
    img.addEventListener("error", trigger, { once: true });
    if (img.complete && img.naturalWidth === 0) trigger();
  }

  function buildMediaMarkup(src, alt, category, year, title, isLazy) {
    const lazy = isLazy ? ' loading="lazy"' : "";
    const metaLabel = year ? `${category} · ${year}` : category;
    return `
      <img src="${escapeHTML(src)}" alt="${escapeHTML(alt)}"${lazy}>
      <div class="media-fallback" aria-hidden="true">
        <div class="fallback-top">
          <span>${escapeHTML(metaLabel)}</span>
        </div>
        <div>
          <p class="fallback-title">${escapeHTML(title)}</p>
          <p class="fallback-hint">${escapeHTML(src)}</p>
        </div>
      </div>
    `;
  }

  function updateGreetingAndClock() {
    try {
      const now = new Date();
      const hourStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: PROFILE.timezone || "Asia/Makassar",
        hour: "2-digit",
        hour12: false
      }).format(now);
      const hour = Number(hourStr);

      let greeting = "Halo semua";
      if (hour >= 4 && hour < 11) greeting = "Selamat pagi";
      else if (hour >= 11 && hour < 15) greeting = "Selamat siang";
      else if (hour >= 15 && hour < 18) greeting = "Selamat sore";
      else greeting = "Selamat malam";

      const timeStr = new Intl.DateTimeFormat("id-ID", {
        timeZone: PROFILE.timezone || "Asia/Makassar",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      })
        .format(now)
        .replace(":", ".");

      els.heroGreeting.textContent = `${greeting}, saya`;
      els.witaClock.textContent = `${PROFILE.location} · ${timeStr} WITA`;
    } catch {
      els.heroGreeting.textContent = "Halo semua, saya";
      els.witaClock.textContent = `${PROFILE.location} · WITA`;
    }
  }

  function renderProfile() {
    els.brandName.textContent = PROFILE.fullName;
    els.heroName.textContent = PROFILE.fullName;
    els.heroRole.textContent = PROFILE.role;
    els.heroTagline.textContent = PROFILE.tagline;
    els.heroContactBtn.href = `mailto:${PROFILE.email}`;

    els.heroPhoto.src = PROFILE.photo;
    els.heroPhoto.alt = `Foto profil ${PROFILE.fullName} (${PROFILE.nickname})`;
    bindFallback(els.heroPhotoWrap);

    els.aboutParagraphs.innerHTML = PROFILE.aboutParagraphs
      .map((p) => `<p>${escapeHTML(p)}</p>`)
      .join("");

    els.socialIcons.innerHTML = PROFILE.socials
      .map((s) => {
        const icon = SOCIAL_ICONS[s.key] || SOCIAL_ICONS.default;
        const isMail = s.url.startsWith("mailto:");
        const attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
        return `
          <a class="social-icon-link" href="${escapeHTML(s.url)}" title="${escapeHTML(s.label)}" aria-label="${escapeHTML(s.label)}"${attrs}>
            ${icon}
          </a>
        `;
      })
      .join("");

    const year = new Date().getFullYear();
    els.footerCopy.textContent = `© ${year} ${PROFILE.fullName} | Graphic Design & Tech Enthusiast`;
  }

  function buildFilterDropdown(type, prefix, items, currentValue, allLabel) {
  const isFiltered = currentValue !== "Semua";
  const displayValue = isFiltered ? currentValue : allLabel;

  const optionsHTML = items
    .map((val) => {
      const label = val === "Semua" ? allLabel : val;
      const active = currentValue === val;
      return `
        <button
          class="filter-option${active ? " is-active" : ""}"
          type="button"
          role="option"
          aria-selected="${active}"
          data-filter-type="${type}"
          data-filter-value="${escapeHTML(val)}"
        >
          <span>${escapeHTML(label)}</span>
          ${active ? '<span class="filter-check" aria-hidden="true">&#10003;</span>' : ""}
        </button>
      `;
    })
    .join("");

  return `
    <div class="filter-dropdown" data-dropdown="${type}">
      <button
        class="filter-trigger${isFiltered ? " is-filtered" : ""}"
        type="button"
        aria-haspopup="listbox"
        aria-expanded="false"
      >
        <span class="filter-trigger-text">
          <span class="filter-trigger-prefix">${escapeHTML(prefix)}:</span>
          <span class="filter-trigger-value">${escapeHTML(displayValue)}</span>
        </span>
        <svg class="filter-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div class="filter-menu" role="listbox" aria-label="Pilih ${escapeHTML(prefix)}">
        ${optionsHTML}
      </div>
    </div>
  `;
}

function closeAllFilterDropdowns(except = null) {
  document.querySelectorAll(".filter-dropdown.is-open").forEach((dd) => {
    if (dd === except) return;
    dd.classList.remove("is-open");
    const trigger = dd.querySelector(".filter-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  });
}

function renderFilters() {
  const categories = ["Semua", ...new Set(PROJECTS.map((p) => p.category))];
  const years = [
    "Semua",
    ...Array.from(new Set(PROJECTS.map((p) => String(p.year)))).sort((a, b) => Number(b) - Number(a))
  ];

  els.filterCategories.innerHTML = buildFilterDropdown(
    "category",
    "Kategori",
    categories,
    state.category,
    "Semua"
  );

  if (years.length > 2) {
    els.filterYears.innerHTML = buildFilterDropdown(
      "year",
      "Tahun",
      years,
      state.year,
      "Semua"
    );
    els.filterYears.hidden = false;
  } else {
    els.filterYears.innerHTML = "";
    els.filterYears.hidden = true;
  }
}

  function renderProjects() {
    const filtered = PROJECTS.filter((p) => {
      const okCat = state.category === "Semua" || p.category === state.category;
      const okYr = state.year === "Semua" || String(p.year) === state.year;
      return okCat && okYr;
    });

    els.projectCount.textContent = `Menampilkan ${filtered.length} dari ${PROJECTS.length} karya.`;

    if (filtered.length === 0) {
      els.projectGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.projectGrid.innerHTML = filtered
      .map(
        (p) => `
          <button class="project-card" type="button" data-project-id="${escapeHTML(p.id)}" aria-label="Lihat detail ${escapeHTML(p.title)}">
            <div class="card-media">
              ${buildMediaMarkup(p.image, p.title, p.category, p.year, p.title, true)}
            </div>
            <h3 class="card-title">${escapeHTML(p.title)}</h3>
            <p class="card-meta">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"/>
                <line x1="7" y1="7" x2="7.01" y2="7"/>
              </svg>
              <span>${escapeHTML(p.category)} · ${escapeHTML(p.role)} · ${escapeHTML(p.year)}</span>
            </p>
            <p class="card-desc">${escapeHTML(p.summary)}</p>
            <div class="card-footer">
              <div class="card-tools">
                ${p.tools.map((t) => `<span class="tool-chip">${escapeHTML(t)}</span>`).join("")}
              </div>
              <span class="card-more">Detail &rarr;</span>
            </div>
          </button>
        `
      )
      .join("");

    els.projectGrid.querySelectorAll(".card-media").forEach(bindFallback);
  }

  function renderGallery() {
  els.galleryTrack.innerHTML = GALLERY.map((item) => {
    const caption = (item.caption || "").trim();
    const captionHTML = caption
      ? `<figcaption class="gallery-caption">${escapeHTML(caption)}</figcaption>`
      : "";

    return `
      <figure class="gallery-item">
        <div class="gallery-media">
          ${buildMediaMarkup(item.image, caption, "Galeri", "", caption, true)}
        </div>
        ${captionHTML}
      </figure>
    `;
  }).join("");

  els.galleryTrack.querySelectorAll(".gallery-media").forEach(bindFallback);
}

  function renderExperiences() {
    els.experienceList.innerHTML = EXPERIENCES.map(
      (exp) => `
        <article class="exp-card">
          <div class="exp-badge">
            <span class="exp-period">${escapeHTML(exp.period)}</span>
            <span class="exp-type">${escapeHTML(exp.type)}</span>
          </div>
          <div>
            <h3 class="exp-role">${escapeHTML(exp.role)}</h3>
            <p class="exp-org">${escapeHTML(exp.organization)}</p>
            <p class="exp-desc">${escapeHTML(exp.description)}</p>
          </div>
        </article>
      `
    ).join("");
  }

function initModalSlider(container, total) {
  const track = container.querySelector(".modal-slider-track");
  const prevBtn = container.querySelector(".modal-prev");
  const nextBtn = container.querySelector(".modal-next");
  const dots = container.querySelectorAll(".modal-dot");
  const counter = container.querySelector(".modal-counter");
  let current = 0;

  const updateUI = (index) => {
    current = index;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
    if (counter) counter.textContent = `${index + 1} / ${total}`;
  };

  const goTo = (index) => {
    const width = track.clientWidth;
    if (!width) return;
    const target = (index + total) % total;
    track.scrollTo({ left: target * width, behavior: "smooth" });
  };

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => goTo(Number(dot.dataset.slide)));
  });

  track.addEventListener(
    "scroll",
    () => {
      const width = track.clientWidth;
      if (!width) return;
      const idx = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / width)));
      if (idx !== current) updateUI(idx);
    },
    { passive: true }
  );

  track.querySelectorAll("img").forEach((img) => {
    const showMissing = () => {
      const slide = img.closest(".modal-slide");
      if (slide) {
        slide.classList.add("is-missing");
        slide.textContent = img.getAttribute("src") || "Gambar tidak ditemukan";
      }
    };
    img.addEventListener("error", showMissing, { once: true });
    if (img.complete && img.naturalWidth === 0) showMissing();
  });
}

  function openModal(id, triggerEl) {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    state.lastTrigger = triggerEl || null;

 const mediaList =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images.filter(Boolean)
      : project.image
        ? [project.image]
        : [];

  els.modalMedia.classList.remove("is-fallback");
  if (mediaList.length > 1) {
    const slidesHTML = mediaList
      .map(
        (src, i) => `
          <div class="modal-slide">
            <img src="${escapeHTML(src)}" alt="${escapeHTML(project.title)} - ${i + 1}" loading="${i === 0 ? "eager" : "lazy"}">
          </div>
        `
      )
      .join("");

    const dotsHTML = mediaList
      .map(
        (_, i) => `
          <button
            class="modal-dot${i === 0 ? " is-active" : ""}"
            type="button"
            data-slide="${i}"
            aria-label="Lihat foto ${i + 1}"
          ></button>
        `
      )
      .join("");

    els.modalMedia.innerHTML = `
      <div class="modal-slider">
        <div class="modal-slider-track">${slidesHTML}</div>
        <button class="modal-nav modal-prev" type="button" aria-label="Foto sebelumnya">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <button class="modal-nav modal-next" type="button" aria-label="Foto berikutnya">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
        <span class="modal-counter">1 / ${mediaList.length}</span>
        <div class="modal-slider-dots">${dotsHTML}</div>
      </div>
    `;
    initModalSlider(els.modalMedia, mediaList.length);
  } else {
    els.modalMedia.innerHTML = buildMediaMarkup(
      mediaList[0] || "",
      project.title,
      project.category,
      project.year,
      project.title,
      false
    );
    bindFallback(els.modalMedia);
  }
    els.modalMeta.textContent = `${project.category} · ${project.year}`;
    els.modalTitle.textContent = project.title;
    els.modalRole.textContent = `Peran: ${project.role}`;
    els.modalSummary.textContent = project.summary;

    if (Array.isArray(project.highlights) && project.highlights.length > 0) {
      els.modalHighlights.innerHTML = project.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("");
      els.modalHighlights.hidden = false;
    } else {
      els.modalHighlights.innerHTML = "";
      els.modalHighlights.hidden = true;
    }

    els.modalTools.innerHTML = project.tools.map((t) => `<span class="tool-chip">${escapeHTML(t)}</span>`).join("");

  if (project.link) {
      const linkLabel = (project.linkLabel && project.linkLabel.trim()) || "Buka Tautan Proyek";
      els.modalLinkWrap.innerHTML = `
        <a class="btn btn-primary modal-link-btn" href="${escapeHTML(project.link)}" target="_blank" rel="noopener noreferrer">
          ${escapeHTML(linkLabel)} &nearr;
        </a>
      `;
      els.modalLinkWrap.hidden = false;
    } else {
      els.modalLinkWrap.innerHTML = "";
      els.modalLinkWrap.hidden = true;
    }

    els.modal.classList.add("is-open");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    els.modalCloseBtn.focus();
  }

  function closeModal() {
    if (!els.modal.classList.contains("is-open")) return;
    els.modal.classList.remove("is-open");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
      state.lastTrigger.focus();
    }
  }

  async function copyEmail() {
    const email = PROFILE.email;
    let ok = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      const temp = document.createElement("textarea");
      temp.value = email;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(temp);
    }

    els.copyEmailLabel.textContent = ok ? `Tersalin: ${email}` : email;
    els.copyEmailBtn.classList.add("is-copied");
    setTimeout(() => {
      els.copyEmailLabel.textContent = "Salin alamat email";
      els.copyEmailBtn.classList.remove("is-copied");
    }, 2200);
  }

  function bindEvents() {
    els.menuBtn.addEventListener("click", () => {
      const open = els.nav.classList.toggle("is-open");
      els.menuBtn.setAttribute("aria-expanded", String(open));
    });

    els.nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.nav.classList.remove("is-open");
        els.menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".filter-trigger");
 if (trigger) {
   const dropdown = trigger.closest(".filter-dropdown");
   const willOpen = !dropdown.classList.contains("is-open");
   closeAllFilterDropdowns(willOpen ? dropdown : null);
   dropdown.classList.toggle("is-open", willOpen);
   trigger.setAttribute("aria-expanded", String(willOpen));
   return;
 }

 const option = event.target.closest(".filter-option");
 if (option) {
   const { filterType, filterValue } = option.dataset;
   if (filterType === "category") state.category = filterValue;
   if (filterType === "year") state.year = filterValue;
   renderFilters();
   renderProjects();
   return;
 }

 if (!event.target.closest(".filter-dropdown")) {
   closeAllFilterDropdowns();
 }
      const card = event.target.closest(".project-card");
      if (card) {
        openModal(card.dataset.projectId, card);
        return;
      }

      if (event.target.matches('[data-close-modal="true"]')) {
        closeModal();
      }
    });

    els.modalCloseBtn.addEventListener("click", closeModal);
    document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllFilterDropdowns();
      closeModal();
    }
  });
  
    els.copyEmailBtn.addEventListener("click", copyEmail);

    // Kontrol geser Galeri Aktivitas
    const scrollAmount = () => Math.max(260, Math.round(els.galleryTrack.clientWidth * 0.75));
    els.galleryPrev.addEventListener("click", () => {
      els.galleryTrack.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
    });
    els.galleryNext.addEventListener("click", () => {
      els.galleryTrack.scrollBy({ left: scrollAmount(), behavior: "smooth" });
    });

    // Tombol bundar kembali ke atas
    const toggleTopBtn = () => {
      els.backToTop.classList.toggle("is-visible", window.scrollY > 360);
    };
    window.addEventListener("scroll", toggleTopBtn, { passive: true });
    toggleTopBtn();
    els.backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function init() {
    renderProfile();
    renderFilters();
    renderProjects();
    renderGallery();
    renderExperiences();
    bindEvents();
    updateGreetingAndClock();
    setInterval(updateGreetingAndClock, 30000);
  }

  init();
})();