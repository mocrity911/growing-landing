// Данные разработчика
const developer = {
    name: "Амина",
    position: "Начинающий веб-разработчик",
    age: 18,
    projectCount: 12,
    monthsLearning: 4,
    isAvailable: true,
    contacts: {
        email: "Amina@example.com",
        phone: "+996555123456",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    services: [
        {
            icon: "◈",
            serviceValue: "landing",
            title: "Лендинги",
            description: "Современные одностраничные сайты с понятной структурой."
        },
        {
            icon: "▦",
            serviceValue: "adaptive",
            title: "Адаптивная вёрстка",
            description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
        },
        {
            icon: "⌘",
            serviceValue: "interactive",
            title: "Интерактивность",
            description: "Кнопки, формы и динамические элементы на JavaScript."
        }
    ]
};

// Массив из 12 проектов (по 4 на категории landing, shop, app)
const projects = [
    {
        id: 1,
        title: "Growing Landing",
        description: "Учебный сайт-портфолио с динамическими карточками, поиском и формой.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project-1.svg"
    },
    {
        id: 2,
        title: "Nordic Studio",
        description: "Минималистичный промо-сайт дизайн-студии с сеткой проектов.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-2.svg"
    },
    {
        id: 3,
        title: "Nomad Travel",
        description: "Лендинг авторских туров по горным маршрутам Кыргызстана.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/project-3.svg"
    },
    {
        id: 4,
        title: "Coffee Craft",
        description: "Сайт городской кофейни с меню напитков и блоком отзывов.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-4.svg"
    },
    {
        id: 5,
        title: "Smart Shop",
        description: "Интернет-магазин электроники с фильтрацией каталога и корзиной.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/project-5.svg"
    },
    {
        id: 6,
        title: "Green Market",
        description: "Магазин фермерских продуктов с карточками товаров и акциями.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-6.svg"
    },
    {
        id: 7,
        title: "BookStore KG",
        description: "Онлайн-каталог книг с подборками по жанрам и рейтингом.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "TypeScript"],
        rating: 5,
        year: 2026,
        image: "images/project-7.svg"
    },
    {
        id: 8,
        title: "Minimal Wear",
        description: "Магазин базовой одежды с адаптивной сеткой размеров.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 4,
        year: 2025,
        image: "images/project-8.svg"
    },
    {
        id: 9,
        title: "Pulse Task Manager",
        description: "Веб-приложение для планирования задач, дедлайнов и статусов.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
        rating: 5,
        year: 2026,
        image: "images/project-9.svg"
    },
    {
        id: 10,
        title: "Weather Forecast App",
        description: "Приложение прогноза погоды по городам с чистым интерфейсом.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-10.svg"
    },
    {
        id: 11,
        title: "Finance Tracker",
        description: "Учёт личных расходов и доходов с подсчётом баланса.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "TypeScript"],
        rating: 5,
        year: 2026,
        image: "images/project-11.svg"
    },
    {
        id: 12,
        title: "Quiz Trainer",
        description: "Интерактивный тренажёр вопросов для проверки знаний.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "images/project-12.svg"
    }
];

// Вывод информации о разработчике и статистики
const nameEl = document.querySelector("#developer-name");
if (nameEl) {
    nameEl.textContent = "Привет! Я " + developer.name + " 👋";
}

const posEl = document.querySelector("#developer-position");
if (posEl) {
    posEl.textContent = developer.position;
}

const cityEl = document.querySelector("#developer-city");
const emailEl = document.querySelector("#developer-email");
if (cityEl) {
    cityEl.textContent = "Город: " + developer.contacts.city;
}
if (emailEl) {
    emailEl.textContent = "Email: " + developer.contacts.email;
}

const statProj = document.querySelector("#stat-projects");
const statExp = document.querySelector("#stat-experience");
const statSkills = document.querySelector("#stat-skills");
if (statProj) {
    statProj.textContent = projects.length;
}
if (statExp) {
    statExp.textContent = developer.monthsLearning;
}
if (statSkills) {
    statSkills.textContent = developer.skills.length;
}

const skillsCountEl = document.querySelector("#skills-count");
if (skillsCountEl) {
    skillsCountEl.textContent = developer.skills.length;
}

const availEl = document.querySelector("#developer-availability");
if (availEl) {
    if (developer.isAvailable) {
        availEl.textContent = "● Открыт к новым проектам";
    } else {
        availEl.textContent = "● Сейчас не принимаю проекты";
    }
}

// Навыки
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const skillsListContainer = document.querySelector("#skills-list");
    if (!skillsListContainer) {
        return;
    }
    skillsListContainer.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        skillsListContainer.appendChild(createSkillTag(skills[i]));
    }
}

