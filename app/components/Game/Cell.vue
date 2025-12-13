<script setup lang="ts">
import type { CellValue } from '~/utils/game/types'

interface Props {
  value: CellValue
  index: number
  disabled?: boolean
  isWinningCell?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  isWinningCell: false
})

const { t } = useI18n()

const emit = defineEmits<{
  click: [index: number]
}>()

const handleClick = () => {
  if (!props.disabled && !props.value) {
    emit('click', props.index)
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleClick()
  }
}

const ariaLabel = computed(() => {
  const position = props.index + 1
  const state = props.value || t('cell.empty')
  return t('cell.label', { n: position, state })
})
</script>

<template>
  <div
    :class="[
      $style.cell,
      value && $style.filled,
      disabled && $style.disabled,
      isWinningCell && $style.winning
    ]"
    role="button"
    :tabindex="disabled || value ? -1 : 0"
    :aria-label="ariaLabel"
    :aria-disabled="disabled || !!value"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <Transition name="symbol" appear>
      <span
        v-if="value"
        :key="value"
        :class="[
          $style.symbol,
          value === 'X' ? $style.x : $style.o
        ]"
      >
        {{ value }}
      </span>
    </Transition>
  </div>
</template>

<style module>
.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  background-color: var(--surface);
  border-radius: var(--radius-m);
  cursor: pointer;
  /* Smooth theme transition (400ms) + hover/press (150ms/100ms) */
  transition: background-color 0.4s var(--ease-standard),
              transform var(--t-xs) var(--ease-standard),
              box-shadow 0.4s var(--ease-standard);
  user-select: none;
}

/* Hover only on devices with mouse (not touch) */
@media (hover: hover) {
  .cell:not(.filled):not(.disabled):hover {
    background-color: var(--cellHover);
  }
}

.cell:not(.filled):not(.disabled):active {
  transform: scale(0.97);
}

.cell:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.cell.filled {
  cursor: default;
}

.cell.disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.cell.winning {
  background-color: rgba(var(--win-rgb, 255, 210, 122), 0.2);
}

.symbol {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
  /* Smooth color transition on theme change */
  transition: color 0.4s var(--ease-standard);
}

.x {
  color: var(--primary);
}

.o {
  color: var(--secondary);
}

/* Responsive */
@media (max-width: 480px) {
  .cell {
    width: 80px;
    height: 80px;
  }

  .symbol {
    font-size: 2.5rem;
  }
}

@media (max-width: 360px) {
  .cell {
    width: 70px;
    height: 70px;
  }

  .symbol {
    font-size: 2rem;
  }
}
</style>

<style>
/* Symbol appear animation */
.symbol-enter-active {
  animation: symbolPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes symbolPop {
  0% {
    opacity: 0;
    transform: scale(0) rotate(-20deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.2) rotate(5deg);
  }
  75% {
    transform: scale(0.9) rotate(-2deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .symbol-enter-active {
    animation: symbolFade 0.15s ease-out forwards;
  }

  @keyframes symbolFade {
    from { opacity: 0; }
    to { opacity: 1; }
  }
}
</style>

