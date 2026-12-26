// Контактная форма: проверки, маска телефона, черновик, асинхронная отправка (имитация)
import { storageGet, storageSet, storageRemove } from "./storage.js";

const DRAFT_KEY = "draft";

// Для проверки на защите: true — всегда успех, false — всегда ошибка,
// null — случайный результат (примерно 70% успеха).
const FORCE_SEND_RESULT = null;

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Элементы формы
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const phoneInput = document.getElementById("contact-phone");
const serviceInput = document.getElementById("contact-service");
const messageInput = document.getElementById("contact-message");
const agreementInput = document.getElementById("contact-agreement");

const nameError = document.getElementById("error-name");
const emailError = document.getElementById("error-email");
const phoneError = document.getElementById("error-phone");
const serviceError = document.getElementById("error-service");
const messageError = document.getElementById("error-message");
const agreementError = document.getElementById("error-agreement");

const messageCounter = document.getElementById("message-counter");
const formNote = document.getElementById("form-note");

const formStatus = document.getElementById("form-status");
const statusSpinner = formStatus ? formStatus.querySelector(".spinner") : null;
const statusText = document.getElementById("status-text");
const sendBtn = document.getElementById("send-btn");

const FORM_NOTE_DEFAULT = formNote ? formNote.textContent : "";

let sending = false;
let initialized = false;

// ---------- Проверки полей ----------
function showResult(input, error, message) {
  if (!input || !error) return false;

  error.textContent = message;

  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");

  input.setAttribute("aria-invalid", String(message !== ""));

  return message === "";
}

function validateName() {
  const value = nameInput.value.trim();
  const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);

  return showResult(
    nameInput,
    nameError,
    valid ? "" : "Введите имя (2–50 букв), без цифр."
  );
}

function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());

  return showResult(emailInput, emailError, valid ? "" : "Введите корректный email.");
}

function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  const valid = phoneRe.test(phone);

  return showResult(
    phoneInput,
    phoneError,
    valid ? "" : "Введите номер в формате +996 (700) 123-456."
  );
}

function validateService() {
  const valid = serviceInput.value !== "";

  return showResult(serviceInput, serviceError, valid ? "" : "Выберите услугу.");
}

function validateMessage() {
  const value = messageInput.value.trim();
  const valid = value.length >= 10 && value.length <= 500;

  return showResult(
    messageInput,
    messageError,
    valid ? "" : "Сообщение должно содержать от 10 до 500 символов."
  );
}

function validateAgreement() {
  const valid = agreementInput.checked;

  agreementError.textContent = valid ? "" : "Необходимо ваше согласие.";
  agreementInput.classList.toggle("invalid", !valid);
  agreementInput.setAttribute("aria-invalid", String(!valid));

  return valid;
}

function updateMessageCounter() {
  if (messageInput && messageCounter) {
    messageCounter.textContent = `${messageInput.value.length}/500`;
  }
}

// ---------- Состояния интерфейса: Loading, Success, Error ----------
function setState(type, message = "") {
  if (!formStatus) return;

  formStatus.classList.remove("loading", "success", "error");
  formStatus.classList.add(type);
  formStatus.hidden = false;

  if (statusSpinner) statusSpinner.hidden = type !== "loading";
  if (statusText) statusText.textContent = message;
  if (sendBtn) sendBtn.disabled = type === "loading";
}

function hideState() {
  if (formStatus) formStatus.hidden = true;
}

function showFormNote(message, type) {
  if (!formNote) return;

  formNote.textContent = message;
  formNote.classList.remove("success", "error");

  if (type) formNote.classList.add(type);
}

// Сброс сообщений об ошибках и подсветки полей
function clearValidation() {
  [
    [nameInput, nameError],
    [emailInput, emailError],
    [phoneInput, phoneError],
    [serviceInput, serviceError],
    [messageInput, messageError]
  ].forEach(([input, error]) => {
    if (!input || !error) return;

    error.textContent = "";
    input.classList.remove("valid", "invalid");
    input.removeAttribute("aria-invalid");
  });

  if (agreementError) agreementError.textContent = "";

  if (agreementInput) {
    agreementInput.classList.remove("invalid");
    agreementInput.removeAttribute("aria-invalid");
  }
}

// ---------- Promise: имитация отправки (без сервера) ----------
export function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("Заявка принята!");
      else reject(new Error("Ошибка отправки"));
    }, 2000);
  });
}

// ---------- Инициализация: все обработчики подключаются один раз ----------
export function initForm() {
  if (initialized) return;
  initialized = true;

  // Маска телефона +996 (700) 123-456
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      let digits = phoneInput.value.replace(/\D/g, "");

      if (digits.startsWith("996")) digits = digits.slice(3);
      if (digits.startsWith("0")) digits = digits.slice(1);

      digits = digits.slice(0, 9);

      let formatted = digits ? `+996 (${digits.slice(0, 3)}` : "";

      if (digits.length > 3) formatted += `) ${digits.slice(3, 6)}`;
      if (digits.length > 6) formatted += `-${digits.slice(6, 9)}`;

      phoneInput.value = formatted;
    });
  }

  // Счётчик символов и черновик сообщения
  if (messageInput) {
    messageInput.value = (storageGet(localStorage, DRAFT_KEY) ?? "").slice(0, 500);
    updateMessageCounter();

    messageInput.addEventListener("input", () => {
      updateMessageCounter();
      storageSet(localStorage, DRAFT_KEY, messageInput.value);
    });
  }

  // Кнопки заказа услуг: услуги создаются динамически, поэтому делегирование событий
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".service-order");

    if (!button || !serviceInput) return;

    serviceInput.value = button.dataset.service;

    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });

    if (nameInput) nameInput.focus({ preventScroll: true });

    validateService();
  });

  // Асинхронная отправка формы (async/await, try/catch/finally)
  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      // Флаг отправки защищает от повторного submit
      if (sending) return;

      // Шесть проверок (выполняются все, чтобы показать все ошибки)
      const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateService(),
        validateMessage(),
        validateAgreement()
      ];

      if (!checks.every(Boolean)) {
        hideState();
        showFormNote("Проверьте поля формы и исправьте ошибки.", "error");
        return;
      }

      showFormNote(FORM_NOTE_DEFAULT, "");

      // FormData собираем до блокировки кнопки
      const data = Object.fromEntries(new FormData(contactForm).entries());
      console.log("Данные формы:", data);

      sending = true;
      setState("loading", "Отправляем...");

      try {
        const result = await sendForm(FORCE_SEND_RESULT ?? Math.random() > 0.3);

        // Успех: очищаем форму, ошибки, счётчик и черновик
        contactForm.reset();
        clearValidation();
        updateMessageCounter();
        storageRemove(localStorage, DRAFT_KEY);

        setState("success", result);
      } catch (err) {
        // Ошибка: данные и черновик остаются, повторная отправка доступна
        setState("error", err.message);
      } finally {
        sending = false;
        if (sendBtn) sendBtn.disabled = false;
      }
    });
  }
}
