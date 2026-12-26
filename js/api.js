// Универсальная загрузка данных (Fetch API)

// Выполняет запрос и возвращает данные из JSON.
// fetch() не отклоняет Promise при HTTP-ошибке (404, 500), поэтому проверяем response.ok.
export async function requestJSON(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  // 204 No Content — тела нет, вызывать json() нельзя
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// Загрузка локального JSON-файла из папки data/
export function loadJSON(file) {
  return requestJSON("./data/" + file);
}
