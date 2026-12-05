/* Add new applications by adding another object to VP_APPS below. */

(function () {
  "use strict";

  const VP_APPS = [
    {
      id: "train-booking-reminder",
      name: "Train Booking Reminder",
      category: "Travel & Productivity",
      image: "images/train-booking-reminder.png",
      description:
        "Never miss your train ticket booking window. Set reminders for advance reservation and Tatkal booking times.",
      platform: "Android",
      status: "Published",
      playUrl:
        "https://play.google.com/store/apps/details?id=com.vpsoftworks.trainbookingreminder",
      previewAlt: "Train Booking Reminder Android application preview",
    },
    {
      id: "client-khata",
      name: "Client Khata",
      category: "Business & Productivity",
      image: "images/client-khata.png",
      description:
        "A simple customer ledger application to manage customer records, transactions and daily business entries.",
      platform: "Android",
      status: "Coming Soon",
      playUrl: "",
      previewAlt: "Client Khata Android customer ledger application preview",
    },
  ];

  // Social links: paste your full profile URL below (leave "" to keep hidden).
  const SOCIAL_LINKS = {
    instagram:
      "https://www.instagram.com/vp_softworks?bqrl=MXFvNGRmMHRkeW5hZA==",
  };

  document.querySelectorAll("[data-social]").forEach((link) => {
    const url = SOCIAL_LINKS[link.dataset.social];

    if (!url) return;

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.hidden = false;
  });

  const appsList = document.getElementById("apps-list");

  const filterButtons = Array.from(
    document.querySelectorAll(".app-filter-btn")
  );

  function escapeHtml(value) {
    return String(value).replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[character])
    );
  }

  function renderApps(category = "all") {
    if (!appsList) return;

    const filteredApps = VP_APPS.filter(
      (app) => category === "all" || app.category === category
    );

    appsList.innerHTML = filteredApps
      .map((app) => {
        const published = app.status === "Published" && app.playUrl;

        const status = app.status === "Published" ? "Published" : "Coming Soon";

        const action = published
          ? `<a
              href="${escapeHtml(app.playUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 h-10 px-gutter py-2 rounded-sm bg-primary text-neutral font-label text-label-md transition-opacity duration-state-change ease-state-change hover:opacity-90"
            >
              <span
                class="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >shop</span>
              <span>Get on Google Play</span>
            </a>`
          : `<span
              class="inline-flex items-center justify-center h-10 px-gutter py-2 rounded-sm border border-border bg-surface-subtle text-muted font-label text-label-md"
            >Coming Soon</span>`;

        return `
          <article class="app-card rounded-md bg-surface text-on-surface border border-border shadow-sm p-gutter flex flex-col justify-between gap-gutter reveal">

            <div class="flex flex-col gap-gutter">

              <div class="app-media rounded-sm border border-border overflow-hidden bg-surface-subtle">
                <img
                  src="${escapeHtml(app.image)}"
                  alt="${escapeHtml(app.previewAlt)}"
                  class="app-media-img"
                  width="1672"
                  height="941"
                  loading="lazy"
                >
              </div>

              <div class="flex items-center justify-between gap-gutter">
                <span class="font-label text-label-sm text-muted">
                  ${escapeHtml(app.category)}
                </span>

                <span class="font-label text-label-sm ${
                  published ? "text-link" : "text-muted"
                }">
                  ${escapeHtml(status)}
                </span>
              </div>

              <div class="flex flex-col gap-xs">
                <h3 class="font-headline text-headline-sm text-on-surface">
                  ${escapeHtml(app.name)}
                </h3>

                <p class="font-body text-body-md text-muted">
                  ${escapeHtml(app.description)}
                </p>
              </div>

            </div>

            <div class="app-card-footer pt-sm border-t border-border flex items-center justify-between gap-gutter">

              <span class="font-label text-label-sm text-muted">
                ${escapeHtml(app.platform)}
              </span>

              ${action}

            </div>

          </article>
        `;
      })
      .join("");

    observeReveals();
  }

  // Application category filters

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter || "all";

      filterButtons.forEach((item) => {
        const active = item === button;

        item.classList.toggle("bg-primary", active);
        item.classList.toggle("text-neutral", active);
        item.classList.toggle("border", !active);
        item.classList.toggle("border-border", !active);
        item.classList.toggle("bg-surface", !active);
        item.classList.toggle("text-on-surface", !active);
      });

      renderApps(category);
    });
  });

  // Theme toggle (follows the system theme until the visitor picks one)

  const root = document.documentElement;
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return (
      root.getAttribute("data-theme") || (darkQuery.matches ? "dark" : "light")
    );
  }

  function syncThemeColor() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.setAttribute(
        "content",
        currentTheme() === "dark" ? "#131c2d" : "#ffffff"
      );
  }

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("vp-theme", next);
      } catch (e) {}
      syncThemeColor();
    });
  });

  darkQuery.addEventListener("change", syncThemeColor);
  syncThemeColor();

  // Mobile navigation menu

  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileMenu.classList.toggle("hidden", isOpen);

      const icon = menuToggle.querySelector(".material-symbols-outlined");

      if (icon) {
        icon.textContent = isOpen ? "menu" : "close";
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector(".material-symbols-outlined");

        if (icon) {
          icon.textContent = "menu";
        }
      });
    });
  }

  // Scroll reveal animations

  let revealObserver;

  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => {
        item.classList.add("is-visible");
      });

      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }

    items.forEach((item) => {
      revealObserver.observe(item);
    });
  }

  // Initial rendering

  renderApps();

  document
    .querySelectorAll("#craft, #about, #share-idea")
    .forEach((section) => {
      section.classList.add("reveal");
    });

  observeReveals();
})();
