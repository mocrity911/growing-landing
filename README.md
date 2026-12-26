# Growing Landing

Учебный проект — адаптивный сайт-портфолио начинающего веб-разработчика (лабораторная работа №15: работа с JSON-данными, Fetch API, REST API и ES Modules).

**Публичная ссылка (GitHub Pages):** https://mocrity911.github.io/growing-landing/

**Репозиторий:** https://github.com/mocrity911/growing-landing

## Описание

Growing Landing — сайт-портфолио на чистом HTML, CSS и JavaScript. Данные проектов, услуг и отзывов загружаются из локальных JSON-файлов (`data/*.json`) через Fetch API, раздел **Blog** получает публикации, авторов и комментарии из внешнего REST API JSONPlaceholder, а клиентский код разбит на ES Modules.

## Технологии

- HTML5, CSS3
- Vanilla JavaScript (ES Modules)
- Fetch API, JSON, `Promise` / `async-await`
- Web Storage (`localStorage`, `sessionStorage`)
- JSONPlaceholder (`https://jsonplaceholder.typicode.com`)
- GitHub Pages

Без SCSS, React, сторонних библиотек и собственного backend.

## Функционал

- Адаптивный дизайн, светлая и тёмная тема с сохранением выбора.
- Параллельная загрузка проектов, услуг и отзывов из `data/*.json` (`Promise.all`).
- Состояния разделов: **Loading**, **Error**, **Empty**, **Success** и кнопка повторной загрузки (**Retry**).
- Портфолио: поиск с debounce (300 мс), фильтры по категории и технологии, сортировка, «Показать ещё», избранные проекты; настройки сохраняются в `localStorage`.
- Автоматический слайдер отзывов с паузой при наведении курсора.
- Блок FAQ.
- Раздел **Blog** (JSONPlaceholder): поиск по заголовку, фильтр по автору, пагинация по 6 записей, загрузка комментариев по кнопке «Читать подробнее».
- Контактная форма: валидация полей, маска телефона, сохранение черновика, асинхронная отправка с состояниями Loading, Success и Error.
- Счётчик загрузок страницы в текущей вкладке (`sessionStorage`).

## Запуск

Проект использует ES Modules и `fetch`, поэтому запускать его через `file://` нельзя.

1. Откройте папку `growing-landing` в VS Code.
2. Установите и запустите расширение **Live Server**.
3. Нажмите правой кнопкой по `index.html` → **Open with Live Server**.

Дополнительные учебные страницы:

- `api-demo.html` — проверка HTTP-методов `GET`, `POST`, `PUT`, `PATCH`, `DELETE` на JSONPlaceholder (запуск по кнопке).
- `storage-test.html` — проверка методов `localStorage` (открывать на отдельном origin).

## Структура проекта

```text
index.html          главная страница
css/styles.css      стили
api-demo.html       демонстрация HTTP-методов
storage-test.html   проверка localStorage
docs/               материалы и заметки к работе
data/               projects.json, services.json, reviews.json
images/             изображения проектов
js/
  main.js           точка входа (type="module")
  api.js            requestJSON() и loadJSON()
  content.js        загрузка локальных данных, состояния и Retry
  state.js          состояния Loading / Error / Empty / Success
  projects.js       портфолио: фильтры, поиск, избранное
  services.js       раздел «Услуги»
  reviews.js        отзывы и слайдер
  blog.js           раздел Blog (JSONPlaceholder)
  api-demo.js       учебный модуль HTTP-методов
  form.js           контактная форма
  theme.js          тема сайта
  faq.js            FAQ
  storage.js        безопасная работа с Web Storage
  visits.js         счётчик загрузок страницы
  utils.js          debounce()
  demos.js          учебные выводы в консоль