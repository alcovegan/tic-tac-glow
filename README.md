# 🎮 TicTacGlow

Премиальная веб-игра «Крестики-нолики» с красивым дизайном для женской аудитории 25-40 лет.

![Nuxt 3](https://img.shields.io/badge/Nuxt-3-00DC82?logo=nuxt.js)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

## ✨ Возможности

- 🎯 **Непобедимый AI** — алгоритм Minimax с alpha-beta pruning
- 🎨 **3 красивые темы** — Pastel, Patina, Night
- 🎁 **Промокоды за победу** — 5-значный код с копированием в буфер
- 📱 **Telegram уведомления** — отправка результатов в чат
- 🎵 **Аудио система** — фоновая музыка и звуковые эффекты
- 🎉 **Конфетти** — праздничная анимация при победе
- ♿ **Accessibility** — полная поддержка клавиатуры и screen readers
- 📱 **Responsive** — работает на всех устройствах от 320px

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
- `background-music.mp3` — фоновая музыка (lo-fi, ambient, 60-80 BPM)
- `click.mp3` — звук клика (50-100ms)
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
│   └── pages/
│       └── index.vue          # Главная страница
├── components/
│   ├── Game/                  # Игровые компоненты
│   │   ├── Board.vue
│   │   ├── Cell.vue
│   │   ├── WinningLine.vue
│   │   └── GameStatus.vue
│   ├── UI/                    # UI компоненты
│   │   ├── Button.vue
│   │   ├── Modal.vue
│   │   ├── WinModal.vue
│   │   ├── Toast.vue
│   │   └── ThemeToggle.vue
│   ├── Effects/               # Визуальные эффекты
│   │   ├── Confetti.vue
│   │   └── BlobBackground.vue
│   └── Audio/
│       └── SoundControl.vue
├── composables/
│   ├── useGame.ts             # Игровая логика
│   ├── useTheme.ts            # Управление темами
│   ├── useAudio.ts            # Аудио система
│   └── useReducedMotion.ts    # Prefers-reduced-motion
├── server/
│   └── api/
│       └── telegram.post.ts   # Telegram API
├── utils/
│   ├── game/
│   │   ├── types.ts
│   │   ├── gameLogic.ts
│   │   └── minimax.ts
│   ├── promo/
│   │   └── generatePromo.ts
│   └── clipboard.ts
├── assets/styles/
│   ├── tokens.css
│   ├── animations.css
│   └── themes/
└── public/sounds/
```

## 🎨 Темы

| Тема | Название | Описание |
|------|----------|----------|
| A | Soft Premium Pastel | Нежные пастельные тона (по умолчанию) |
| B | Patina Linen Calm | Приглушённые природные оттенки |
| C | Night Calm Dark | Тёмная тема с фиолетовыми акцентами |

## 🔧 Команды

```bash
npm run dev      # Запуск dev-сервера
npm run build    # Production сборка
npm run preview  # Превью production сборки
npm run generate # Генерация статического сайта
```

## 🚀 Деплой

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

## ♿ Accessibility

- ✅ Полная навигация с клавиатуры
- ✅ ARIA атрибуты
- ✅ Поддержка `prefers-reduced-motion`
- ✅ Focus visible стили
- ✅ Screen reader friendly

## 📄 Лицензия

MIT
