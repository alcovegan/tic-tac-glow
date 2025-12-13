<script setup lang="ts">
const { currentTheme, setTheme, themes } = useTheme()
</script>

<template>
  <div :class="$style.toggle" role="radiogroup" aria-label="Выбор темы">
    <button
      v-for="theme in themes"
      :key="theme.id"
      :class="[
        $style.themeButton,
        currentTheme === theme.id && $style.active
      ]"
      :style="{ '--theme-color': theme.color }"
      :aria-checked="currentTheme === theme.id"
      :aria-label="`Тема ${theme.name}`"
      role="radio"
      @click="setTheme(theme.id)"
    >
      <span :class="$style.dot" />
    </button>
  </div>
</template>

<style module>
.toggle {
  display: flex;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs);
  background-color: var(--surface);
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-s);
}

.themeButton {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid transparent;
  background-color: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--t-s) var(--ease-standard);
  min-height: 44px;
  min-width: 44px;
}

.themeButton:hover {
  border-color: var(--muted);
}

.themeButton:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.themeButton.active {
  border-color: var(--theme-color);
}

.dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: var(--theme-color);
  transition: transform var(--t-s) var(--ease-standard);
}

.themeButton:hover .dot {
  transform: scale(1.1);
}

.themeButton.active .dot {
  transform: scale(1.15);
}
</style>

