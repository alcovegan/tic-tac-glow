# 🎮 TicTacGlow - Промпт для Cursor AI (Nuxt 3 + Vue.js)

> **Скопируй этот промпт в Cursor AI для автоматизированной разработки**

---

## 📋 Задача

Создай веб-игру "Крестики-нолики" (3x3) с премиальным визуалом для женской аудитории 25-40 лет, интеграцией с Telegram и полным набом премиальных эффектов (звук, анимации, живые бэкграунды).

**Стек:** Nuxt 3 + Vue.js + TypeScript

---

## 🎯 Требования к функционалу

### Базовая игровая механика
1. **Игрок (X) против компьютера (O)**: игрок всегда ходит первым
2. **AI компьютера**: реализовать minimax алгоритм (непобедимый AI)
3. **Задержка хода компьютера**: random 220-380ms для естественности
4. **Проверка победы**: 8 линий (3 горизонтальные, 3 вертикальные, 2 диагональные)
5. **Обработка ничьей**: все клетки заполнены, победителя нет

### Промокод система
1. **При победе игрока**:
   - Генерировать случайный 5-значный промокод (00000-99999)
   - Показать модалку с промокодом
   - Кнопка "Скопировать" с Clipboard API
   - Показать toast "Скопировано!" на 1200ms
   - Отправить в Telegram: `Победа! Промокод выдан: 12345`

2. **При проигрыше**:
   - Показать сообщение "В этот раз не вышло"
   - CTA "Сыграть еще раз"
   - Отправить в Telegram: `Проигрыш`

3. **При ничьей**:
   - Показать сообщение "Ничья"
   - CTA "Сыграть еще раз"
   - НЕ отправлять в Telegram

### Telegram интеграция (ВАЖНО!)
1. **Server API endpoint**: `/api/telegram` (POST)
2. **Валидация**:
   - Принимает: `{ event: 'win' | 'lose', promoCode?: string }`
   - Если event='win' → promoCode обязателен и должен быть `/^\d{5}$/`
   - Возвращает: `{ ok: boolean, error?: string }`
3. **Rate limiting**: 1 запрос в 2 секунды (in-memory Map)
4. **Environment variables**:
   - `TELEGRAM_BOT_TOKEN` (не должен быть в клиентском коде!)
   - `TELEGRAM_CHAT_ID`
5. **Telegram API**:
   - URL: `https://api.telegram.org/bot{TOKEN}/sendMessage`
   - Body: `{ chat_id: "{CHAT_ID}", text: "..." }`

---

## 🎨 Дизайн и темы

### Система тем (3 палитры)

**Создать CSS variables в `assets/styles/tokens.css`:**

```css
:root {
  /* Motion */
  --ease-standard: cubic-bezier(0.4, 0.0, 0.2, 1);
  --ease-out: cubic-bezier(0.0, 0.0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0.0, 1, 1);

  --t-xxs: 50ms;
  --t-xs: 100ms;
  --t-s: 150ms;
  --t-m: 200ms;
  --t-l: 280ms;
  --t-l-out: 200ms;

  /* Spacing */
  --spacing-xs: 8px;
  --spacing-s: 16px;
  --spacing-m: 24px;
  --spacing-l: 32px;
  --spacing-xl: 48px;

  /* Border radius */
  --radius-s: 8px;
  --radius-m: 12px;
  --radius-l: 16px;

  /* Shadows */
  --shadow-s: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-m: 0 4px 16px rgba(0,0,0,0.12);
  --shadow-l: 0 8px 32px rgba(0,0,0,0.16);
}
```

**Тема A (Soft Premium Pastel) - по умолчанию:**
```css
[data-theme="A"] {
  --bg: #FFF8F3;
  --surface: #FFFFFF;
  --text: #1F2937;
  --muted: #6B7280;
  --primary: #F4B6C2;
  --secondary: #A7C7B5;
  --grid: #E6E0DC;
  --cellHover: rgba(244,182,194,0.14);
  --focus: #A7C7B5;
  --win: #FFD27A;
  --lose: #9CA3AF;
}
```

