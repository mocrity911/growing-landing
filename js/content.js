// Загрузка локальных данных (projects, services, reviews) и состояния разделов
import { loadJSON } from "./api.js";
import { showState } from "./state.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

const SECTIONS = ["projects", "services", "reviews"];

let loading = false; // флаг: пока идёт загрузка, повторный запрос не создаётся
let initialized = false;

// Параллельная загрузка трёх JSON-файлов
export function loadContent() {
  return Promise.all([
    loadJSON("projects.json"),
    loadJSON("services.json"),
    loadJSON("reviews.json")
  ]);
}

function renderContent([projectsData, servicesData, reviewsData]) {
  if (![projectsData, servicesData, reviewsData].every(Array.isArray)) {
    throw new Error("Некорректный формат данных");
  }

  setProjects(projectsData);
  setServices(servicesData);
  setReviews(reviewsData);

  // Пустой массив — это не ошибка, а состояние Empty
  [projectsData, servicesData, reviewsData].forEach((list, index) => {
    showState(SECTIONS[index], list.length === 0 ? "empty" : "success");
  });
}

function setRetryDisabled(disabled) {
  document.querySelectorAll(".content-retry").forEach((button) => {
    button.disabled = disabled;
  });
}

export async function reload() {
  if (loading) return;

  loading = true;
  setRetryDisabled(true);

  try {
    SECTIONS.forEach((name) => showState(name, "loading"));

    const data = await loadContent();

    renderContent(data);
  } catch (err) {
    SECTIONS.forEach((name) => showState(name, "error", err.message));
  } finally {
    loading = false;
    setRetryDisabled(false);
  }
}

// Один обработчик click на кнопках «Повторить»; подключается один раз
export function initContent() {
  if (initialized) return;
  initialized = true;

  document.querySelectorAll(".content-retry").forEach((button) => {
    button.addEventListener("click", reload);
  });
}
