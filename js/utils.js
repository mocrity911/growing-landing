// Общие вспомогательные функции

// Debounce: откладывает вызов функции, пока пользователь не сделает паузу.
// Rest (...args) собирает аргументы, Spread (...args) передаёт их в функцию.
export function debounce(fn, delay = 300) {
  let timerId;

  const debounced = (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };

  // Отмена отложенного вызова (нужна при очистке поля поиска)
  debounced.cancel = () => clearTimeout(timerId);

  return debounced;
}