**Тема B (Patina Linen Calm):**
```css
[data-theme="B"] {
  --bg: #F7F1EA;
  --surface: #FFFFFF;
  --text: #1F2937;
  --muted: #6B7280;
  --primary: #2F6F74;
  --secondary: #C9A46A;
  --grid: #E6DED6;
  --cellHover: rgba(47,111,116,0.10);
  --focus: #2F6F74;
  --win: #FFD27A;
  --lose: #9CA3AF;
}
```

**Тема C (Night Calm Dark):**
```css
[data-theme="C"] {
  --bg: #0B1220;
  --surface: #101A2E;
  --text: #E5E7EB;
  --muted: #9CA3AF;
  --primary: #B8A1FF;
  --secondary: #7AE7C7;
  --grid: #22304A;
  --cellHover: rgba(184,161,255,0.12);
  --focus: #7AE7C7;
  --win: #FFD166;
  --lose: #6B7280;
}
```

**ThemeToggle**: 3 кружочка (A/B/C), сохранять выбор в localStorage, менять `data-theme` на `<html>`

---

## ✨ Анимации и интеракции

### Ключевые анимации (обязательные)

1. **Cell hover** (desktop only):
   - Background: transparent → var(--cellHover)
   - Transition: 150ms ease-standard
   - Только если клетка пустая

2. **Cell press**:
   - Opacity boost
   - Duration: 100ms ease-standard

3. **Символ появление (X/O)**:
   - Opacity: 0 → 1
   - Scale: 0.96 → 1
   - Duration: 150ms ease-out

4. **Победная линия**:
   - Рисуется поверх Board (SVG line или styled div)
   - Анимация: opacity 0→1 за 200ms ease-out
   - Затем settle: opacity → 0.75 за 250ms
   - Цвет: var(--win)
   - **Важно**: корректно для всех 8 линий

5. **Модалка победы**:
   - Вход: translateY(16px)→0 + opacity 0→1 + scale 0.98→1, 280ms ease-out
   - Выход: translateY(8px) + opacity 1→0, 200ms ease-in
   - Backdrop: затемнение с fade
   - Escape и click вне модалки → закрыть

6. **Toast "Скопировано"**:
   - Вход: 200ms ease-out
   - Держать: 1200ms
   - Выход: 200ms ease-in
   - Позиция: bottom-center

7. **Конфетти** (при победе):
   - Использовать библиотеку `canvas-confetti`
   - ParticleCount: 100
   - Spread: 70
   - Origin: { y: 0.6 }
   - Colors: var(--primary), var(--secondary), var(--win)
   - **НЕ показывать при `prefers-reduced-motion: reduce`**

### Reduced Motion (обязательно!)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }

  /* Критичные UI могут иметь короткие переходы */
  .modal, .winningLine {
    transition-duration: 100ms !important;
  }
}
```

- Конфетти: полностью отключить
- Живые бэкграунды: остановить анимацию
- Shake эффекты: заменить на простую подсветку

---

## 🎵 Аудио система

### Установка
```bash
npm install howler
```

### Звуковые файлы (положить в `public/sounds/`)

1. **background-music.mp3**: 1-3 минуты, loop, ambient/lo-fi, 60-80 BPM
   - Где взять: Suno.ai, Soundraw.io, Epidemic Sound, AudioJungle
   - Промпт для AI: "ambient lo-fi background music for casual game, calm, 60 BPM, seamless loop"

2. **click.mp3**: 50-100ms, мягкий клик
3. **win.mp3**: 1-2s, приятная мелодия
4. **lose.mp3**: 1-2s, нисходящий тон (не грустный)
5. **draw.mp3**: 500ms-1s, нейтральный звук

### AudioManager (`composables/useAudio.ts`)

Создать Vue composable:

```typescript
import { Howl } from 'howler'

