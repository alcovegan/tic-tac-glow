<script setup lang="ts">
const { t } = useI18n()
const { playSound } = useAudio()
const isOpen = ref(false)

const toggle = () => {
  playSound('tap')
  isOpen.value = !isOpen.value
}

// Close on click outside
const containerRef = ref<HTMLElement | null>(null)

const handleClickOutside = (event: MouseEvent) => {
  if (containerRef.value && !containerRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  if (import.meta.client) {
    document.addEventListener('click', handleClickOutside)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    document.removeEventListener('click', handleClickOutside)
  }
})
</script>

<template>
  <div ref="containerRef" :class="$style.container">
    <button
      :class="[$style.toggleButton, isOpen && $style.active]"
      :aria-expanded="isOpen"
      aria-controls="settings-panel"
      :aria-label="t('a11y.settingsButton')"
      @click="toggle"
    >
      <span :class="$style.icon">⚙️</span>
    </button>

    <Transition name="settings">
      <div v-if="isOpen" id="settings-panel" :class="$style.dropdown">
        <UISettingsPanel />
      </div>
    </Transition>
  </div>
</template>

<style module>
.container {
  position: fixed;
  bottom: var(--spacing-l);
  right: var(--spacing-l);
  z-index: 100;
}

.toggleButton {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background-color: var(--surface);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: var(--shadow-m);
  transition: all 0.2s var(--ease-standard);
}

.toggleButton:hover {
  transform: scale(1.05);
  box-shadow: var(--shadow-l);
}

.toggleButton.active {
  background-color: var(--primary);
}

.toggleButton:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.icon {
  font-size: 1.5rem;
  transition: transform 0.3s var(--ease-standard);
}

.toggleButton:hover .icon,
.toggleButton.active .icon {
  transform: rotate(45deg);
}

.dropdown {
  position: absolute;
  bottom: calc(100% + var(--spacing-s));
  right: 0;
  z-index: 100;
}

/* Responsive */
@media (max-width: 480px) {
  .container {
    bottom: var(--spacing-m);
    right: var(--spacing-m);
  }

  .toggleButton {
    width: 48px;
    height: 48px;
  }

  .icon {
    font-size: 1.25rem;
  }

  .dropdown {
    position: fixed;
    bottom: calc(48px + var(--spacing-m) + var(--spacing-s));
    right: var(--spacing-m);
    left: var(--spacing-m);
    max-width: none;
    display: flex;
    justify-content: center;
  }
}
</style>

<style>
/* Transition animations */
.settings-enter-active {
  animation: settingsEnter 0.2s var(--ease-out) forwards;
}

.settings-leave-active {
  animation: settingsExit 0.15s var(--ease-in) forwards;
}

@keyframes settingsEnter {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes settingsExit {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(8px) scale(0.95);
  }
}
</style>

