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
  animation: toastEnter var(--t-m) var(--ease-out) forwards;
}

@keyframes toastEnter {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>

<style>
.toast-enter-active {
  animation: toastEnterGlobal var(--t-m) var(--ease-out) forwards;
}

.toast-leave-active {
  animation: toastExitGlobal var(--t-m) var(--ease-in) forwards;
}

@keyframes toastEnterGlobal {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

@keyframes toastExitGlobal {
  from {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  to {
    opacity: 0;
    transform: translateX(-50%) translateY(10px);
  }
}
</style>

