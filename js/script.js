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

// ==========================================
// Хранилища (localStorage & sessionStorage)
// ==========================================
const STORAGE_FILTERS_KEY = "growing_landing_filters_v1";
const STORAGE_FAVORITES_KEY = "growing_landing_favorites_v1";
const SESSION_DRAFT_KEY = "growing_landing_form_draft_v1";

function loadFavorites() {
    try {
        const raw = localStorage.getItem(STORAGE_FAVORITES_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveFavorites(ids) {
    try {
        localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(ids));
    } catch {
        // Игнорируем ошибку квоты хранилища
    }
}

function loadFilterState() {
    const defaults = {
        query: "",
        selectedCategory: "all",
        selectedTech: "all",
        sortBy: "default",
        limit: 4
    };
    try {
        const raw = localStorage.getItem(STORAGE_FILTERS_KEY);
        if (!raw) {
            return defaults;
        }
        const parsed = JSON.parse(raw);
        return {
            query: typeof parsed.query === "string" ? parsed.query : "",
            selectedCategory: typeof parsed.selectedCategory === "string" ? parsed.selectedCategory : "all",
            selectedTech: typeof parsed.selectedTech === "string" ? parsed.selectedTech : "all",
            sortBy: typeof parsed.sortBy === "string" ? parsed.sortBy : "default",
            limit: typeof parsed.limit === "number" && parsed.limit >= 4 ? parsed.limit : 4
        };
    } catch {
        return defaults;
    }
}

function saveFilterState() {
    try {
        localStorage.setItem(
            STORAGE_FILTERS_KEY,
            JSON.stringify({
                query,
                selectedCategory,
                selectedTech,
                sortBy,
                limit
            })
        );
    } catch {
        // Игнорируем ошибку квоты хранилища
    }
}

// ==========================================
// Утилита debounce для поиска
// ==========================================
function debounce(fn, delay = 250) {
    let timerId = null;
    return function (...args) {
        if (timerId !== null) {
            clearTimeout(timerId);
        }
        timerId = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}

// Услуги и связь с формой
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
            saveFormDraft();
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

// ==========================================
// Проекты, избранное, фильтры и автоподсветка
// ==========================================
const projectsListEl = document.querySelector("#projects-list");
const projectsCountEl = document.querySelector("#projects-count");
const emptyStateEl = document.querySelector("#empty-state");
const showMoreBtn = document.querySelector("#show-more-btn");
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search-btn");
const resetAllBtn = document.querySelector("#reset-all-btn");
const techSelect = document.querySelector("#tech-select");
const sortSelect = document.querySelector("#sort-select");
const filterButtons = document.querySelectorAll("#project-filters .filter-button");
const favoritesCountEl = document.querySelector("#favorites-count");

const initialState = loadFilterState();
let query = initialState.query;
let selectedCategory = initialState.selectedCategory;
let selectedTech = initialState.selectedTech;
let sortBy = initialState.sortBy;
let limit = initialState.limit;
let favoriteIds = loadFavorites();
let highlightIndex = 0;

function updateFavoritesBadge() {
    if (favoritesCountEl) {
        favoritesCountEl.textContent = String(favoriteIds.length);
    }
}

function toggleFavorite(projectId) {
    const idx = favoriteIds.indexOf(projectId);
    if (idx === -1) {
        favoriteIds.push(projectId);
    } else {
        favoriteIds.splice(idx, 1);
    }
    saveFavorites(favoriteIds);
    updateFavoritesBadge();
    updateProjects();
}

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
    if (category === "favorites") {
        return projectList.filter((project) => favoriteIds.includes(project.id));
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

function createProjectCard(project, isHighlighted) {
    const card = document.createElement("article");
    card.classList.add("project-card");
    if (isHighlighted) {
        card.classList.add("is-highlighted");
    }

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

    const actionsInline = document.createElement("div");
    actionsInline.classList.add("project-actions-inline");

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.classList.add("fav-btn");
    const isFav = favoriteIds.includes(project.id);
    if (isFav) {
        favBtn.classList.add("is-active");
    }
    favBtn.textContent = isFav ? "★ В избранном" : "☆ В избранное";
    favBtn.addEventListener("click", () => {
        toggleFavorite(project.id);
    });

    const badge = document.createElement("span");
    badge.classList.add("project-badge");
    badge.textContent = project.category;

    actionsInline.appendChild(favBtn);
    actionsInline.appendChild(badge);

    topRow.appendChild(title);
    topRow.appendChild(actionsInline);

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
    if (visibleItems.length > 0 && highlightIndex >= visibleItems.length) {
        highlightIndex = 0;
    }
    for (let i = 0; i < visibleItems.length; i++) {
        projectsListEl.appendChild(createProjectCard(visibleItems[i], i === highlightIndex));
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

function syncControlsWithState() {
    if (searchInput) {
        searchInput.value = query;
    }
    if (techSelect) {
        techSelect.value = selectedTech;
    }
    if (sortSelect) {
        sortSelect.value = sortBy;
    }
    for (let i = 0; i < filterButtons.length; i++) {
        const btnCategory = filterButtons[i].dataset.category;
        filterButtons[i].classList.toggle("is-selected", btnCategory === selectedCategory);
    }
}

function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, selectedCategory);
    result = filterByTechnology(result, selectedTech);
    result = sortProjects(result, sortBy);

    const shownCount = Math.min(result.length, limit);
    renderProjects(result, limit);
    updateCounter(result.length, shownCount);
    updateEmptyState(result);
    saveFilterState();
}

const debouncedSearchUpdate = debounce((value) => {
    query = value;
    limit = 4;
    updateProjects();
}, 250);

if (searchInput) {
    searchInput.addEventListener("input", () => {
        debouncedSearchUpdate(searchInput.value);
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

if (resetAllBtn) {
    resetAllBtn.addEventListener("click", () => {
        query = "";
        selectedCategory = "all";
        selectedTech = "all";
        sortBy = "default";
        limit = 4;
        highlightIndex = 0;
        syncControlsWithState();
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
        highlightIndex = 0;
        updateProjects();
    });
}

if (techSelect) {
    techSelect.addEventListener("change", () => {
        selectedTech = techSelect.value;
        limit = 4;
        highlightIndex = 0;
        updateProjects();
    });
}

if (sortSelect) {
    sortSelect.addEventListener("change", () => {
        sortBy = sortSelect.value;
        limit = 4;
        highlightIndex = 0;
        updateProjects();
    });
}

if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
        limit += 4;
        updateProjects();
    });
}

// Автоподсветка видимых карточек с паузой при наведении
let isPausedHighlight = false;
if (projectsListEl) {
    projectsListEl.addEventListener("mouseenter", () => {
        isPausedHighlight = true;
    });
    projectsListEl.addEventListener("mouseleave", () => {
        isPausedHighlight = false;
    });
}

setInterval(() => {
    if (isPausedHighlight || !projectsListEl) {
        return;
    }
    const cards = projectsListEl.querySelectorAll(".project-card");
    if (cards.length <= 1) {
        return;
    }
    highlightIndex = (highlightIndex + 1) % cards.length;
    for (let i = 0; i < cards.length; i++) {
        cards[i].classList.toggle("is-highlighted", i === highlightIndex);
    }
}, 3000);

updateFavoritesBadge();
syncControlsWithState();
updateProjects();

// ==========================================
// Форма обратной связи, RegExp, черновик и async отправка
// ==========================================
const contactForm = document.querySelector("#contact-form");
const submitBtn = document.querySelector("#submit-btn");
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

function saveFormDraft() {
    try {
        const draft = {
            name: nameInput ? nameInput.value : "",
            email: emailInput ? emailInput.value : "",
            phone: phoneInput ? phoneInput.value : "",
            service: serviceSelect ? serviceSelect.value : "",
            message: messageInput ? messageInput.value : "",
            agreement: agreementInput ? agreementInput.checked : false
        };
        sessionStorage.setItem(SESSION_DRAFT_KEY, JSON.stringify(draft));
    } catch {
        // Игнорируем ошибку sessionStorage
    }
}

function restoreFormDraft() {
    try {
        const raw = sessionStorage.getItem(SESSION_DRAFT_KEY);
        if (!raw) {
            return;
        }
        const draft = JSON.parse(raw);
        if (nameInput && typeof draft.name === "string") nameInput.value = draft.name;
        if (emailInput && typeof draft.email === "string") emailInput.value = draft.email;
        if (phoneInput && typeof draft.phone === "string") phoneInput.value = draft.phone;
        if (serviceSelect && typeof draft.service === "string") serviceSelect.value = draft.service;
        if (messageInput && typeof draft.message === "string") messageInput.value = draft.message;
        if (agreementInput && typeof draft.agreement === "boolean") agreementInput.checked = draft.agreement;
    } catch {
        // Игнорируем ошибку парсинга
    }
}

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
        saveFormDraft();
    });
}

function updateMessageCounter() {
    if (messageCountEl && messageInput) {
        messageCountEl.textContent = String(messageInput.value.length);
    }
}

if (messageInput) {
    messageInput.addEventListener("input", () => {
        updateMessageCounter();
        saveFormDraft();
    });
}

if (nameInput) {
    nameInput.addEventListener("input", saveFormDraft);
}
if (emailInput) {
    emailInput.addEventListener("input", saveFormDraft);
}
if (serviceSelect) {
    serviceSelect.addEventListener("change", saveFormDraft);
}
if (agreementInput) {
    agreementInput.addEventListener("change", saveFormDraft);
}

function simulateSendRequest(payload) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ ok: true, receivedAt: new Date().toISOString(), payload });
        }, 700);
    });
}

restoreFormDraft();
updateMessageCounter();

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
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

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Отправка...";
        }

        try {
            const response = await simulateSendRequest(payload);
            console.log("Ответ отправки формы:", response);

            if (formFeedbackEl) {
                formFeedbackEl.textContent = "Заявка успешно отправлена!";
                formFeedbackEl.classList.remove("is-error");
                formFeedbackEl.classList.add("is-success");
            }

            sessionStorage.removeItem(SESSION_DRAFT_KEY);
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
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Отправить сообщение ↗️";
            }
        }
    });
}