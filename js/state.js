// Состояния раздела: loading, error, empty, success.
// Для раздела "name" в разметке ожидаются элементы:
//   #name-status  — сообщение (role="status", hidden)
//   #name-retry   — кнопка «Повторить» (hidden)
//   #name-content — контейнер с содержимым

const TEXT = {
  projects: {
    loading: "Загружаем проекты…",
    empty: "Проектов пока нет.",
    error: "Не удалось загрузить проекты."
  },
  services: {
    loading: "Загружаем услуги…",
    empty: "Услуг пока нет.",
    error: "Не удалось загрузить услуги."
  },
  reviews: {
    loading: "Загружаем отзывы…",
    empty: "Отзывов пока нет.",
    error: "Не удалось загрузить отзывы."
  },
  blog: {
    loading: "Загружаем публикации…",
    empty: "Публикаций пока нет.",
    error: "Не удалось загрузить Blog."
  }
};

export function showState(name, state, message = "") {
  const status = document.getElementById(`${name}-status`);
  const retry = document.getElementById(`${name}-retry`);
  const content = document.getElementById(`${name}-content`);

  if (status) {
    const isSuccess = state === "success";
    const base = TEXT[name]?.[state] ?? "";

    status.hidden = isSuccess;
    status.className = isSuccess ? "content-status" : `content-status ${state}`;
    status.textContent = isSuccess
      ? ""
      : (state === "error" && message ? `${base.replace(/\.$/, "")}: ${message}` : base);
  }

  // Контент виден только при успехе: при ошибке старые карточки скрыты
  if (content) content.hidden = state !== "success";

  // «Повторить» доступна только после ошибки
  if (retry) retry.hidden = state !== "error";
}