export const useAudio = () => {
  const sounds = ref<Map<string, Howl>>(new Map())
  const backgroundMusic = ref<Howl | null>(null)
  const isMuted = ref(false)
  const musicVolume = ref(0.3)
  const sfxVolume = ref(0.6)

  const init = () => {
    // Загрузка звуков
    sounds.value.set('click', new Howl({ src: ['/sounds/click.mp3'] }))
    sounds.value.set('win', new Howl({ src: ['/sounds/win.mp3'] }))
    sounds.value.set('lose', new Howl({ src: ['/sounds/lose.mp3'] }))
    sounds.value.set('draw', new Howl({ src: ['/sounds/draw.mp3'] }))

    backgroundMusic.value = new Howl({
      src: ['/sounds/background-music.mp3'],
      loop: true,
      volume: musicVolume.value
    })

    // Загрузить настройки из localStorage
    const savedMuted = localStorage.getItem('audioMuted')
    isMuted.value = savedMuted === 'true'
  }

  const playSound = (name: string) => {
    if (isMuted.value) return
    const sound = sounds.value.get(name)
    if (sound) {
      sound.volume(sfxVolume.value)
      sound.play()
    }
  }

  const playBackgroundMusic = () => {
    if (isMuted.value) return
    backgroundMusic.value?.play()
  }

  const stopBackgroundMusic = () => {
    backgroundMusic.value?.stop()
  }

  const fadeBackgroundMusic = (targetVolume: number, duration = 1000) => {
    if (!backgroundMusic.value) return
    backgroundMusic.value.fade(backgroundMusic.value.volume(), targetVolume, duration)
  }

  const toggleMute = () => {
    isMuted.value = !isMuted.value
    localStorage.setItem('audioMuted', String(isMuted.value))

    if (isMuted.value) {
      backgroundMusic.value?.pause()
    } else {
      backgroundMusic.value?.play()
    }
  }

  return {
    init,
    playSound,
    playBackgroundMusic,
    stopBackgroundMusic,
    fadeBackgroundMusic,
    toggleMute,
    isMuted,
    musicVolume,
    sfxVolume
  }
}
```

### Интеграция в игру

```vue
<script setup lang="ts">
const { playSound, fadeBackgroundMusic } = useAudio()

const handleCellClick = () => {
  playSound('click')
  // ... игровая логика
}

const handleWin = () => {
  fadeBackgroundMusic(0.1, 500)
  setTimeout(() => playSound('win'), 300)
}
</script>
```

### UI контроль звука

Компонент `SoundControl.vue`:

```vue
<template>
  <div class="sound-control">
    <button @click="toggleMute" :aria-label="isMuted ? 'Unmute' : 'Mute'">
      {{ isMuted ? '🔇' : '🔊' }}
    </button>
  </div>
</template>

<script setup lang="ts">
const { toggleMute, isMuted } = useAudio()
</script>
```

---

## 🌊 Живые бэкграунды

### Рекомендуемый вариант: SVG Animated Blobs

**Компонент `components/Effects/BlobBackground.vue`:**

```vue
<template>
  <svg :class="$style.blobSvg" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="goo">
        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
        <feColorMatrix
          in="blur"
          mode="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
          result="goo"
        />
      </filter>
    </defs>

    <g filter="url(#goo)">
      <circle :class="$style.blob1" r="120" fill="var(--primary)">
        <animate
          attributeName="cx"
          values="100;300;100"
          dur="20s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="cy"
          values="100;200;100"
          dur="15s"
          repeatCount="indefinite"
        />
      </circle>

      <circle :class="$style.blob2" r="150" fill="var(--secondary)">
        <animate
          attributeName="cx"
          values="300;100;300"
          dur="25s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="cy"
          values="200;100;200"
          dur="18s"
          repeatCount="indefinite"
        />
      </circle>

      <circle :class="$style.blob3" r="100" fill="var(--win)">
        <animate
          attributeName="cx"
          values="200;150;200"
          dur="22s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="cy"
          values="150;250;150"
          dur="19s"
          repeatCount="indefinite"
        />
      </circle>
    </g>
  </svg>
