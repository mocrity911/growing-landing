// FAQ: раскрытие и скрытие ответов

let initialized = false;

export function initFAQ() {
  if (initialized) return;
  initialized = true;

  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      btn.setAttribute("aria-expanded", String(!isExpanded));

      if (answer) answer.hidden = isExpanded;
      if (icon) icon.textContent = isExpanded ? "+" : "−";
    });
  });
}
