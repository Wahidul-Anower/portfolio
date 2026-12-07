(() => {
  const SKILLS = {
    HTML: {
      group: "Core Web",
      title: "HTML",
      body: "Clean, semantic markup with proper document landmarks, accessible forms, and SEO-friendly structure as the base layer of every site.",
    },
    CSS: {
      group: "Core Web",
      title: "CSS",
      body: "Responsive layouts with Grid and Flexbox, custom properties for theming, fluid typography, and maintainable stylesheets without heavy framework overhead.",
    },
    JS: {
      group: "Core Web",
      title: "JavaScript (JS)",
      body: "Modern ES6+ DOM manipulation, asynchronous APIs, client-side validation, and clean browser interactions written without unnecessary dependencies.",
    },
    React: {
      group: "Frontend Frameworks",
      title: "React",
      body: "Component-driven interfaces, predictable state management, custom hooks, and responsive dashboards built for real-world user workflows.",
    },
    Astro: {
      group: "Frontend Frameworks",
      title: "Astro",
      body: "Content-focused static and hybrid sites that ship minimal JavaScript by default while allowing interactive islands where needed.",
    },
    "Next.js": {
      group: "Frontend Frameworks",
      title: "Next.js",
      body: "Full-stack React applications using server rendering, static generation, file-based routing, and API routes for production web apps.",
    },
    "Node.js": {
      group: "Backend & APIs",
      title: "Node.js",
      body: "Server-side JavaScript runtimes, tooling, background scripts, and scalable I/O services sharing conventions with the frontend.",
    },
    Express: {
      group: "Backend & APIs",
      title: "Express",
      body: "Structured REST APIs, middleware pipelines, request validation, authentication flows, and clean error handling.",
    },
    FastAPI: {
      group: "Backend & APIs",
      title: "FastAPI",
      body: "High-speed Python APIs with strict Pydantic request/response schemas, async route handlers, and automatic OpenAPI documentation.",
    },
    Go: {
      group: "Backend & APIs",
      title: "Go",
      body: "Fast, statically compiled backend services, concurrent workers, and low-footprint HTTP APIs designed for reliability.",
    },
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  // 1. Theme persistence
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.textContent = isDark ? "Light" : "Dark";
    }
  }

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // 2. Mobile menu
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mobileMenu.hidden = open;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // 3. Work accordion rows
  document.querySelectorAll(".work-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const detailId = trigger.getAttribute("aria-controls");
      const detail = detailId ? document.getElementById(detailId) : null;
      const symbol = trigger.querySelector(".work-toggle");
      if (!detail) return;

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      detail.hidden = isExpanded;
      if (symbol) symbol.textContent = isExpanded ? "+" : "-";
    });
  });

  // 4. Work category filtering
  const filterButtons = document.querySelectorAll(".filter-chip");
  const workItems = document.querySelectorAll(".work-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      workItems.forEach((item) => {
        const category = item.dataset.category;
        const visible = filter === "all" || category === filter;
        item.hidden = !visible;
      });
    });
  });

  // 5. Interactive skills inspector
  const skillButtons = document.querySelectorAll(".skill-btn");
  const readoutTag = document.getElementById("readout-tag");
  const readoutTitle = document.getElementById("readout-title");
  const readoutBody = document.getElementById("readout-body");

  skillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.skill;
      const info = key ? SKILLS[key] : null;
      if (!info) return;

      skillButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (readoutTag) readoutTag.textContent = info.group;
      if (readoutTitle) readoutTitle.textContent = info.title;
      if (readoutBody) readoutBody.textContent = info.body;
    });
  });

  // 6. Contact form (client-side validation + draft / copy helper)
  const contactForm = document.getElementById("contact-form");
  const copyDraftBtn = document.getElementById("copy-draft-btn");
  const formStatus = document.getElementById("form-status");

  function setStatus(message) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.hidden = false;
  }

  function validateForm() {
    const name = document.getElementById("sender-name")?.value.trim() || "";
    const email = document.getElementById("sender-email")?.value.trim() || "";
    const message = document.getElementById("sender-message")?.value.trim() || "";

    if (!name || !email || !message) {
      setStatus("Please fill out your name, email, and project details.");
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      return null;
    }

    return { name, email, message };
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = validateForm();
      if (!data) return;

      const subject = encodeURIComponent(`Project Inquiry from ${data.name}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
      );
      // Replace recipient email below once you add your preferred public address
      window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
      setStatus("Opening your email client with the prepared draft.");
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener("click", async () => {
      const data = validateForm();
      if (!data) return;

      const formatted = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
      try {
        await navigator.clipboard.writeText(formatted);
        setStatus("Message copied to clipboard.");
      } catch {
        setStatus("Clipboard access unavailable — please copy your text manually.");
      }
    });
  }

  // 7. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
