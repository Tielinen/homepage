(() => {
  const link = document.querySelector(".site-language-link");
  if (!link) return;

  const key = "tielinen-preferred-language";
  const target = link.hreflang;
  const current = document.documentElement.lang;
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // The language links still work when browser storage is disabled.
  }
  if (saved !== "en" && saved !== "fi") saved = null;

  const browserLanguage = (navigator.languages?.[0] || navigator.language || "")
    .toLowerCase().split("-")[0];
  const suggested = saved || (current === "en" && browserLanguage === "fi" ? "fi" : null);
  if (suggested === target) {
    link.classList.add("is-preferred");
    const hint = document.getElementById("site-language-preference");
    if (hint) {
      hint.hidden = false;
      link.setAttribute("aria-describedby", hint.id);
    }
  }

  link.addEventListener("click", () => {
    try {
      localStorage.setItem(key, target);
    } catch {
      // Navigation never depends on saving the preference.
    }
  });
})();
