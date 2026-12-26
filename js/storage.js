// Безопасная работа с localStorage / sessionStorage.
// Обращение к Storage обёрнуто в try/catch: браузер может запретить доступ
// (приватный режим), а JSON в хранилище может быть повреждён.

export function storageGet(storage, key) {
  try {
    return storage.getItem(key);
  } catch (error) {
    console.warn("Хранилище недоступно:", error);
    return null;
  }
}

export function storageSet(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch (error) {
    console.warn("Не удалось сохранить данные:", error);
  }
}

export function storageRemove(storage, key) {
  try {
    storage.removeItem(key);
  } catch (error) {
    console.warn("Не удалось удалить данные:", error);
  }
}

// Чтение JSON из localStorage; если ключа нет или JSON повреждён — запасное значение
export function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
  } catch (error) {
    console.warn(`Повреждённые данные в "${key}":`, error);
    return fallback;
  }
}

export function writeJSON(key, value) {
  storageSet(localStorage, key, JSON.stringify(value));
}
