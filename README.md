# Domino Online - Домино Онлайн 🎲

Многоязычная онлайн-игра в домино на React + Vite.

## ✨ Возможности

- 🎮 Игровая комната с поддержкой 2-4 игроков
- 💰 Система виртуальной валюты (фишки)
- 👤 Личный кабинет с профилем игрока
- 📊 Система рейтинга игроков
- ⚙️ Панель администратора
- 🌐 Поддержка 3 языков: Русский, English, Español
- 📱 Адаптивный дизайн

## 🚀 Быстрый старт

### Требования
- Node.js LTS (18+)
- npm или yarn

### Установка

```bash
# Клонирование репозитория
git clone https://github.com/your-username/domino-online.git
cd domino-online

# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev
```

Приложение будет доступно на **http://localhost:5501/**

### Сборка для продакшена

```bash
npm run build
```

Собранные файлы будут в папке `dist/`

## 📦 Структура проекта

```
src/
├── components/        # React компоненты
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── Lobby.jsx
│   ├── GameRoom.jsx
│   ├── Profile.jsx
│   ├── WalletWidget.jsx
│   └── ...
├── pages/            # Страницы/разделы
│   └── GamesPage.jsx
├── styles/           # CSS файлы
│   ├── variables.css
│   ├── global.css
│   └── components/
├── hooks/            # React hooks
│   └── useLanguage.js
├── services/         # Сервисы
│   └── i18n.js
├── data/             # Данные
│   └── translations.js
└── App.jsx          # Корневой компонент
```

## 🛠️ Технологический стек

- **React 18** - UI библиотека
- **Vite 5** - Build tool
- **CSS3** - Стилизация
- **JavaScript ES6+** - Логика приложения

## 🌐 Мультиязычность

Приложение поддерживает 3 языка через dropdown в заголовке:
- Русский (ru)
- English (en)
- Español (es)

Все строки хранятся в `src/data/translations.js`

## 📝 Лицензия

MIT

## 👨‍💻 Автор

Разработано в 2026 году.

---

**Статус проекта:** 🚧 В разработке

Основная функциональность реализована. Ведется работа над:
- Подключением к backend API
- Реализацией игровой механики (правила домино)
- WebSocket для мультиплеера
- Системой аутентификации