</template>

<style module>
.blobSvg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -3;
  opacity: 0.08;
  filter: blur(60px);
}

@media (prefers-reduced-motion: reduce) {
  .blobSvg circle {
    animation: none !important;
  }
  .blobSvg animate {
    display: none;
  }
}
</style>
```

### Альтернатива (проще): CSS Animated Gradients

```vue
<template>
  <div :class="$style.liveBackground"></div>
</template>

<style module>
.liveBackground {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -3;
  background: linear-gradient(135deg, var(--primary), var(--secondary), var(--bg));
  background-size: 400% 400%;
  animation: gradientShift 30s ease-in-out infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@media (prefers-reduced-motion: reduce) {
  .liveBackground {
    animation: none;
  }
}
</style>
```

---

## 🏗️ Технический стек и структура

### Stack
- **Framework**: Nuxt 3
- **Language**: TypeScript
- **UI**: Vue 3 (Composition API)
- **Styling**: CSS Modules + CSS Variables (или Scoped CSS)
- **Animations**: CSS transitions + canvas-confetti для конфетти
- **Audio**: Howler.js
- **Deployment**: Vercel / Netlify

### Файловая структура Nuxt 3

```
tic-tac-glow/
├── pages/
│   └── index.vue                    # Главная страница игры
│
├── components/
│   ├── Game/
│   │   ├── Board.vue
│   │   ├── Cell.vue
│   │   ├── WinningLine.vue
│   │   └── GameStatus.vue
│   ├── UI/
│   │   ├── Modal.vue
│   │   ├── WinModal.vue
│   │   ├── Toast.vue
│   │   ├── Button.vue
│   │   └── ThemeToggle.vue
│   ├── Effects/
│   │   ├── Confetti.vue
│   │   ├── BlobBackground.vue
│   │   └── BackgroundDecor.vue
│   └── Audio/
│       └── SoundControl.vue
│
├── composables/
│   ├── useGame.ts                   # Игровая логика
│   ├── useAudio.ts                  # Аудио система
│   └── useTheme.ts                  # Управление темами
│
├── server/
│   └── api/
│       └── telegram.post.ts         # Server API endpoint
│
├── utils/
│   ├── game/
│   │   ├── types.ts
│   │   ├── gameLogic.ts
│   │   └── minimax.ts
│   ├── promo/
│   │   └── generatePromo.ts
│   └── clipboard.ts
│
├── assets/
│   └── styles/
│       ├── tokens.css
│       ├── animations.css
│       └── themes/
│           ├── theme-a.css
│           ├── theme-b.css
│           └── theme-c.css
│
├── public/
│   └── sounds/
│       ├── background-music.mp3
│       ├── click.mp3
│       ├── win.mp3
│       ├── lose.mp3
│       └── draw.mp3
│
├── .env                             # Environment variables (НЕ коммитить!)
├── .env.example
├── .gitignore
├── nuxt.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📝 TypeScript типы

```typescript
// utils/game/types.ts
export type Player = 'X' | 'O'
export type CellValue = Player | null
export type Board = CellValue[]
export type GameStatus = 'playing' | 'win' | 'lose' | 'draw'
export type WinningLine = number[] | null

export interface GameState {
  board: Board
  currentPlayer: Player
  gameStatus: GameStatus
  winner: Player | null
  winningLine: WinningLine
  promoCode: string | null
  isComputerThinking: boolean
}
```

---

## 🎮 Пример игрового composable

```typescript
// composables/useGame.ts
import type { GameState } from '~/utils/game/types'

export const useGame = () => {
  const state = ref<GameState>({
    board: Array(9).fill(null),
    currentPlayer: 'X',
    gameStatus: 'playing',
    winner: null,
    winningLine: null,
    promoCode: null,
    isComputerThinking: false
  })

  const handleCellClick = async (index: number) => {
    // Проверки
    if (state.value.board[index]) return
    if (state.value.isComputerThinking) return
    if (state.value.gameStatus !== 'playing') return

    // Ход игрока
    state.value.board[index] = 'X'

    // Проверка победы
    const { winner, winningLine } = checkWinner(state.value.board)
    if (winner) {
      state.value.gameStatus = 'win'
      state.value.winner = winner
      state.value.winningLine = winningLine
      state.value.promoCode = generatePromoCode()
      await sendTelegramMessage('win', state.value.promoCode)
      return
    }

    // Проверка ничьей
    if (checkDraw(state.value.board)) {
      state.value.gameStatus = 'draw'
      return
    }

    // Ход компьютера
    state.value.isComputerThinking = true
    const delay = Math.random() * 160 + 220 // 220-380ms

    setTimeout(() => {
      const bestMove = getBestMove(state.value.board, 'O')
      state.value.board[bestMove] = 'O'

      // Проверка победы компьютера
      const { winner, winningLine } = checkWinner(state.value.board)
      if (winner) {
        state.value.gameStatus = 'lose'
        state.value.winner = winner
        state.value.winningLine = winningLine
        sendTelegramMessage('lose')
      } else if (checkDraw(state.value.board)) {
        state.value.gameStatus = 'draw'
      }

      state.value.isComputerThinking = false
    }, delay)
  }

  const resetGame = () => {
    state.value = {
      board: Array(9).fill(null),
      currentPlayer: 'X',
      gameStatus: 'playing',
      winner: null,
      winningLine: null,
      promoCode: null,
      isComputerThinking: false
    }
  }

  return {
    state: readonly(state),
    handleCellClick,
    resetGame
  }
}
```

---

## 🔌 Server API Endpoint

```typescript
// server/api/telegram.post.ts
const lastRequestTime = new Map<string, number>()

export default defineEventHandler(async (event) => {
  // 1. Rate limiting
  const ip = getHeader(event, 'x-forwarded-for') || 'unknown'
  const now = Date.now()

  if (lastRequestTime.get(ip) && now - lastRequestTime.get(ip)! < 2000) {
    throw createError({
      statusCode: 429,
      message: 'Too many requests'
    })
  }
  lastRequestTime.set(ip, now)

  // 2. Parse body
  const body = await readBody(event)
  const { event: eventType, promoCode } = body

  // 3. Validate
  if (!eventType || !['win', 'lose'].includes(eventType)) {
    throw createError({
      statusCode: 400,
      message: 'Invalid event'
    })
  }

  if (eventType === 'win' && (!promoCode || !/^\d{5}$/.test(promoCode))) {
    throw createError({
      statusCode: 400,
      message: 'Invalid promoCode'
    })
  }

  // 4. Compose message
  const text = eventType === 'win'
    ? `Победа! Промокод выдан: ${promoCode}`
    : 'Проигрыш'

  // 5. Send to Telegram
  const config = useRuntimeConfig()
  const token = config.telegramBotToken
  const chatId = config.telegramChatId

  if (!token || !chatId) {
    throw createError({
      statusCode: 500,
      message: 'Missing env vars'
    })
  }

  const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`

  try {
    const response = await $fetch(telegramUrl, {
      method: 'POST',
      body: {
        chat_id: chatId,
        text
      }
    })

    return { ok: true }
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: 'Failed to send telegram message'
    })
  }
})
```

---

## ⚙️ Nuxt Config

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [],

  css: [
    '~/assets/styles/tokens.css',
    '~/assets/styles/animations.css',
    '~/assets/styles/themes/theme-a.css',
    '~/assets/styles/themes/theme-b.css',
    '~/assets/styles/themes/theme-c.css'
  ],

  runtimeConfig: {
    // Private (только на сервере)
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
    telegramChatId: process.env.TELEGRAM_CHAT_ID,

    // Public (доступно на клиенте, если нужно)
    public: {
      // Ничего не нужно для публичного доступа
    }
  },

  typescript: {
    strict: true,
    typeCheck: true
  }
})
```

