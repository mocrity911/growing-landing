// Раздел «Отзывы»: данные из data/reviews.json и автоматический слайдер

let reviews = [];
let reviewIndex = 0; // currentIndex
let intervalId = null; // ID таймера автопрокрутки
let paused = false; // курсор находится над слайдером
let initialized = false;

const el = (id) => document.getElementById(id);

export function getReviews() {
  return reviews;
}

// Обновляет внутренние данные, сбрасывает индекс и вызывает рендер
export function setReviews(list) {
  stopSlider();

  reviews = Array.isArray(list) ? list : [];
  reviewIndex = 0;

  if (reviews.length === 0) return; // пустой массив: интервал не запускаем

  showReview(0);

  if (!paused) startSlider();
}

function showReview(index) {
  const review = reviews[index];
  const stars = document.querySelector("#reviews-slider .review-stars");

  if (!review || !stars) return;

  reviewIndex = index;

  el("review-quote").textContent = review.quote;
  el("review-author").textContent = review.author;
  el("review-role").textContent = review.role;
  el("review-avatar").textContent = review.initials;
  el("review-counter").textContent = `${index + 1} / ${reviews.length}`;

  stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  stars.setAttribute("aria-label", `Оценка ${review.rating} из 5`);
}

// Переход к следующему отзыву (после последнего — первый)
function nextSlide() {
  if (reviews.length === 0) return;
  showReview((reviewIndex + 1) % reviews.length);
}

function prevSlide() {
  if (reviews.length === 0) return;
  showReview((reviewIndex - 1 + reviews.length) % reviews.length);
}

// Интервал создаётся только один раз
function startSlider() {
  if (intervalId !== null || reviews.length === 0) return;
  intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}

// Обработчики подключаются один раз (повторная загрузка их не дублирует)
export function initReviews() {
  if (initialized) return;
  initialized = true;

  const slider = el("reviews-slider");

  if (!slider) return;

  const prevBtn = el("prev-review");
  const nextBtn = el("next-review");

  if (nextBtn) {
    nextBtn.disabled = false;
    nextBtn.addEventListener("click", nextSlide);
  }

  if (prevBtn) {
    prevBtn.disabled = false;
    prevBtn.addEventListener("click", prevSlide);
  }

  // Пауза при наведении курсора и продолжение после ухода
  slider.addEventListener("mouseenter", () => {
    paused = true;
    stopSlider();
  });

  slider.addEventListener("mouseleave", () => {
    paused = false;
    startSlider();
  });
}
