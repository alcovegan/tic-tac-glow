# 🎮 TicTacGlow

Премиальная веб-игра «Крестики-нолики» с красивым дизайном для женской аудитории 25-40 лет.

![Nuxt 3](https://img.shields.io/badge/Nuxt-3-00DC82?logo=nuxt.js)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

## ✨ Возможности

- 🎯 **Два режима AI** — Лёгкий (случайные ходы) и Сложный (непобедимый Minimax с alpha-beta pruning)
- 🎨 **3 красивые темы** — Pastel, Patina, Night
- 🎁 **Промокоды за победу** — 5-значный код с копированием в буфер
- 📱 **Telegram уведомления** — отправка результатов в чат
- 🎵 **Аудио система** — 3 фоновые мелодии на выбор и звуковые эффекты
- 🎉 **Конфетти** — праздничная анимация при победе
- 🌐 **Мультиязычность** — русский и английский интерфейс
- ♿ **Accessibility** — полная поддержка клавиатуры и screen readers
- 📱 **Responsive** — работает на всех устройствах от 320px
- 📲 **PWA** — можно установить на главный экран как приложение

## 🚀 Быстрый старт

### 1. Клонирование и установка

```bash
git clone <repository-url>
cd tic-tac-glow
npm install
```

### 2. Настройка Telegram бота

1. Напишите [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot` и следуйте инструкциям
3. Скопируйте полученный токен бота
4. Создайте чат/группу и добавьте туда бота
5. Получите `chat_id`:
   - Отправьте сообщение боту
   - Откройте: `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
   - Найдите `"chat":{"id":...}` в ответе

### 3. Конфигурация

```bash
cp .env.example .env
```

Заполните `.env`:
```
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=123456789
```

### 4. Добавьте звуковые файлы

Положите в `public/sounds/`:

**Фоновая музыка (выбирается случайно при загрузке):**
- `background-music-1.mp3` — фоновая музыка #1 (lo-fi, ambient, 60-80 BPM)
- `background-music-2.mp3` — фоновая музыка #2
- `background-music-3.mp3` — фоновая музыка #3

**Звуковые эффекты:**
- `click.mp3` — звук хода (50-100ms)
- `tap.mp3` — звук нажатия на UI элементы (50-100ms)
- `win.mp3` — победа (1-2s)
- `lose.mp3` — проигрыш (1-2s)
- `draw.mp3` — ничья (0.5-1s)

> 💡 Можно сгенерировать на [Suno.ai](https://suno.ai), [ElevenLabs](https://elevenlabs.io/sound-effects) или [Pixabay](https://pixabay.com/sound-effects/)

### 5. Запуск

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

## 🏗️ Структура проекта

```
tic-tac-glow/
├── app/
│   ├── app.vue
│   ├── pages/
│   │   └── index.vue              # Главная страница
│   ├── components/
│   │   ├── Game/                  # Игровые компоненты
│   │   │   ├── Board.vue
│   │   │   ├── Cell.vue
│   │   │   ├── WinningLine.vue
│   │   │   └── GameStatus.vue
│   │   ├── UI/                    # UI компоненты
│   │   │   ├── Button.vue
│   │   │   ├── Modal.vue
│   │   │   ├── WinModal.vue
│   │   │   ├── Toast.vue
│   │   │   ├── ThemeToggle.vue
│   │   │   ├── SettingsPanel.vue
│   │   │   └── SettingsToggle.vue
│   │   ├── Effects/               # Визуальные эффекты
│   │   │   ├── Confetti.vue
│   │   │   └── BlobBackground.vue
│   │   └── Audio/
│   │       └── SoundControl.vue
│   ├── composables/
│   │   ├── useGame.ts             # Игровая логика
│   │   ├── useTheme.ts            # Управление темами
│   │   ├── useAudio.ts            # Аудио система
│   │   └── useReducedMotion.ts    # Prefers-reduced-motion
│   ├── utils/
│   │   ├── game/
│   │   │   ├── types.ts
│   │   │   ├── gameLogic.ts
│   │   │   └── minimax.ts
│   │   ├── promo/
│   │   │   └── generatePromo.ts
│   │   └── clipboard.ts
│   └── assets/styles/
│       ├── tokens.css
│       ├── animations.css
│       └── themes/
│           ├── theme-a.css
│           ├── theme-b.css
│           └── theme-c.css
├── server/
│   └── api/
│       └── telegram.post.ts       # Telegram API
├── i18n/
│   └── locales/
│       ├── ru.json                # Русская локализация
│       └── en.json                # Английская локализация
├── deploy/
│   ├── ansible/                   # Ansible playbook
│   │   ├── playbook.yml
│   │   ├── inventory.ini
│   │   └── *.j2                   # Шаблоны конфигов
│   ├── deploy.sh                  # Скрипт деплоя
│   └── README.md                  # Документация деплоя
├── scripts/
│   └── generate-icons.mjs         # Генерация иконок
├── public/
│   ├── sounds/                    # Звуковые файлы
│   └── *.png                      # PWA иконки
├── i18n.config.ts
├── nuxt.config.ts
└── package.json
```

## 🎮 Режимы сложности

| Режим | Описание |
|-------|----------|
| 🟢 Лёгкий | AI делает случайные ходы — можно выиграть! |
| 🔴 Сложный | Непобедимый AI с алгоритмом Minimax |

Переключение режима — в панели настроек (шестерёнка).

## 🎨 Темы

| Тема | Название | Описание |
|------|----------|----------|
| A | Soft Premium Pastel | Нежные пастельные тона (по умолчанию) |
| B | Patina Linen Calm | Приглушённые природные оттенки |
| C | Night Calm Dark | Тёмная тема с фиолетовыми акцентами |

## 📲 Установка на устройство (PWA)

Игра работает как Progressive Web App — её можно установить на главный экран и играть без браузера.

### iOS (Safari)

1. Откройте игру в **Safari** (только Safari поддерживает PWA на iOS)
2. Нажмите кнопку **«Поделиться»** (квадрат со стрелкой вверх) внизу экрана
3. Прокрутите вниз и выберите **«На экран Домой»**
4. Нажмите **«Добавить»** в правом верхнем углу
5. Готово! Иконка TicTacGlow появится на главном экране

> ⚠️ **Важно**: Chrome, Firefox и другие браузеры на iOS не поддерживают PWA — используйте только Safari.

### Android (Chrome)

1. Откройте игру в **Chrome**
2. Нажмите меню **⋮** (три точки) в правом верхнем углу
3. Выберите **«Установить приложение»** или **«Добавить на главный экран»**
4. Подтвердите установку
5. Готово! Приложение появится в списке приложений

> 💡 На Android также может появиться автоматический баннер «Установить приложение» внизу экрана.

### Преимущества PWA

- 🚀 Работает без браузерного интерфейса (полноэкранный режим)
- 📶 Работает офлайн (после первой загрузки)
- ⚡ Быстрый запуск с главного экрана
- 🔔 Выглядит как нативное приложение

## 🔧 Команды

```bash
npm run dev      # Запуск dev-сервера
npm run build    # Production сборка
npm run preview  # Превью production сборки
npm run generate # Генерация статического сайта
```

## 🚀 Деплой

### VPS с Ansible (рекомендуемый)

Проект включает готовые Ansible playbooks для деплоя на свой сервер с PM2 и Nginx.

```bash
cd deploy
./deploy.sh         # Быстрый деплой (rsync)
./deploy.sh full    # Полный деплой с SSL
```

Подробная документация: [deploy/README.md](deploy/README.md)

**Режимы деплоя:**
| Режим | Команда | Описание |
|-------|---------|----------|
| quick | `./deploy.sh` | Быстрый rsync (по умолчанию) |
| code | `./deploy.sh code` | Ansible: сборка + код + PM2 |
| nginx | `./deploy.sh nginx` | Ansible: только nginx конфиг |
| full | `./deploy.sh full` | Ansible: полный деплой + SSL |

### Vercel

1. Push в GitHub
2. Import в [Vercel](https://vercel.com)
3. Добавьте Environment Variables:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
4. Deploy!

### Netlify

1. Push в GitHub
2. Import в [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.output/public`
5. Добавьте Environment Variables
6. Deploy!

## 🛠️ Технологии

- **[Nuxt 3](https://nuxt.com)** — Vue.js meta-framework
- **[Vue 3](https://vuejs.org)** — Composition API
- **[TypeScript](https://www.typescriptlang.org)** — Типизация
- **[Howler.js](https://howlerjs.com)** — Аудио
- **[canvas-confetti](https://www.npmjs.com/package/canvas-confetti)** — Конфетти
- **[@nuxtjs/i18n](https://i18n.nuxtjs.org)** — Мультиязычность
- **[@vite-pwa/nuxt](https://vite-pwa-org.netlify.app/frameworks/nuxt)** — PWA поддержка
- **[Ansible](https://www.ansible.com)** — Автоматизация деплоя

## ♿ Accessibility

- ✅ Полная навигация с клавиатуры
- ✅ ARIA атрибуты
- ✅ Поддержка `prefers-reduced-motion`
- ✅ Focus visible стили
- ✅ Screen reader friendly

## 📄 Лицензия

MIT
