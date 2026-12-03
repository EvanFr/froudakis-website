(() => {
  const root = document.documentElement;
  const key = "cv-theme";

  function setTheme(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      theme === "light" ? "#fafaf7" : "#101413";
  }

  let initial = "dark";
  try {
    if (localStorage.getItem(key) === "light") initial = "light";
  } catch { /* The switch also works without browser storage. */ }
  setTheme(initial);

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    function updateLabel() {
      button.textContent = root.dataset.theme === "light" ? "Dark theme" : "Light theme";
    }
    updateLabel();
    button.hidden = false;
    button.addEventListener("click", () => {
      setTheme(root.dataset.theme === "light" ? "dark" : "light");
      updateLabel();
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
    });
  });
})();
