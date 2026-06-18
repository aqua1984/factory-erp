(function () {
  const files = ["index.html", "app.js", "styles.css", "bom-part-numbers-data.js"];
  const intervalMs = 2000;
  let signatures = new Map();
  let ready = false;
  let reloadPending = false;

  async function signature(file) {
    const response = await fetch(`${file}?auto=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return "";
    const text = await response.text();
    return `${text.length}:${hash(text)}`;
  }

  function hash(text) {
    let value = 0;
    for (let index = 0; index < text.length; index += 1) {
      value = (value * 31 + text.charCodeAt(index)) >>> 0;
    }
    return value.toString(16);
  }

  async function check() {
    try {
      const next = new Map();
      for (const file of files) {
        next.set(file, await signature(file));
      }

      if (ready) {
        for (const file of files) {
          if (signatures.get(file) && signatures.get(file) !== next.get(file)) {
            requestReload();
            return;
          }
        }
      }

      signatures = next;
      ready = true;
    } catch {
      // Keep the ERP usable even if the local server briefly misses a poll.
    }
  }

  function isEditing() {
    const focused = document.activeElement;
    return Boolean(
      document.querySelector(".modal") ||
      (focused && ["INPUT", "SELECT", "TEXTAREA"].includes(focused.tagName))
    );
  }

  function requestReload() {
    if (!isEditing()) {
      window.location.reload();
      return;
    }
    reloadPending = true;
  }

  function flushPendingReload() {
    if (reloadPending && !isEditing()) {
      window.location.reload();
    }
  }

  window.addEventListener("load", () => {
    check();
    window.setInterval(check, intervalMs);
    window.setInterval(flushPendingReload, 800);
  });

  window.addEventListener("focus", check);
  window.addEventListener("visibilitychange", () => {
    if (!document.hidden) check();
  });
  window.addEventListener("click", flushPendingReload);
})();
