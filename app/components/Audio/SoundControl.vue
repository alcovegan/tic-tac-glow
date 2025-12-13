<script setup lang="ts">
const { toggleMute, isMuted, isInitialized, init, playBackgroundMusic } = useAudio()

const hasInteracted = ref(false)

const handleFirstInteraction = () => {
  if (!hasInteracted.value && import.meta.client) {
    hasInteracted.value = true
    init()
    // Start background music after user interaction (required by browsers)
    if (!isMuted.value) {
      playBackgroundMusic()
    }
  }
}

const handleToggle = () => {
  handleFirstInteraction()
  toggleMute()
}

onMounted(() => {
  if (import.meta.client) {
    // Listen for first user interaction
    document.addEventListener('click', handleFirstInteraction, { once: true })
  }
})
</script>

<template>
  <button
    :class="$style.control"
    :aria-label="isMuted ? 'Включить звук' : 'Выключить звук'"
    :aria-pressed="!isMuted"
    @click="handleToggle"
  >
    <span :class="$style.icon">{{ isMuted ? '🔇' : '🔊' }}</span>
  </button>
</template>

<style module>
.control {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background-color: var(--surface);
  box-shadow: var(--shadow-s);
  cursor: pointer;
  transition: all var(--t-s) var(--ease-standard);
}

.control:hover {
  box-shadow: var(--shadow-m);
  transform: scale(1.05);
}

.control:active {
  transform: scale(0.98);
}

.control:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.icon {
  font-size: 1.25rem;
  line-height: 1;
}
</style>