// Услуги и связь с формой (Задание 14)
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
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
    orderBtn.classList.add("order-btn");
    orderBtn.textContent = "Заказать";
    orderBtn.dataset.service = service.serviceValue;

    orderBtn.addEventListener("click", () => {
        const serviceSelect = document.querySelector("#contact-service");
        const nameInput = document.querySelector("#contact-name");
        const form = document.querySelector("#contact-form");

        if (serviceSelect) {
            serviceSelect.value = orderBtn.dataset.service;
            validateService();
        }
        if (form) {
            form.scrollIntoView({ behavior: "smooth" });
        }
        if (nameInput) {
            nameInput.focus();
        }
    });

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗️";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderBtn);
    card.appendChild(arrow);

    return card;
}

function renderServices(services) {
    const servicesListContainer = document.querySelector("#services-list");
    if (!servicesListContainer) {
        return;
    }
    servicesListContainer.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        servicesListContainer.appendChild(createServiceCard(services[i], i));
    }
}

if (developer.services.length === 3) {
    developer.services.push({
        icon: "✦",
        serviceValue: "webapp",
        title: "Веб-приложения",
        description: "Создание интерактивных веб-приложений с удобным интерфейсом."
    });
}

renderSkills(developer.skills);
renderServices(developer.services);

// Карточки проектов и динамический поиск (Задания 02–05)
const projectsListEl = document.querySelector("#projects-list");
const projectsCountEl = document.querySelector("#projects-count");
const emptyStateEl = document.querySelector("#empty-state");
const showMoreBtn = document.querySelector("#show-more-btn");
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search-btn");
const techSelect = document.querySelector("#tech-select");
const sortSelect = document.querySelector("#sort-select");
const filterButtons = document.querySelectorAll("#project-filters .filter-button");

let query = "";
let selectedCategory = "all";
let selectedTech = "all";
let sortBy = "default";
let limit = 4;

// Задание 03 и 04: поиск по title, description и technologies
function searchProjects(projectList, searchQuery = "") {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (normalizedQuery === "") {
        return projectList;
    }

    return projectList.filter((project) => {
        const titleMatch = project.title.toLowerCase().includes(normalizedQuery);
        const descMatch = project.description.toLowerCase().includes(normalizedQuery);
        const techMatch = project.technologies.some((tech) =>
            tech.toLowerCase().includes(normalizedQuery)
        );
        return titleMatch || descMatch || techMatch;
    });
}

function filterProjects(projectList, category) {
    if (category === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.category === category);
}

function filterByTechnology(projectList, technology) {
    if (technology === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.technologies.includes(technology));
}

