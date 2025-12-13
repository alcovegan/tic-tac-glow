<script setup lang="ts">
interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
}>()

const isExiting = ref(false)

const close = () => {
  isExiting.value = true
  setTimeout(() => {
    emit('update:modelValue', false)
    emit('close')
    isExiting.value = false
  }, 200) // Match animation duration
}

const handleBackdropClick = (event: MouseEvent) => {
  if (event.target === event.currentTarget) {
    close()
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    close()
  }
}

onMounted(() => {
  if (import.meta.client) {
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        :class="[
          $style.backdrop,
          isExiting ? 'backdrop-exit' : 'backdrop-enter'
        ]"
        @click="handleBackdropClick"
      >
        <div
          :class="[
            $style.modal,
            isExiting ? 'modal-exit' : 'modal-enter'
          ]"
          role="dialog"
          aria-modal="true"
        >
          <slot :close="close" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style module>
.backdrop {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--backdrop);
  z-index: 1000;
  padding: var(--spacing-m);
}

.modal {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: var(--surface);
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-l);
  max-width: 90vw;
  max-height: 90vh;
  overflow: auto;
  padding: var(--spacing-l);
}
</style>