---

## ♿ Accessibility

### Vue Template пример

```vue
<template>
  <div
    role="button"
    tabindex="0"
    :aria-label="`Cell ${index + 1}, ${value || 'empty'}`"
    :aria-disabled="disabled"
    @click="handleClick"
    @keydown.enter="handleClick"
    @keydown.space.prevent="handleClick"
  >
    {{ value }}
  </div>
</template>
```

### Live regions

```vue
<template>
  <div role="status" aria-live="polite" aria-atomic="true">
    <span v-if="gameStatus === 'win'">Победа!</span>
    <span v-else-if="gameStatus === 'lose'">Проигрыш</span>
    <span v-else-if="gameStatus === 'draw'">Ничья</span>
  </div>
</template>
```

---

## 📱 Responsive Design

### Breakpoints в CSS

```css
:root {
  --bp-mobile: 480px;
  --bp-tablet: 768px;
  --bp-desktop: 1024px;
}

.cell {
  width: 100px;
  height: 100px;
}

@media (max-width: 480px) {
  .cell {
    width: 80px;
    height: 80px;
  }
}
```

### Touch targets
- Минимум 44x44px для всех кнопок и клеток
- Использовать `@media (hover: hover)` для hover-only стилей

---

## 📦 Environment Variables

**`.env`** (не коммитить!):
```
TELEGRAM_BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
TELEGRAM_CHAT_ID=123456789
```

