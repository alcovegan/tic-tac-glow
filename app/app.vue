<script setup lang="ts">
const { locale, setLocale } = useI18n()
const localeCookie = useCookie('i18n_locale')

const isReady = ref(false)

onMounted(async () => {
  // Restore saved locale from cookie on client
  const savedLocale = localeCookie.value
  if (savedLocale && (savedLocale === 'ru' || savedLocale === 'en') && savedLocale !== locale.value) {
    await setLocale(savedLocale)
  }
  // Show page after locale is set
  isReady.value = true
})

// On server, show content immediately
if (import.meta.server) {
  isReady.value = true
}
</script>

<template>
  <div :class="{ ready: isReady }">
    <NuxtPage />
  </div>
</template>

<style>
.ready {
  opacity: 1;
  transition: opacity 0.15s ease-out;
}

div:not(.ready) {
  opacity: 0;
}
</style>
