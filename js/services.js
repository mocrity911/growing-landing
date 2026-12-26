// Раздел «Услуги»: данные приходят из data/services.json

let services = [];

export function getServices() {
  return services;
}

// Обновляет внутренние данные и вызывает рендер
export function setServices(list) {
  services = Array.isArray(list) ? list : [];
  renderServices();
}

function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("button", "button-outline", "service-order");
  orderBtn.dataset.service = service.service;
  orderBtn.textContent = "Заказать";

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  card.append(icon, number, title, description, orderBtn, arrow);

  return card;
}

function renderServices() {
  const container = document.getElementById("services-list");

  if (!container) return;

  // replaceChildren() очищает контейнер: повторный вызов не создаёт дубли
  container.replaceChildren(
    ...services.map((service, index) => createServiceCard(service, index))
  );
}
