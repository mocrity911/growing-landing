// Раздел «Портфолио»: данные из data/projects.json, фильтры, поиск, избранное
import { readJSON, writeJSON } from "./storage.js";
import { debounce } from "./utils.js";

// ---------- Единое состояние (State) ----------
let projects = []; // данные приходят из JSON через setProjects()
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";
let limit = 4;
let onlyFavorites = false;

let favorites = readJSON("favorites", []); // только ID проектов

if (!Array.isArray(favorites)) favorites = [];

let initialized = false;

// Элементы интерфейса (заполняются в initProjects)
let categoryButtons = [];
let techSelect = null;
let sortSelect = null;
let favoritesBtn = null;
let favoritesCountEl = null;

export function getProjects() {
  return projects;
}

// Обновляет внутренние данные и вызывает существующий рендер
export function setProjects(list) {
  projects = Array.isArray(list) ? list : [];

  if (projects.length > 0) {
    const ids = projects.map((project) => project.id);

    // Убираем ID, которых нет в данных, и дубли
    favorites = favorites.filter(
      (id, index, all) => ids.includes(id) && all.indexOf(id) === index
    );
  }

  limit = 4;
  updateProjects();
}

// ---------- Карточка проекта (через DOM, без innerHTML) ----------
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-card__image");

  const body = document.createElement("div");
  body.classList.add("project-card__body");

  const topRow = document.createElement("div");
  topRow.classList.add("project-card__top");

  const rating = document.createElement("span");
  rating.classList.add("project-card__rating");
  rating.textContent = "★ " + project.rating + "/5";

  const year = document.createElement("span");
  year.classList.add("project-card__year");
  year.textContent = String(project.year);

  topRow.append(rating, year);

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-card__desc");
  desc.textContent = project.description;

  const techList = document.createElement("div");
  techList.classList.add("project-card__techs");

  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  body.append(topRow, title, desc, techList);
  card.append(img, body);

  // Кнопка «Избранное»
  const isFav = favorites.includes(project.id);
  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("favorite-btn");
  heart.dataset.favoriteId = String(project.id);
  heart.textContent = isFav ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(isFav));
  heart.setAttribute("aria-label", "Избранное: " + project.title);
  heart.addEventListener("click", () => toggleFavorite(project.id));
  card.appendChild(heart);

  return card;
}

function renderProjects(projectList, currentLimit = 4) {
  const listContainer = document.getElementById("projects-list");

  if (!listContainer) return;

  listContainer.replaceChildren(
    ...projectList.slice(0, currentLimit).map(createProjectCard)
  );
}

// ---------- Поиск, фильтры, сортировка ----------
function searchProjects(projectList, searchQuery = "") {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  if (!normalizedQuery) return projectList;

  return projectList.filter((project) =>
    project.title.toLowerCase().includes(normalizedQuery) ||
    project.description.toLowerCase().includes(normalizedQuery) ||
    project.technologies.some((tech) =>
      tech.toLowerCase().includes(normalizedQuery)
    )
  );
}

function filterProjects(projectList, selectedCategory = "all") {
  if (selectedCategory === "all") return projectList;

  return projectList.filter((project) => project.category === selectedCategory);
}

function filterByTechnology(projectList, selectedTech = "all") {
  if (selectedTech === "all") return projectList;

  return projectList.filter((project) =>
    project.technologies.includes(selectedTech)
  );
}

function filterFavorites(projectList) {
  return onlyFavorites
    ? projectList.filter((project) => favorites.includes(project.id))
    : projectList;
}

function sortProjects(projectList, selectedSort = "default") {
  const copy = [...projectList];

  switch (selectedSort) {
    case "name-asc":
      copy.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-desc":
      copy.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "rating-desc":
      copy.sort((a, b) => b.rating - a.rating);
      break;
    case "year-desc":
      copy.sort((a, b) => b.year - a.year);
      break;
    default:
      break;
  }

  return copy;
}

// ---------- Счётчик, Empty State, избранное ----------
function updateCounter(foundCount) {
  const counterEl = document.getElementById("count");

  if (!counterEl) return;

  const shownCount = Math.min(foundCount, limit);

  counterEl.textContent =
    "Найдено: " + foundCount + " из " + projects.length +
    " • Показано: " + shownCount;
}

