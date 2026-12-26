// Точка входа. Остальные модули импортируются автоматически.
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initVisits } from "./visits.js";
import { initProjects, getProjects } from "./projects.js";
import { initReviews } from "./reviews.js";
import { initContent, reload } from "./content.js";
import { loadBlog } from "./blog.js";
import { runConsoleDemos } from "./demos.js";

async function init() {
  // Инициализация, которая выполняется один раз
  initTheme();
  initFAQ();
  initForm();
  initVisits();

  // Фильтры восстанавливаются до первого рендера; обработчики — один раз
  initProjects();
  initReviews();
  initContent();

  // Локальные данные и Blog загружаются независимо:
  // ошибка Blog не блокирует остальные разделы (allSettled)
  await Promise.allSettled([reload(), loadBlog()]);

  const projects = getProjects();
  if (projects.length > 0) runConsoleDemos(projects);
}

init().catch(console.error);
