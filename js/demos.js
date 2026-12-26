// Учебные выводы в консоль из предыдущих лабораторных (JSON, методы массивов, Promise)
import { sendForm } from "./form.js";

export function runConsoleDemos(projects) {
  // ЛР №14, Задание 01. JSON
  console.log("--- ЛР №14: Задание 01 (JSON) ---");

  const jsonProjects = JSON.stringify(projects);
  const restored = JSON.parse(jsonProjects);

  console.log("Тип JSON-строки:", typeof jsonProjects);
  console.log("Тип после parse:", typeof restored, "Это массив:", Array.isArray(restored));
  console.log("Проектов до stringify:", projects.length, "| после parse:", restored.length);

  // ЛР №12. Методы массивов
  console.log("--- ЛР №12: методы массивов ---");
  console.log("map:", projects.map((project) => project.title));
  console.log("find (id=5):", projects.find((project) => project.id === 5)?.title);
  console.log("find (id=999):", projects.find((project) => project.id === 999));
  console.log("some (React):", projects.some((p) => p.technologies.includes("React")));
  console.log("some (Angular):", projects.some((p) => p.technologies.includes("Angular")));
  console.log(
    "Рейтинг > 4:",
    projects.filter((project) => project.rating > 4).map((project) => project.title)
  );

  // ЛР №14, Задание 12. Promise: оба сценария
  console.log("--- ЛР №14: Задание 12 (Promise) ---");

  sendForm(true)
    .then((result) => console.log("[success=true] then:", result))
    .catch((err) => console.log("[success=true] catch:", err.message))
    .finally(() => console.log("[success=true] finally: завершено"));

  sendForm(false)
    .then((result) => console.log("[success=false] then:", result))
    .catch((err) => console.log("[success=false] catch:", err.message))
    .finally(() => console.log("[success=false] finally: завершено"));
}