function updateEmptyState(filteredList) {
  const emptyStateEl = document.getElementById("empty-state");
  const showMoreButton = document.getElementById("show-more");
  const emptyTextEl = document.getElementById("empty-state-text");

  const isEmpty = filteredList.length === 0;

  if (emptyTextEl && isEmpty) {
    emptyTextEl.textContent =
      onlyFavorites && favorites.length === 0
        ? "В избранном пока ничего нет. Нажмите ♡ на карточке проекта, чтобы добавить его."
        : "По выбранным условиям совпадений нет. Попробуйте изменить поиск, фильтры или выбрать «Все».";
  }

  if (emptyStateEl) emptyStateEl.classList.toggle("hidden", !isEmpty);

  if (showMoreButton) {
    showMoreButton.classList.toggle("hidden", limit >= filteredList.length);
  }
}

function updateFavoritesUI() {
  if (favoritesCountEl) favoritesCountEl.textContent = String(favorites.length);

  if (favoritesBtn) {
    favoritesBtn.classList.toggle("active", onlyFavorites);
    favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
  }
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
  } else {
    favorites.push(id);
  }

  writeJSON("favorites", favorites);
  updateProjects();

  // После перерисовки возвращаем фокус на сердечко (удобно для клавиатуры)
  const heartBtn = document.querySelector(`[data-favorite-id="${id}"]`);
  if (heartBtn) heartBtn.focus();
}

// ---------- Единая функция обновления интерфейса ----------
function updateProjects() {
  let result = searchProjects(projects, query);

  result = filterProjects(result, category);
  result = filterByTechnology(result, technology);
  result = filterFavorites(result);
  result = sortProjects(result, sortBy);

  renderProjects(result, limit);
  updateCounter(result.length);
  updateEmptyState(result);
  updateFavoritesUI();
}

// ---------- Сохранение и восстановление фильтров ----------
function saveFilters() {
  writeJSON("filters", { category, technology, sortBy });
}

function restoreFilters() {
  const saved = readJSON("filters", {});
  const filters = saved && typeof saved === "object" ? saved : {};

  const categories = categoryButtons.map((btn) => btn.dataset.category);
  const technologies = techSelect
    ? [...techSelect.options].map((option) => option.value)
    : [];
  const sorts = sortSelect
    ? [...sortSelect.options].map((option) => option.value)
    : [];

  if (categories.includes(filters.category)) category = filters.category;
  if (technologies.includes(filters.technology)) technology = filters.technology;
  if (sorts.includes(filters.sortBy)) sortBy = filters.sortBy;

  // Синхронизируем интерфейс с состоянием
  categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  if (techSelect) techSelect.value = technology;
  if (sortSelect) sortSelect.value = sortBy;
}

// ---------- Инициализация: восстановление фильтров и обработчики (один раз) ----------
export function initProjects() {
  if (initialized) return;
  initialized = true;

  categoryButtons = [...document.querySelectorAll(".category")];
  techSelect = document.getElementById("tech");
  sortSelect = document.getElementById("sort");
  favoritesBtn = document.getElementById("favorites-filter");
  favoritesCountEl = document.getElementById("favorites-count");

  // Фильтры восстанавливаем до первого рендера
  restoreFilters();

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryButtons.forEach((b) => b.classList.remove("active"));

      btn.classList.add("active");
      category = btn.dataset.category;
      limit = 4;

      saveFilters();
      updateProjects();
    });
  });

  if (techSelect) {
    techSelect.addEventListener("change", () => {
      technology = techSelect.value;
      limit = 4;
      saveFilters();
      updateProjects();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      sortBy = sortSelect.value;
      limit = 4;
      saveFilters();
      updateProjects();
    });
  }

  if (favoritesBtn) {
    favoritesBtn.addEventListener("click", () => {
      onlyFavorites = !onlyFavorites;
      limit = 4;
      updateProjects();
    });
  }

  const showMoreBtn = document.getElementById("show-more");

  if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
      limit += 4;
      updateProjects();
    });
  }

  // Поиск с Debounce (300 мс)
  const searchInput = document.getElementById("project-search");
  const clearSearchButton = document.getElementById("clear-search");
  const delayedUpdate = debounce(updateProjects, 300);

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      query = searchInput.value; // State обновляем сразу
      limit = 4;

      if (query.trim() === "") {
        delayedUpdate.cancel();
        updateProjects(); // поле очищено — обновляем сразу
        return;
      }

      delayedUpdate(); // откладываем только рендер
    });
  }

  if (clearSearchButton && searchInput) {
    clearSearchButton.addEventListener("click", () => {
      searchInput.value = "";
      query = "";
      limit = 4;
      delayedUpdate.cancel();
      updateProjects();
      searchInput.focus();
    });
  }
}
