# Ul — Генератор цитат 💬

Веб-приложение для генерации случайных цитат, созданное на чистом HTML, CSS и JavaScript. Проект настроен для автоматической публикации через GitHub Pages.

### Ссылка на сайт - [Сайт](https://ulibrat.github.io/quote/)
### Ccылка на Figma - [Figma](https://www.figma.com/design/qiiegp1zGiG1dEvsryCvuk/html.to.design-%E2%80%94-by-%E2%80%B9div%E2%80%BARIOTS-%E2%80%94-Import-websites-to-Figma-designs--web-html-css---Community-?node-id=0-1&t=9G9rYZCSavFsAw03-1)
### Ссылка на презентацию - [презентация](https://drive.google.com/file/d/1Ar5yfqsU0GFqjpfRmNcqvYxaFt8Swzf7/view?usp=drive_link)

## ✨ Возможности

- Генерация случайных цитат по нажатию кнопки.
- Простой и минималистичный интерфейс.
- Автоматический деплой статического сайта через GitHub Actions.

## 🛠 Стек технологий

- **Разметка и стили:** HTML5, CSS3
- **Логика:** Vanilla JavaScript (ES6+)
- **Хостинг / CI/CD:** GitHub Pages + GitHub Actions

## 📂 Структура проекта

```text
Ul-main/
├── .github/
│   └── workflows/
│       └── static.yml   # Настройка автодеплоя на GitHub Pages
├── index.html           # Основная страница приложения
├── style.css            # Стили оформления
└── script.js            # Логика генерации цитат
```

## 🚀 Установка и запуск

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com
   ```

2. Перейдите в папку проекта:
   ```bash
   cd Ul
   ```

3. Откройте файл `index.html` в любом современном браузере (или используйте расширение **Live Server** в VS Code).

## 🌐 Деплой

В проекте настроен GitHub Actions (`static.yml`). При каждом пуше в ветку `main` сайт автоматически обновляется на GitHub Pages.
