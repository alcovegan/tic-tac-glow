<script setup lang="ts">
const isOpen = ref(false)

const toggle = () => {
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
      :class="$style.toggleButton"
      :aria-expanded="isOpen"
      aria-controls="settings-panel"
      @click="toggle"
    >
      <span :class="$style.icon">⚙️</span>
      <span :class="$style.label">Настройки</span>
      <span :class="[$style.chevron, isOpen && $style.open]">▼</span>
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
  position: relative;
}

.toggleButton {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-s) var(--spacing-m);
  background-color: var(--surface);
  border: 2px solid var(--grid);
  border-radius: var(--radius-m);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text);
  transition: all 0.2s var(--ease-standard);
  min-height: 48px;
}

.toggleButton:hover {
  border-color: var(--primary);
  background-color: var(--cellHover);
}

.toggleButton:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.icon {
  font-size: 1.25rem;
}

.label {
  flex: 1;
}

.chevron {
  font-size: 0.625rem;
  transition: transform 0.2s var(--ease-standard);
}

.chevron.open {
  transform: rotate(180deg);
}

.dropdown {
  position: absolute;
  top: calc(100% + var(--spacing-xs));
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
}

/* Responsive */
@media (max-width: 480px) {
  .dropdown {
    left: 0;
    right: 0;
    transform: none;
    width: 100%;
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
    transform: translateX(-50%) translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

@keyframes settingsExit {
  from {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  to {
    opacity: 0;
    transform: translateX(-50%) translateY(-8px);
  }
}

@media (max-width: 480px) {
  @keyframes settingsEnter {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes settingsExit {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-8px);
    }
  }
}
</style>

