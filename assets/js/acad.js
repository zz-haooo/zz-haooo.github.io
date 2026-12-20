document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const root = document.documentElement;
    const sync = () => themeToggle.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
    sync();
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      sync();
    });
    if (window.matchMedia) {
      matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (event) => {
        let saved = null;
        try {
          saved = localStorage.getItem("theme");
        } catch (e) {}
        if (saved) return;
        root.setAttribute("data-theme", event.matches ? "dark" : "light");
        sync();
      });
    }
  }
  const nav = document.querySelector(".nav-wrap");
  const toggle = document.querySelector(".nav-toggle");
  const list = document.querySelector(".nav-links");
  if (nav && toggle && list) {
    nav.classList.add("is-enhanced");
    toggle.hidden = false;
    const close = () => {
      list.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      list.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    list.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });
    nav.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        close();
        toggle.focus();
      }
    });
  }
  const sections = [...document.querySelectorAll("main > section[id]")];
  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          document.querySelectorAll(".nav-links a").forEach((link) => {
            if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-70px 0px -65% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
  }
});
