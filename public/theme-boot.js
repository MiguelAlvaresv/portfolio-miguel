(() => {
  try {
    const path = location.pathname;
    const admin = path === "/admin" || path.indexOf("/admin/") === 0;
    const key = admin ? "portfolio-theme-admin" : "portfolio-theme-public";
    const stored = localStorage.getItem(key);
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const theme =
      stored === "light" || stored === "dark"
        ? stored
        : prefersDark
          ? "dark"
          : "light";
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    root.dataset.themeScope = admin ? "admin" : "public";
    root.style.colorScheme = theme;
  } catch (error) {
    void error;
  }
})();
