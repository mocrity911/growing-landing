// Тёмная / светлая тема с сохранением в localStorage
import { storageGet, storageSet } from "./storage.js";

let initialized = false;

export function initTheme() {
  if (initialized) return;
  initialized = true;

  const themeBtn = document.querySelector(".theme-toggle");
  if (!themeBtn) return;

  const themeIcon = themeBtn.querySelector(".theme-icon");

  function applyTheme(dark) {
    document.body.classList.toggle("dark-theme", dark);

    if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";

    themeBtn.setAttribute("aria-pressed", String(dark));
  }

  themeBtn.disabled = false;

  // Восстанавливаем тему при загрузке страницы
  applyTheme(storageGet(localStorage, "theme") === "dark");

  themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-theme");

    applyTheme(dark);
    storageSet(localStorage, "theme", dark ? "dark" : "light");
  });
}
