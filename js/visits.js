// Счётчик загрузок страницы в текущей вкладке (sessionStorage)
import { storageGet, storageSet } from "./storage.js";

let initialized = false;

export function initVisits() {
  if (initialized) return;
  initialized = true;

  const storedVisits = Number(storageGet(sessionStorage, "visits") ?? 0);
  const visits = (Number.isFinite(storedVisits) ? storedVisits : 0) + 1;

  storageSet(sessionStorage, "visits", String(visits));
  console.log("Загрузок страницы в этой вкладке:", visits);

  const visitsEl = document.getElementById("visits-count");
  if (visitsEl) visitsEl.textContent = String(visits);
}
