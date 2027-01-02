/**
 * Avadhoot — Backend Developer Portfolio
 * Pure Vanilla JavaScript (Zero frameworks, zero build step required)
 *
 * Easily edit your personal links, email, resume path, and project URLs
 * in the PORTFOLIO_CONFIG object below.
 */

(function () {
  "use strict";

  /* ========================================================================
     1. Editable Portfolio Configuration
     Update placeholder URLs here when your real links are ready.
     Set demoUrl to a valid "https://..." URL to display a Live Demo button.
     ======================================================================== */
  const PORTFOLIO_CONFIG = {
    contact: {
      email: "avadhootshriwant25@gmail.com",
      github: "https://github.com/avadhoot-dev",
      linkedin: "https://www.linkedin.com/in/avadhoot-shriwant/",
      resume: "./assets/Avadhoot_Resume.pdf",
    },
    projects: {
      "ecommerce-api": {
        repoUrl: "https://github.com/avadhoot-dev/ecommerce-backend",
        demoUrl: "", // Leave empty to hide Live Demo button
      },
      "weather-app": {
        repoUrl: "https://github.com/avadhoot-dev/weather-app",
        demoUrl: "", // Add a valid https:// URL to display Live Demo button
      },
      "student-cli": {
        repoUrl: "https://github.com/avadhoot-dev/Student-Manager-CLI",
        demoUrl: "", // CLI project: leave empty
      },
    },
    apiEndpoints: {
      products: {
        path: "/api/v1/products",
        data: {
          success: true,
          data: [
            {
              id: 1,
              name: "Laptop",
              price: 55000,
            },
          ],
        },
      },
      profile: {
        path: "/api/v1/profile",
        data: {
          name: "Avadhoot",
          role: "Computer Engineering Student",
          focus: "Backend Development",
          interests: [
            "Backend Engineering",
            "REST APIs",
            "Database Management",
          ],
          coreStack: ["Node.js", "Express.js", "PostgreSQL"],
        },
      },
      skills: {
        path: "/api/v1/skills",
        data: {
          languages: ["JavaScript"],
          backend: ["Node.js", "Express.js", "REST APIs"],
          databases: ["PostgreSQL", "MySQL"],
          tools: ["Git", "GitHub", "VS Code", "Postman"],
        },
      },
    },
  };

  const THEME_STORAGE_KEY = "avadhoot-portfolio-theme";
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  /* ========================================================================
     2. Utility Helpers
     ======================================================================== */
  function isValidHttpUrl(value) {
    if (typeof value !== "string" || !value.trim()) {
      return false;
    }
    try {
      const parsed = new URL(value.trim());
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  /* ========================================================================
     3. Sync Editable Links & Conditional Project Demo Buttons
     ======================================================================== */
  function applyEditableConfig() {
    const { email, github, linkedin, resume } = PORTFOLIO_CONFIG.contact;

    document.querySelectorAll('[data-link="github"]').forEach((el) => {
      el.setAttribute("href", github);
    });

    document.querySelectorAll('[data-link="linkedin"]').forEach((el) => {
      el.setAttribute("href", linkedin);
    });

    document.querySelectorAll('[data-link="resume"]').forEach((el) => {
      el.setAttribute("href", resume);
    });

    document.querySelectorAll('[data-link="email"]').forEach((el) => {
      el.setAttribute("href", "mailto:" + email);
    });

    document.querySelectorAll("[data-email-text]").forEach((el) => {
      el.textContent = email;
    });

    Object.entries(PORTFOLIO_CONFIG.projects).forEach(([id, project]) => {
      const repoLink = document.querySelector(`[data-project-repo="${id}"]`);
      if (repoLink && isValidHttpUrl(project.repoUrl)) {
        repoLink.setAttribute("href", project.repoUrl);
      }

      const demoLink = document.querySelector(`[data-project-demo="${id}"]`);
      if (demoLink) {
        if (isValidHttpUrl(project.demoUrl)) {
          demoLink.setAttribute("href", project.demoUrl);
          demoLink.hidden = false;
        } else {
          demoLink.hidden = true;
          demoLink.removeAttribute("href");
        }
      }
    });
  }

  /* ========================================================================
     4. Theme Manager (Dark Default + Light Mode Toggle)
     ======================================================================== */
  function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    function applyTheme(theme) {
      const resolved = theme === "light" ? "light" : "dark";
      root.setAttribute("data-theme", resolved);
      const isLight = resolved === "light";
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode",
      );
    }

    let savedTheme = "dark";
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark") {
        savedTheme = stored;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }

    applyTheme(savedTheme);

    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
    });
  }

  /* ========================================================================
     5. Sticky Header, Mobile Navigation Drawer & Smooth Scrolling
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    function updateHeaderState() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });

    function setMobileMenuOpen(open) {
      if (!menuBtn || !mobileNav) return;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu",
      );
      mobileNav.hidden = !open;
    }

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
        setMobileMenuOpen(!isExpanded);
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMobileMenuOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileNav.hidden) {
          setMobileMenuOpen(false);
          menuBtn.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && !mobileNav.hidden) {
          setMobileMenuOpen(false);
        }
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
          block: "start",
        });

        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", targetId);
        }
      });
    });
  }

  /* ========================================================================
     6. Active Navigation Scroll Spy (IntersectionObserver)
     ======================================================================== */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    if (!sections.length || !navLinks.length) return;

    function setActiveLink(sectionId) {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === "#" + sectionId;
        link.classList.toggle("is-active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ========================================================================
     7. Scroll Reveal Animations (IntersectionObserver + Reduced Motion)
     ======================================================================== */
  function initScrollReveal() {
    const revealTargets = Array.from(
      document.querySelectorAll("[data-reveal]"),
    );
    if (!revealTargets.length) return;

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-enabled");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     8. Subtle Interactive Card Spotlight (Respects Reduced Motion)
     ======================================================================== */
  function initSpotlightCards() {
    if (prefersReducedMotion.matches) return;
    const cards = document.querySelectorAll(".spotlight-card");
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--mouse-x", x + "px");
        card.style.setProperty("--mouse-y", y + "px");
      });
    });
  }

  /* ========================================================================
     9. Interactive REST API Terminal Preview (Safe DOM Token Rendering)
     ======================================================================== */
  function renderHighlightedJson(codeElement, data) {
    const rawJson = JSON.stringify(data, null, 2);
    const fragment = document.createDocumentFragment();
    const tokenPattern =
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}\[\],:])/g;

    let lastIndex = 0;
    let match;

    while ((match = tokenPattern.exec(rawJson)) !== null) {
      if (match.index > lastIndex) {
        fragment.appendChild(
          document.createTextNode(rawJson.slice(lastIndex, match.index)),
        );
      }

      const token = match[0];
      const span = document.createElement("span");

      if (token.startsWith('"') && token.endsWith(":")) {
        span.className = "tok-key";
        span.textContent = token.slice(0, -1);
        fragment.appendChild(span);

        const colon = document.createElement("span");
        colon.className = "tok-punct";
        colon.textContent = ":";
        fragment.appendChild(colon);
      } else if (token.startsWith('"')) {
        span.className = "tok-string";
        span.textContent = token;
        fragment.appendChild(span);
      } else if (token === "true" || token === "false" || token === "null") {
        span.className = "tok-bool";
        span.textContent = token;
        fragment.appendChild(span);
      } else if (/^-?\d/.test(token)) {
        span.className = "tok-number";
        span.textContent = token;
        fragment.appendChild(span);
      } else {
        span.className = "tok-punct";
        span.textContent = token;
        fragment.appendChild(span);
      }

      lastIndex = tokenPattern.lastIndex;
    }

    if (lastIndex < rawJson.length) {
      fragment.appendChild(document.createTextNode(rawJson.slice(lastIndex)));
    }

    codeElement.replaceChildren(fragment);
    return rawJson;
  }

  function initApiTerminal() {
    const tabs = Array.from(document.querySelectorAll(".terminal-tab"));
    const pathEl = document.getElementById("terminal-path");
    const outputEl = document.getElementById("terminal-output");
    const preEl = outputEl ? outputEl.closest(".terminal-pre") : null;
    const panelEl = document.getElementById("terminal-panel");
    const copyBtn = document.getElementById("terminal-copy");
    const copyLabel = copyBtn ? copyBtn.querySelector(".copy-label") : null;

    if (!tabs.length || !pathEl || !outputEl || !panelEl) return;

    let currentRawJson = "";
    let copyTimeoutId = null;
    let swapTimerId = null;

    function selectEndpoint(endpointKey, animate) {
      const endpoint = PORTFOLIO_CONFIG.apiEndpoints[endpointKey];
      if (!endpoint) return;

      tabs.forEach((tab) => {
        const isSelected = tab.dataset.endpoint === endpointKey;
        tab.classList.toggle("is-active", isSelected);
        tab.setAttribute("aria-selected", String(isSelected));
        tab.setAttribute("tabindex", isSelected ? "0" : "-1");
        if (isSelected) {
          panelEl.setAttribute("aria-labelledby", tab.id);
        }
      });

      const applyPayload = () => {
        pathEl.textContent = endpoint.path;
        currentRawJson = renderHighlightedJson(outputEl, endpoint.data);
        if (preEl) preEl.classList.remove("is-updating");
      };

      if (animate && preEl && !prefersReducedMotion.matches) {
        if (swapTimerId) clearTimeout(swapTimerId);
        preEl.classList.add("is-updating");
        swapTimerId = window.setTimeout(applyPayload, 90);
      } else {
        applyPayload();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        selectEndpoint(tab.dataset.endpoint, true);
      });

      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + direction + tabs.length) % tabs.length;
        const nextTab = tabs[nextIndex];
        selectEndpoint(nextTab.dataset.endpoint, true);
        nextTab.focus();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await copyTextToClipboard(currentRawJson);
          if (copyLabel) copyLabel.textContent = "Copied";
          copyBtn.classList.add("is-copied");
          if (copyTimeoutId) clearTimeout(copyTimeoutId);
          copyTimeoutId = window.setTimeout(() => {
            if (copyLabel) copyLabel.textContent = "Copy";
            copyBtn.classList.remove("is-copied");
          }, 1800);
        } catch {
          if (copyLabel) copyLabel.textContent = "Error";
          if (copyTimeoutId) clearTimeout(copyTimeoutId);
          copyTimeoutId = window.setTimeout(() => {
            if (copyLabel) copyLabel.textContent = "Copy";
          }, 1800);
        }
      });
    }

    selectEndpoint("products", false);
  }

  /* ========================================================================
     10. Contact Copy Email, Footer Year & Back-to-Top
     ======================================================================== */
  function initContactAndFooter() {
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      let resetTimer = null;
      copyEmailBtn.addEventListener("click", async () => {
        try {
          await copyTextToClipboard(PORTFOLIO_CONFIG.contact.email);
          copyEmailBtn.textContent = "Copied";
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            copyEmailBtn.textContent = "Copy Email";
          }, 1800);
        } catch {
          copyEmailBtn.textContent = "Unavailable";
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            copyEmailBtn.textContent = "Copy Email";
          }, 1800);
        }
      });
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        });
      });
    }
  }

  /* ========================================================================
     11. Bootstrap
     ======================================================================== */
  function init() {
    applyEditableConfig();
    initThemeToggle();
    initNavigation();
    initScrollSpy();
    initScrollReveal();
    initSpotlightCards();
    initApiTerminal();
    initContactAndFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
