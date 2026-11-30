<script setup lang="ts">
const { locale, setLocale } = useI18n()
const langs = ['uz', 'en', 'ru'] as const
</script>

<template>
  <div class="flex rounded-full border border-text/15 p-0.5 text-xs font-semibold" role="group" aria-label="Language">
    <button
      v-for="l in langs"
      :key="l"
      type="button"
      class="rounded-full px-2.5 py-1.5 uppercase transition"
      :class="locale === l ? 'bg-accent text-onaccent' : 'text-muted hover:text-text'"
      :aria-pressed="locale === l"
      @click="setLocale(l)"
    >
      {{ l }}
    </button>
  </div>
</template>
