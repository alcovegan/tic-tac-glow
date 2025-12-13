<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<template>
  <button
    :class="[
      $style.button,
      $style[variant],
      $style[size]
    ]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<style module>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  font-family: inherit;
  font-weight: 600;
  border: none;
  border-radius: var(--radius-m);
  cursor: pointer;
  transition: all var(--t-s) var(--ease-standard);
  min-height: 44px;
  min-width: 44px;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.button:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

/* Variants */
.primary {
  background-color: var(--primary);
  color: var(--button-text, #FFFFFF);
  box-shadow: var(--shadow-s);
}

.primary:hover:not(:disabled) {
  background-color: var(--primary-dark);
  box-shadow: var(--shadow-m);
  transform: translateY(-1px);
}

.primary:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: var(--shadow-s);
}

.secondary {
  background-color: var(--secondary);
  color: var(--button-text, #FFFFFF);
  box-shadow: var(--shadow-s);
}

.secondary:hover:not(:disabled) {
  background-color: var(--secondary-dark);
  box-shadow: var(--shadow-m);
  transform: translateY(-1px);
}

.secondary:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: var(--shadow-s);
}

.ghost {
  background-color: transparent;
  color: var(--text);
}

.ghost:hover:not(:disabled) {
  background-color: var(--cellHover);
}

/* Sizes */
.sm {
  padding: var(--spacing-xs) var(--spacing-s);
  font-size: 0.875rem;
}

.md {
  padding: var(--spacing-s) var(--spacing-m);
  font-size: 1rem;
}

.lg {
  padding: var(--spacing-s) var(--spacing-l);
  font-size: 1.125rem;
}
</style>