function sortProjects(projectList, sortType) {
    const copy = [...projectList];
    if (sortType === "title") {
        copy.sort((a, b) => a.title.localeCompare(b.title, "ru"));
    } else if (sortType === "rating") {
        copy.sort((a, b) => b.rating - a.rating);
    } else if (sortType === "year") {
        copy.sort((a, b) => b.year - a.year);
    }
    return copy;
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const art = document.createElement("div");
    art.classList.add("project-art");

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    art.appendChild(img);

    const meta = document.createElement("div");
    meta.classList.add("project-meta");

    const topRow = document.createElement("div");
    topRow.classList.add("project-top");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const badge = document.createElement("span");
    badge.classList.add("project-badge");
    badge.textContent = project.category;

    topRow.appendChild(title);
    topRow.appendChild(badge);

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const techsWrap = document.createElement("div");
    techsWrap.classList.add("project-techs");
    for (let i = 0; i < project.technologies.length; i++) {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = project.technologies[i];
        techsWrap.appendChild(tag);
    }

    const footerRow = document.createElement("div");
    footerRow.classList.add("project-footer");

    const ratingSpan = document.createElement("span");
    ratingSpan.textContent = "Рейтинг: " + project.rating + "/5";

    const yearSpan = document.createElement("span");
    yearSpan.textContent = "Год: " + project.year;

    footerRow.appendChild(ratingSpan);
    footerRow.appendChild(yearSpan);

    meta.appendChild(topRow);
    meta.appendChild(desc);
    meta.appendChild(techsWrap);
    meta.appendChild(footerRow);

    card.appendChild(art);
    card.appendChild(meta);

    return card;
}

function renderProjects(projectList, currentLimit = 4) {
    if (!projectsListEl) {
        return;
    }
    projectsListEl.textContent = "";
    const visibleItems = projectList.slice(0, currentLimit);
    for (let i = 0; i < visibleItems.length; i++) {
        projectsListEl.appendChild(createProjectCard(visibleItems[i]));
    }
}

function updateCounter(foundCount, shownCount) {
    if (!projectsCountEl) {
        return;
    }
    projectsCountEl.textContent =
        "Найдено: " + foundCount + " из " + projects.length + " • Показано: " + shownCount;
}

function updateEmptyState(filteredList) {
    if (!emptyStateEl || !showMoreBtn) {
        return;
    }
    if (filteredList.length === 0) {
        emptyStateEl.classList.remove("is-hidden");
        showMoreBtn.classList.add("is-hidden");
    } else {
        emptyStateEl.classList.add("is-hidden");
        if (limit >= filteredList.length) {
            showMoreBtn.classList.add("is-hidden");
        } else {
            showMoreBtn.classList.remove("is-hidden");
        }
    }
}

// Задание 05: единое обновление проектов
function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, selectedCategory);
    result = filterByTechnology(result, selectedTech);
    result = sortProjects(result, sortBy);

    const shownCount = Math.min(result.length, limit);
    renderProjects(result, limit);
    updateCounter(result.length, shownCount);
    updateEmptyState(result);
}

// События поиска, фильтров, сортировки и Show More
if (searchInput) {
    searchInput.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;
        updateProjects();
    });
}

if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        query = "";
        limit = 4;
        updateProjects();
    });
}

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", () => {
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("is-selected");
        }
        filterButtons[i].classList.add("is-selected");
        selectedCategory = filterButtons[i].dataset.category;
        limit = 4;
        updateProjects();
    });
}

if (techSelect) {
    techSelect.addEventListener("change", () => {
        selectedTech = techSelect.value;
        limit = 4;
        updateProjects();
    });
}

if (sortSelect) {
    sortSelect.addEventListener("change", () => {
        sortBy = sortSelect.value;
        limit = 4;
        updateProjects();
    });
}

if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
        limit += 4;
        updateProjects();
    });
}

updateProjects();

// Форма обратной связи, RegExp, маска и валидация (Задания 06–13)
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");

const messageCountEl = document.querySelector("#message-count");
const formFeedbackEl = document.querySelector("#form-feedback");

const nameRe = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, errorEl, message) {
    if (errorEl) {
        errorEl.textContent = message;
    }
    if (input) {
        const hasError = message !== "";
        input.classList.toggle("invalid", hasError);
        input.classList.toggle("valid", !hasError);
        input.setAttribute("aria-invalid", String(hasError));
    }
    return message === "";
}

