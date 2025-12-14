<script setup lang="ts">
import type { Difficulty } from '~/utils/game/types'

const { t, locale, setLocale: i18nSetLocale } = useI18n()
const { difficulty, setDifficulty } = useGame()
const { currentTheme, setTheme } = useTheme()
const { isMuted, toggleMute, playSound } = useAudio()

// Cookie for i18n persistence (same key as detectBrowserLanguage.cookieKey)
const localeCookie = useCookie('i18n_locale', {
  maxAge: 60 * 60 * 24 * 365, // 1 year
  path: '/'
})

const difficulties: { value: Difficulty; icon: string }[] = [
  { value: 'easy', icon: '🌸' },
  { value: 'hard', icon: '🔥' }
]

const themes = [
  { value: 'A', label: 'Pastel', color: '#F4B6C2' },
  { value: 'B', label: 'Patina', color: '#2F6F74' },
  { value: 'C', label: 'Night', color: '#B8A1FF' }
]

const languages = [
  { code: 'ru', label: '🇷🇺', name: 'RU' },
  { code: 'en', label: '🇬🇧', name: 'EN' }
]

const handleDifficultyChange = (value: Difficulty) => {
  playSound('tap')
  setDifficulty(value)
}

const handleThemeChange = (value: string) => {
  playSound('tap')
  setTheme(value)
}

const changeLocale = async (code: string) => {
  playSound('tap')
  await i18nSetLocale(code)
  // Explicitly save to cookie for SSR
  localeCookie.value = code
}

const handleSoundToggle = () => {
  // If sound is currently muted, we're turning it ON - play sound
  // If sound is currently on, we're turning it OFF - don't play
  const willBeEnabled = isMuted.value
  toggleMute()
  if (willBeEnabled) {
    playSound('tap')
  }
}
</script>

<template>
  <div :class="$style.panel">
    <!-- Difficulty -->
    <div :class="$style.section">
      <span :class="$style.label">{{ t('settings.difficulty') }}</span>
      <div :class="$style.options">
        <button
          v-for="diff in difficulties"
          :key="diff.value"
          :class="[$style.option, difficulty === diff.value && $style.active]"
          :aria-pressed="difficulty === diff.value"
          @click="handleDifficultyChange(diff.value)"
        >
          <span :class="$style.icon">{{ diff.icon }}</span>
          <span :class="$style.optionLabel">{{ t(`settings.${diff.value}`) }}</span>
        </button>
      </div>
    </div>

    <!-- Theme -->
    <div :class="$style.section">
      <span :class="$style.label">{{ t('settings.theme') }}</span>
      <div :class="$style.themeOptions" role="radiogroup" :aria-label="t('a11y.themeSelect')">
        <button
          v-for="theme in themes"
          :key="theme.value"
          :class="[$style.themeOption, currentTheme === theme.value && $style.activeTheme]"
          :style="{ '--theme-color': theme.color }"
          :aria-label="`${t('settings.theme')} ${theme.label}`"
          :aria-checked="currentTheme === theme.value"
          role="radio"
          @click="handleThemeChange(theme.value)"
        >
          <span :class="$style.themeCircle" />
        </button>
      </div>
    </div>

    <!-- Language -->
    <div :class="$style.section">
      <span :class="$style.label">{{ t('settings.language') }}</span>
      <div :class="$style.options">
        <button
          v-for="lang in languages"
          :key="lang.code"
          :class="[$style.option, $style.langOption, locale === lang.code && $style.active]"
          :aria-pressed="locale === lang.code"
          @click="changeLocale(lang.code)"
        >
          <span :class="$style.langFlag">{{ lang.label }}</span>
          <span :class="$style.optionLabel">{{ lang.name }}</span>
        </button>
      </div>
    </div>

    <!-- Sound -->
    <div :class="$style.section">
      <span :class="$style.label">{{ t('settings.sound') }}</span>
      <button
        :class="[$style.soundButton, !isMuted && $style.soundOn]"
        :aria-pressed="!isMuted"
        @click="handleSoundToggle"
      >
        <span :class="$style.soundIcon">{{ isMuted ? '🔇' : '🔊' }}</span>
        <span :class="$style.soundLabel">{{ isMuted ? t('settings.soundOff') : t('settings.soundOn') }}</span>
      </button>
    </div>
  </div>
</template>

<style module>
.panel {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-m);
  padding: var(--spacing-m);
  background-color: var(--surface);
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-m);
  min-width: 260px;
  transition: background-color 0.4s ease-out, box-shadow 0.4s ease-out;
}

.section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  transition: color 0.4s ease-out;
}

.options {
  display: flex;
  gap: var(--spacing-xs);
}

.option {
  flex: 1 1 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-s);
  background-color: transparent;
  border: 2px solid var(--grid);
  border-radius: var(--radius-m);
  cursor: pointer;
  transition: all 0.2s var(--ease-standard);
  font-family: inherit;
  min-height: 48px;
  min-width: 0;
  color: var(--text);
}

.option:hover {
  border-color: var(--primary);
  background-color: var(--cellHover);
}

.option.active {
  border-color: var(--primary);
  background-color: var(--primary);
  color: var(--button-text, #FFFFFF);
}

.option:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.icon {
  font-size: 1.25rem;
}

.optionLabel {
  font-size: 0.875rem;
  font-weight: 600;
}

.langOption {
  padding: var(--spacing-xs) var(--spacing-s);
  min-height: 40px;
}

.langFlag {
  font-size: 1.25rem;
}

/* Theme options */
.themeOptions {
  display: flex;
  gap: var(--spacing-s);
  justify-content: center;
}

.themeOption {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 3px solid transparent;
  background: transparent;
  cursor: pointer;
  padding: 4px;
  transition: all 0.2s var(--ease-standard);
}

.themeOption:hover {
  transform: scale(1.1);
}

.themeOption.activeTheme {
  border-color: var(--text);
}

.themeOption:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.themeCircle {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: var(--theme-color);
}

/* Sound button */
.soundButton {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-s);
  background-color: var(--grid);
  border: none;
  border-radius: var(--radius-m);
  cursor: pointer;
  transition: all 0.2s var(--ease-standard);
  font-family: inherit;
  min-height: 48px;
}

.soundButton:hover {
  background-color: var(--cellHover);
}

.soundButton.soundOn {
  background-color: var(--secondary);
  color: var(--button-text, #FFFFFF);
}

.soundButton:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.soundIcon {
  font-size: 1.25rem;
}

.soundLabel {
  font-size: 0.875rem;
  font-weight: 600;
}

/* Responsive */
@media (max-width: 480px) {
  .panel {
    min-width: auto;
    width: 100%;
    max-width: 300px;
  }
}
</style>
