// Раздел Blog: публикации, авторы и комментарии из JSONPlaceholder
import { requestJSON } from "./api.js";
import { showState } from "./state.js";
import { debounce } from "./utils.js";

const base = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6;

// ---------- Состояние ----------
let posts = [];
let users = [];
let query = "";
let authorId = "all";
let limit = PAGE_SIZE;

let loading = false; // защита от повторной загрузки раздела
let initialized = false;

const commentsCache = new Map(); // postId -> массив комментариев
const loadingComments = new Set(); // ID постов, для которых запрос уже идёт

const el = (id) => document.getElementById(id);

// ---------- Запросы ----------
async function loadComments(postId) {
  return requestJSON(base + "/posts/" + postId + "/comments");
}

// ---------- Фильтрация ----------
function filterPosts(postList, searchQuery, selectedAuthorId) {
  return postList.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) &&
      (selectedAuthorId === "all" || post.userId === Number(selectedAuthorId))
  );
}

// ---------- Комментарии ----------
function renderComments(listEl, comments) {
  listEl.replaceChildren(
    ...comments.map((comment) => {
      const item = document.createElement("article");
      item.classList.add("blog-comment");

      const name = document.createElement("strong");
      name.textContent = comment.name;

      const text = document.createElement("p");
      text.textContent = comment.body;

      item.append(name, text);

      return item;
    })
  );
}

// Загружает комментарии в область карточки; ошибка не ломает весь Blog
async function loadCommentsInto(postId, area) {
  const status = area.querySelector(".blog-comments__status");
  const retry = area.querySelector(".blog-comments__retry");
  const listEl = area.querySelector(".blog-comments__list");

  // Для той же публикации параллельный запрос не создаём
  if (loadingComments.has(postId)) return;

  if (commentsCache.has(postId)) {
    const cached = commentsCache.get(postId);

    retry.hidden = true;
    status.hidden = cached.length > 0;
    status.textContent = cached.length > 0 ? "" : "Комментариев пока нет.";
    renderComments(listEl, cached);
    return;
  }

  loadingComments.add(postId);
  retry.hidden = true;
  retry.disabled = true;
  status.hidden = false;
  status.textContent = "Загрузка комментариев…";
  listEl.replaceChildren();

  try {
    const comments = await loadComments(postId);

    commentsCache.set(postId, comments);

    // Loading / Empty / Success
    status.hidden = comments.length > 0;
    status.textContent = comments.length > 0 ? "" : "Комментариев пока нет.";
    renderComments(listEl, comments);
  } catch (err) {
    // Error + Retry
    status.hidden = false;
    status.textContent = "Не удалось загрузить комментарии (" + err.message + ").";
    retry.hidden = false;
  } finally {
    loadingComments.delete(postId);
    retry.disabled = false;
  }
}

// ---------- Карточка публикации ----------
function createBlogCard(post, author) {
  const card = document.createElement("article");
  card.classList.add("blog-card");

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  body.classList.add("blog-card__body");
  body.textContent = post.body;

  const name = document.createElement("p");
  name.classList.add("blog-card__author");
  name.textContent = author?.name ?? "Неизвестный автор";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.classList.add("button", "button-outline", "blog-card__more");
  toggleBtn.textContent = "Читать подробнее";
  toggleBtn.setAttribute("aria-expanded", "false");

  // Область комментариев
  const area = document.createElement("div");
  area.classList.add("blog-comments");
  area.id = "blog-comments-" + post.id;
  area.hidden = true;
  toggleBtn.setAttribute("aria-controls", area.id);

  const status = document.createElement("p");
  status.classList.add("blog-comments__status");
  status.setAttribute("role", "status");
  status.hidden = true;

  const retry = document.createElement("button");
  retry.type = "button";
  retry.classList.add("button", "button-outline", "blog-comments__retry");
  retry.textContent = "Повторить";
  retry.hidden = true;

  const listEl = document.createElement("div");
  listEl.classList.add("blog-comments__list");

  area.append(status, retry, listEl);

  toggleBtn.addEventListener("click", () => {
    const willOpen = area.hidden;

    area.hidden = !willOpen;
    toggleBtn.setAttribute("aria-expanded", String(willOpen));
    toggleBtn.textContent = willOpen ? "Скрыть комментарии" : "Читать подробнее";

    if (willOpen) loadCommentsInto(post.id, area);
  });

  retry.addEventListener("click", () => loadCommentsInto(post.id, area));

  card.append(title, body, name, toggleBtn, area);

  return card;
}

// ---------- Рендер списка ----------
function renderBlog() {
  const listEl = el("blog-list");
  const moreBtn = el("blog-more");
  const emptyEl = el("blog-empty");
  const countEl = el("blog-count");

  if (!listEl) return;

  const filtered = filterPosts(posts, query, authorId);
  const visible = filtered.slice(0, limit);

  listEl.replaceChildren(
    ...visible.map((post) =>
      createBlogCard(post, users.find((user) => user.id === post.userId))
    )
  );

  if (countEl) {
    countEl.textContent =
      "Найдено: " + filtered.length + " из " + posts.length +
      " • Показано: " + visible.length;
  }

  if (emptyEl) emptyEl.hidden = filtered.length > 0;
  if (moreBtn) moreBtn.hidden = limit >= filtered.length;
}

function fillAuthors() {
  const select = el("blog-author");

  if (!select) return;

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Все авторы";

  const options = users.map((user) => {
    const option = document.createElement("option");
    option.value = String(user.id);
    option.textContent = user.name;
    return option;
  });

  select.replaceChildren(allOption, ...options);
  select.value = authorId;
}

// Обработчики подключаются один раз
function init() {
  if (initialized) return;
  initialized = true;

  const search = el("blog-search");
  const select = el("blog-author");
  const moreBtn = el("blog-more");
  const retryBtn = el("blog-retry");

  const delayedRender = debounce(renderBlog, 300);

  if (search) {
    search.addEventListener("input", () => {
      query = search.value;
      limit = PAGE_SIZE;
      delayedRender();
    });
  }

  if (select) {
    select.addEventListener("change", () => {
      authorId = select.value;
      limit = PAGE_SIZE;
      delayedRender.cancel();
      renderBlog();
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      limit += PAGE_SIZE;
      renderBlog();
    });
  }

  if (retryBtn) retryBtn.addEventListener("click", loadBlog);
}

// Публикации и авторы загружаются параллельно
export async function loadBlog() {
  init();

  if (loading) return;

  loading = true;

  const retryBtn = el("blog-retry");
  if (retryBtn) retryBtn.disabled = true;

  try {
    showState("blog", "loading");

    [posts, users] = await Promise.all([
      requestJSON(base + "/posts"),
      requestJSON(base + "/users")
    ]);

    if (!Array.isArray(posts) || !Array.isArray(users)) {
      throw new Error("Некорректный формат данных");
    }

    limit = PAGE_SIZE;
    fillAuthors();
    renderBlog();
    showState("blog", posts.length === 0 ? "empty" : "success");
  } catch (err) {
    showState("blog", "error", err.message);
  } finally {
    loading = false;
    if (retryBtn) retryBtn.disabled = false;
  }
}
