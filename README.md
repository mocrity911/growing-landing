# Growing Landing

Учебный проект — адаптивный сайт-портфолио начинающего веб-разработчика.

**Публичная ссылка (GitHub Pages):** https://assolk750-arch.github.io/Growing-landingg/

**Репозиторий:** https://github.com/assolk750-arch/Growing-landingg

## Описание

Growing Landing — сайт-портфолио на чистом HTML, CSS и JavaScript. Данные проектов, услуг и отзывов загружаются из локальных JSON-файлов через Fetch API, раздел Blog получает публикации, авторов и комментарии из внешнего REST API JSONPlaceholder. JavaScript разделён на ES Modules.

## Технологии

- HTML5, CSS3
- Vanilla JavaScript (ES Modules)
- Fetch API, JSON, Promise / async-await
- Web Storage (`localStorage`, `sessionStorage`)
- JSONPlaceholder (https://jsonplaceholder.typicode.com)
- GitHub Pages

Без SCSS, React, сторонних библиотек и собственного backend.

## Функционал

- Адаптивный дизайн, светлая и тёмная тема с сохранением выбора.
- Проекты, услуги и отзывы загружаются из `data/*.json` параллельно (`Promise.all`).
- Состояния разделов: Loading, Error, Empty, Success и кнопка «Повторить».
- Портфолио: поиск с Debounce (300 мс), фильтры по категории и технологии, сортировка, «Показать ещё», избранные проекты. Настройки сохраняются в `localStorage`.
- Автоматический слайдер отзывов с паузой при наведении курсора.
- FAQ.
- Blog (JSONPlaceholder): поиск по заголовку, фильтр по автору, «Показать ещё» по 6 записей, комментарии по кнопке «Читать подробнее».
- Контактная форма: проверка полей, маска телефона, черновик сообщения, асинхронная отправка (имитация) с состояниями Loading, Success и Error.
- Счётчик загрузок страницы в текущей вкладке (`sessionStorage`).

## Запуск

Сайт использует ES Modules и `fetch`, поэтому его нельзя открывать как `file://`.

1. Откройте папку проекта в VS Code.
2. Установите расширение **Live Server**.
3. Нажмите правой кнопкой на `index.html` → **Open with Live Server**.

Дополнительные учебные страницы:

- `api-demo.html` — HTTP-методы GET, POST, PUT, PATCH, DELETE на JSONPlaceholder (запуск по кнопке).
- `storage-test.html` — проверка методов `localStorage` (открывать на отдельном origin).

## Структура проекта

```
index.html          страница сайта
style.css           стили
api-demo.html       демонстрация HTTP-методов
storage-test.html   проверка localStorage
data/               projects.json, services.json, reviews.json
images/             изображения проектов
js/
  main.js           точка входа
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
```

## Скриншоты

![Главная страница](docs/screenshot-home.png)

![Раздел Blog](docs/screenshot-blog.png)

![Состояние ошибки и кнопка «Повторить»](docs/screenshot-error.png)

## Автор

Учебный проект Growing Landing.
