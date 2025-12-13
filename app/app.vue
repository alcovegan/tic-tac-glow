<script setup lang="ts">
const { locale, setLocale } = useI18n()

// Restore saved locale on app load
onMounted(async () => {
  if (import.meta.client) {
    const saved = localStorage.getItem('tic-tac-glow-locale')
    if (saved && (saved === 'ru' || saved === 'en') && saved !== locale.value) {
      await setLocale(saved)
    }
  }
})
</script>

<template>
  <NuxtPage />
</template>
