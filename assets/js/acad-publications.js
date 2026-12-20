(() => {
  "use strict";

  const normalize = (value) => value.trim().replace(/\s+/g, " ").toLowerCase();

  const initialize = () => {
    document.querySelectorAll("[data-acad-publications]").forEach((root) => {
      const input = root.querySelector("[data-pub-search-input]");
      // Homepage lists without an input keep native anchor navigation and never filter.
      if (!input || root.dataset.pubSearchReady === "true") return;
      root.dataset.pubSearchReady = "true";

      const entries = Array.from(root.querySelectorAll("[data-pub-key]")).map((element) => ({
        element,
        row: element.closest("li") || element,
        key: normalize(element.dataset.pubKey),
        text: normalize(element.dataset.pubSearch || ""),
      }));
      // Scholar emits each year heading immediately before its bibliography list.
      const lists = Array.from(root.querySelectorAll("[data-pub-list] ol, [data-pub-list] ul"));
      const groups = lists.map((list) => ({
        list,
        heading: /^H[2-6]$/.test(list.previousElementSibling?.tagName || "") ? list.previousElementSibling : null,
        entries: entries.filter((entry) => list.contains(entry.element)),
      }));
      const count = root.querySelector("[data-pub-count]");
      const empty = root.querySelector("[data-pub-empty]");

      const filter = (value) => {
        const terms = normalize(value).split(" ").filter(Boolean);
        let matches = 0;
        entries.forEach((entry) => {
          const visible = terms.every((term) => entry.text.includes(term));
          entry.row.hidden = !visible;
          if (visible) matches += 1;
        });
        groups.forEach((group) => {
          const hidden = group.entries.every((entry) => entry.row.hidden);
          group.list.hidden = hidden;
          if (group.heading) group.heading.hidden = hidden;
        });
        if (count) count.textContent = `${matches} of ${entries.length} publications`;
        if (empty) empty.hidden = matches !== 0;
      };

      const readHash = () => {
        let fragment = window.location.hash.slice(1);
        try {
          fragment = decodeURIComponent(fragment);
        } catch {
          // A malformed percent escape must not prevent input-driven searching.
        }
        const explicitSearch = fragment.startsWith("search=");
        const target = explicitSearch ? null : entries.find((entry) => entry.key === normalize(fragment));
        // Keys take precedence over search terms; other in-page anchors also stay usable.
        const pageAnchor = !explicitSearch && document.getElementById(fragment);
        input.value = target || pageAnchor ? "" : explicitSearch ? fragment.slice(7) : fragment;
        filter(input.value);
        if (target) target.element.scrollIntoView({ block: "start" });
      };

      input.addEventListener("input", () => {
        filter(input.value);
        const value = input.value.trim();
        const hash = value ? `#search=${encodeURIComponent(value)}` : "";
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
      });
      window.addEventListener("hashchange", readHash);
      readHash();
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
