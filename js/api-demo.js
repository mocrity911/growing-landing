// Учебный модуль: HTTP-методы на JSONPlaceholder (задание 08).
// Не запускается вместе с сайтом: открывайте api-demo.html и нажимайте кнопку.
// Статусы ответов смотрите во вкладке DevTools → Network → Fetch/XHR.
import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com/posts";
const headers = { "Content-Type": "application/json" };
const post = { title: "Demo", body: "Text", userId: 1 };

export async function demo(log = console.log) {
  // GET — получение записи
  log("GET /posts/1", await requestJSON(base + "/1"));

  // POST создаёт запись (новый ID), PUT заменяет, PATCH меняет часть полей
  for (const method of ["POST", "PUT", "PATCH"]) {
    const url = method === "POST" ? base : base + "/1";
    const body = method === "PATCH" ? { title: "New" } : post;

    log(
      method + " " + url.replace("https://jsonplaceholder.typicode.com", ""),
      await requestJSON(url, { method, headers, body: JSON.stringify(body) })
    );
  }

  // DELETE — удаление (на JSONPlaceholder изменения только имитируются)
  log("DELETE /posts/1", await requestJSON(base + "/1", { method: "DELETE" }));
}
