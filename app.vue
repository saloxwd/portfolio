<script setup lang="ts">
import { site } from '~/config/site'
const { t, locale } = useI18n()

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  title: `${site.name} — ${t('hero.role')}`,
  meta: [{ name: 'description', content: t('hero.tagline') }]
}))
</script>

<template>
  <AppNavbar />
  <main>
    <NuxtPage />
  </main>
  <AppFooter />
</template>
