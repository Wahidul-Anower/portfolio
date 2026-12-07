(() => {
  const STACK_TABS = {
    frontend: {
      note: "Interfaces engineered for speed, accessibility, and clean component structure.",
      items: [
        { name: "HTML", tag: "Semantic", icon: "icon-html" },
        { name: "CSS", tag: "Layout", icon: "icon-css" },
        { name: "JavaScript", tag: "ES6+", icon: "icon-js" },
        { name: "React", tag: "UI", icon: "icon-react" },
        { name: "Astro", tag: "Static", icon: "icon-astro" },
        { name: "Next.js", tag: "SSR", icon: "icon-nextjs" },
      ],
    },
    backend: {
      note: "Typed REST services, auth layers, and low-latency concurrent APIs.",
      items: [
        { name: "Node.js", tag: "Runtime", icon: "icon-nodejs" },
        { name: "Express", tag: "REST", icon: "icon-express" },
        { name: "FastAPI", tag: "Python", icon: "icon-fastapi" },
        { name: "Go", tag: "Systems", icon: "icon-go" },
      ],
    },
    data: {
      note: "Relational SQL integrity, flexible document stores, and fast in-memory caching.",
      items: [
        { name: "PostgreSQL", tag: "SQL", icon: "icon-postgresql" },
        { name: "MongoDB", tag: "NoSQL", icon: "icon-mongodb" },
        { name: "Redis", tag: "Cache", icon: "icon-redis" },
      ],
    },
  };

  const PROJECTS = {
    saas: {
      type: "Full-Stack",
      title: "SaaS Operations Dashboard",
      summary:
        "Server-rendered Next.js & React web application backed by a concurrent Go REST service and PostgreSQL.",
      points: [
        "Next.js app router with responsive CSS layout and crisp dark/light theming.",
        "Concurrent Go HTTP handlers backed by indexed PostgreSQL SQL queries.",
        "Clear separation between frontend UI state and backend API contracts.",
      ],
      tags: ["Next.js", "React", "Go", "PostgreSQL"],
    },
    docs: {
      type: "Frontend",
      title: "Fast Marketing & Docs Site",
      summary:
        "Content-first architecture built with Astro, semantic HTML, modern CSS, and progressive JS.",
      points: [
        "Ships near-zero client JavaScript by default via Astro islands.",
        "Accessible landmark hierarchy, keyboard navigation, and responsive typography.",
        "Vanilla JS enhancements for search/filtering without framework overhead.",
      ],
      tags: ["Astro", "HTML", "CSS", "JavaScript"],
    },
    gateway: {
      type: "Backend",
      title: "Typed API & Auth Gateway",
      summary:
        "Schema-validated FastAPI endpoints paired with Go background services and Redis rate limiting.",
      points: [
        "Strict request/response validation and OpenAPI documentation via FastAPI.",
        "Redis-backed token bucket rate limiting and fast session/token caching.",
        "Go worker pipeline for lightweight webhook dispatching across services.",
      ],
      tags: ["FastAPI", "Go", "Redis"],
    },
    portal: {
      type: "Full-Stack",
      title: "Client Portal & Order API",
      summary:
        "Interactive React client dashboard connected to a Node.js, Express, and MongoDB backend.",
      points: [
        "Reusable React views for managing client orders, status updates, and forms.",
        "Express middleware pipeline for validation, auth, and clean error boundaries.",
        "MongoDB document schemas for flexible order histories and client records.",
      ],
      tags: ["React", "Node.js", "Express", "MongoDB"],
    },
  };

  // 1. Theme toggle (dark default)
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(isDark));
    if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
  }

  const storedTheme = localStorage.getItem("wahidul-theme");
  setTheme(storedTheme === "light" ? "light" : "dark");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
      localStorage.setItem("wahidul-theme", next);
    });
  }

  // 2. Mobile menu
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // 3. Live Bangladesh time (Asia/Dhaka)
  const bdTimeEl = document.getElementById("bd-time");
  function updateDhakaTime() {
    if (!bdTimeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      bdTimeEl.textContent = formatted;
    } catch {
      bdTimeEl.textContent = "UTC+6";
    }
  }
  updateDhakaTime();
  setInterval(updateDhakaTime, 60000);

  // 4. Hero Stack Segmented Switcher
  const stackPanel = document.getElementById("stack-tab-panel");
  const segButtons = document.querySelectorAll(".seg-btn");

  function renderStackTab(key) {
    if (!stackPanel) return;
    const data = STACK_TABS[key];
    if (!data) return;

    const pills = data.items
      .map(
        (item) =>
          `<div class="widget-pill">
            <span class="widget-pill-name">
              <svg class="pill-icon" aria-hidden="true"><use href="#${item.icon}"/></svg>
              <strong>${item.name}</strong>
            </span>
            <span class="widget-pill-tag">${item.tag}</span>
          </div>`
      )
      .join("");

    stackPanel.innerHTML = `
      <div class="widget-list">${pills}</div>
      <p class="widget-note">${data.note}</p>
    `;
  }

  renderStackTab("frontend");

  segButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      if (!tab) return;

      segButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderStackTab(tab);
    });
  });

  // 5. Cursor spotlight tracking on Bento cards
  document.querySelectorAll(".spotlight").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // 6. Project category filter
  const filterButtons = document.querySelectorAll(".filter-pill");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      projectCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
      });
    });
  });

  // 7. Skill group filter
  const skillButtons = document.querySelectorAll(".skill-filter");
  const skillTiles = document.querySelectorAll(".skill-tile");

  skillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.skillGroup || "all";
      skillButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      skillTiles.forEach((tile) => {
        const show = group === "all" || tile.dataset.group === group;
        tile.hidden = !show;
      });
    });
  });

  // 8. Project details modal
  const modalBackdrop = document.getElementById("project-modal");
  const modalBox = modalBackdrop ? modalBackdrop.querySelector(".modal-box") : null;
  const modalType = document.getElementById("modal-type");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalPoints = document.getElementById("modal-points");
  const modalTags = document.getElementById("modal-tags");
  const modalClose = document.getElementById("modal-close");
  const modalOk = document.getElementById("modal-ok");
  let lastTrigger = null;

  function openModal(key, trigger) {
    const project = PROJECTS[key];
    if (!project || !modalBackdrop) return;
    lastTrigger = trigger || null;

    if (modalType) modalType.textContent = project.type;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalSummary) modalSummary.textContent = project.summary;
    if (modalPoints) {
      modalPoints.innerHTML = project.points.map((p) => `<li>${p}</li>`).join("");
    }
    if (modalTags) {
      modalTags.innerHTML = project.tags.map((t) => `<span>${t}</span>`).join("");
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalBox) modalBox.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll(".card-action").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.project, btn);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOk) modalOk.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  // 9. Contact form
  const form = document.getElementById("contact-form");
  const copyBtn = document.getElementById("copy-msg-btn");
  const statusEl = document.getElementById("form-status");

  function showStatus(text) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.hidden = false;
  }

  function readInputs() {
    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";

    if (!name || !email || !message) {
      showStatus("Please fill out your name, email, and project details.");
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus("Please enter a valid email address.");
      return null;
    }

    return { name, email, message };
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readInputs();
      if (!data) return;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
      );
      window.location.href = `mailto:wahidulanower26@gmail.com?subject=${subject}&body=${body}`;
      showStatus("Opening your email client with the prepared message.");
    });
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "wahidulanower26@gmail.com";
      const original = copyEmailBtn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const data = readInputs();
      if (!data) return;

      const text = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
      try {
        await navigator.clipboard.writeText(text);
        showStatus("Message copied to clipboard.");
      } catch {
        showStatus("Clipboard unavailable — please copy your text manually.");
      }
    });
  }

  // 10. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