**`.env.example`** (коммитить):
```
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

**`.gitignore`**:
```
.env
.env.local
.nuxt
.output
dist
node_modules
```

---

## 📚 README обязательные разделы

1. **Описание проекта**
2. **Технологии**: Nuxt 3, Vue 3, TypeScript, Howler.js
3. **Локальная установка**:
   ```bash
   git clone ...
   npm install
   cp .env.example .env
   # Добавить TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в .env
   npm run dev
   ```

4. **Создание Telegram бота**:
   - Написать @BotFather в Telegram
   - `/newbot` → следовать инструкциям
   - Получить token
   - Создать чат, добавить бота
   - Получить chat_id через `https://api.telegram.org/bot<TOKEN>/getUpdates`

5. **Деплой на Vercel/Netlify**:
   - Push в GitHub
   - Import в Vercel/Netlify
   - Добавить Environment Variables
   - Deploy

---

## ✅ Чеклист готовности

### Функционал
- [ ] Игра работает (победа/проигрыш/ничья)
- [ ] AI непобедим (minimax)
- [ ] Промокод генерируется (5 цифр)
- [ ] Промокод копируется в буфер
- [ ] Telegram получает корректные сообщения
- [ ] Rate limiting работает

### Темы и анимации
- [ ] 3 темы переключаются
- [ ] Все токены корректны
- [ ] Cell hover работает
- [ ] Символы появляются с анимацией
- [ ] Победная линия рисуется для всех 8 комбинаций
- [ ] Модалка с правильными таймингами
- [ ] Toast появляется и исчезает
- [ ] Конфетти при победе
- [ ] `prefers-reduced-motion` работает

### Аудио
- [ ] Фоновая музыка играет
- [ ] SFX на всех событиях
- [ ] Mute toggle работает
- [ ] Настройки сохраняются в localStorage

### Бэкграунды
- [ ] Живой фон работает
- [ ] Анимация останавливается при reduced motion
- [ ] Фон меняется с темой

### Accessibility
- [ ] Keyboard navigation работает
- [ ] ARIA атрибуты присутствуют
- [ ] Focus ring видим
- [ ] Контрастность >=3:1 для UI

### Responsive
- [ ] Работает на 320px - 1920px
- [ ] Touch targets >= 44x44px
- [ ] Модалка адаптивна

### Deployment
- [ ] Production build успешен (`npm run build`)
- [ ] Environment variables настроены
- [ ] Публичная ссылка работает
- [ ] Telegram на production работает