function validateName() {
    const value = nameInput ? nameInput.value.trim() : "";
    if (value.length < 2 || value.length > 50) {
        return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов");
    }
    if (!nameRe.test(value)) {
        return showResult(nameInput, nameError, "Разрешены только буквы, пробел, дефис и апостроф");
    }
    return showResult(nameInput, nameError, "");
}

function validateEmail() {
    const value = emailInput ? emailInput.value.trim() : "";
    if (!emailRe.test(value)) {
        return showResult(emailInput, emailError, "Введите корректный email (например: user@mail.com)");
    }
    return showResult(emailInput, emailError, "");
}

function validatePhone() {
    const raw = phoneInput ? phoneInput.value.trim() : "";
    const cleaned = raw.replace(/[\s()-]/g, "");
    if (!phoneRe.test(cleaned)) {
        return showResult(phoneInput, phoneError, "Введите номер в формате +996 и 9 цифр");
    }
    return showResult(phoneInput, phoneError, "");
}

function validateService() {
    const value = serviceSelect ? serviceSelect.value : "";
    if (value === "") {
        return showResult(serviceSelect, serviceError, "Выберите услугу из списка");
    }
    return showResult(serviceSelect, serviceError, "");
}

function validateMessage() {
    const value = messageInput ? messageInput.value.trim() : "";
    if (value.length < 10 || value.length > 500) {
        return showResult(messageInput, messageError, "Сообщение должно содержать от 10 до 500 символов");
    }
    return showResult(messageInput, messageError, "");
}

function validateAgreement() {
    const checked = agreementInput ? agreementInput.checked : false;
    if (!checked) {
        return showResult(agreementInput, agreementError, "Необходимо подтвердить согласие");
    }
    return showResult(agreementInput, agreementError, "");
}

// Задание 11: маска телефона +996 (700) 123-456
function formatPhoneMask(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);

    if (digits.length === 0) {
        return "";
    }
    let formatted = "+996 (" + digits.slice(0, 3);
    if (digits.length > 3) {
        formatted += ") " + digits.slice(3, 6);
    }
    if (digits.length > 6) {
        formatted += "-" + digits.slice(6, 9);
    }
    return formatted;
}

if (phoneInput) {
    phoneInput.addEventListener("input", () => {
        phoneInput.value = formatPhoneMask(phoneInput.value);
    });
}

// Счётчик символов сообщения (Задание 12)
function updateMessageCounter() {
    if (messageCountEl && messageInput) {
        messageCountEl.textContent = String(messageInput.value.length);
    }
}

if (messageInput) {
    messageInput.addEventListener("input", updateMessageCounter);
}

// Задание 07 и Задание 13: единый обработчик submit
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const a = validateName();
        const b = validateEmail();
        const c = validatePhone();
        const e = validateService();
        const f = validateMessage();
        const g = validateAgreement();

        if (!(a && b && c && e && f && g)) {
            if (formFeedbackEl) {
                formFeedbackEl.textContent = "Проверьте выделенные поля и исправьте ошибки.";
                formFeedbackEl.classList.remove("is-success");
                formFeedbackEl.classList.add("is-error");
            }
            return;
        }

        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData);
        console.log("Данные формы:", payload);

        if (formFeedbackEl) {
            formFeedbackEl.textContent = "Заявка успешно отправлена (локально, без сервера)!";
            formFeedbackEl.classList.remove("is-error");
            formFeedbackEl.classList.add("is-success");
        }

        contactForm.reset();
        updateMessageCounter();

        const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
        const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];

        for (let i = 0; i < fields.length; i++) {
            if (fields[i]) {
                fields[i].classList.remove("invalid", "valid");
                fields[i].removeAttribute("aria-invalid");
            }
        }
        for (let i = 0; i < errors.length; i++) {
            if (errors[i]) {
                errors[i].textContent = "";
            }
        }
    });
}