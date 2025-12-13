<script setup lang="ts">
interface Props {
  show: boolean
  message: string
}

defineProps<Props>()
</script>

<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="show"
        :class="$style.toast"
        role="status"
        aria-live="polite"
      >
        {{ message }}
      </div>
    </Transition>
  </Teleport>
</template>

<style module>
.toast {
  position: fixed;
  bottom: var(--spacing-l);
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--surface);
  color: var(--text);
  padding: var(--spacing-s) var(--spacing-m);
  border-radius: var(--radius-m);
  box-shadow: var(--shadow-m);
  font-weight: 500;
  z-index: 1100;
}
</style>

<style>
.toast-enter-active {
  transition: all 0.2s ease-out;
}

.toast-leave-active {
  transition: all 0.2s ease-in;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

.toast-enter-to {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.toast-leave-from {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}
</style>