---

## 🚀 Порядок выполнения (рекомендуемый)

1. **Инициализация**: `npx nuxi@latest init tic-tac-glow`
2. **Структура**: создать папки components, composables, utils, assets
3. **Темы**: tokens.css, 3 темы, ThemeToggle.vue
4. **Игровая логика**: types.ts, gameLogic.ts, minimax.ts
5. **Composables**: useGame.ts, useAudio.ts, useTheme.ts
6. **UI компоненты**: Button.vue, Modal.vue, Toast.vue
7. **Игровое поле**: Board.vue, Cell.vue, WinningLine.vue
8. **Главная страница**: pages/index.vue
9. **Промокод**: generatePromo.ts, WinModal.vue, clipboard
10. **Telegram**: server/api/telegram.post.ts
11. **Анимации**: CSS transitions, Confetti.vue
12. **Аудио**: useAudio.ts, SoundControl.vue
13. **Бэкграунды**: BlobBackground.vue
14. **Responsive**: media queries
15. **A11y**: keyboard, ARIA
16. **Тестирование**: ручной чеклист
17. **README**: документация
18. **Деплой**: Vercel/Netlify

---

## 💡 Важные замечания для Nuxt 3

1. **Environment variables**: используй `useRuntimeConfig()` в server routes
2. **Composables**: создавай в папке `composables/` с префиксом `use`
3. **Auto-imports**: Nuxt 3 автоматически импортирует компоненты и composables
4. **Server API**: используй `server/api/` для serverless functions
5. **CSS Modules или Scoped**: используй `<style module>` или `<style scoped>`
6. **TypeScript**: включи strict mode в nuxt.config.ts
7. **Не копируй токены Telegram в клиентский код!**
8. **Reduced motion - обязательно!**
9. **Minimax должен быть правильным**
10. **Промокод ровно 5 цифр** - используй `padStart(5, '0')`

---

## 🔧 Дополнительные библиотеки

```json
{
  "dependencies": {
    "nuxt": "^3.10.0",
    "vue": "^3.4.0",
    "howler": "^2.2.3",
    "canvas-confetti": "^1.6.0"
  },
  "devDependencies": {
    "@nuxt/devtools": "latest",
    "typescript": "^5.0.0"
  }
}
```

---

## 📊 Примерное время разработки

- **MVP (без аудио/живых фонов)**: 8-12 часов
- **+ Аудио система**: +3-4 часа
- **+ Живые бэкграунды**: +2-3 часа
- **+ Полировка и тестирование**: +2-3 часа

**Итого**: 15-22 часа для полной версии

---

## 🎁 Бонусные улучшения (опционально)

1. **Analytics**: Nuxt Analytics module
2. **Leaderboard**: счетчик побед в localStorage
3. **Сложность AI**: toggle между Easy (random) и Hard (minimax)
4. **PWA**: @vite-pwa/nuxt module
5. **Haptic feedback**: вибрация на мобильных при клике
6. **Parallax**: движение фона при mouse move
7. **Click particles**: burst частиц при клике

---

**Удачи! 🚀 Nuxt 3 + Vue.js = отличный выбор для этого проекта!**

**При возникновении проблем - обращайся к ARCHITECTURE.md, DEVELOPMENT_PLAN.md и ENHANCEMENTS.md для детальных инструкций.**

## Правила проекта

0. ВСЕГДА отвечай на русском и делай документацию на русском, пока я не попрошу сделать иначе.

1. Используй семантические коммиты на английском языке с маленькой буквы (смотри историю коммитов в git).

2. Делай коммиты по фичам и исправлениям ошибок.

3. Не делай коммиты, которые я не утвердил.

4. md-файлы с документацией должны создаваться в формате unixtimestamp_FILE_NAME.md, внутри папки docs/, кроме файлов README.md и AGENTS.md, CLAUDE.md и других УНИВЕРСАЛЬНЫХ файлов, например QUICKSTART, INSTALL и подобные стандартные файлы.
