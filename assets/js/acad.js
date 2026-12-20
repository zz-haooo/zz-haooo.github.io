document.addEventListener("DOMContentLoaded", () => {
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
