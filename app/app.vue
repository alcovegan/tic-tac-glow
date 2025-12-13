<script setup lang="ts">
const { locale, setLocale } = useI18n()
const localeCookie = useCookie('i18n_locale')

// Restore saved locale on client mount
onMounted(async () => {
  const savedLocale = localeCookie.value
  if (savedLocale && (savedLocale === 'ru' || savedLocale === 'en') && savedLocale !== locale.value) {
    await setLocale(savedLocale)
  }
})
</script>

<template>
  <NuxtPage />
</template>
