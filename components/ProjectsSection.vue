<script setup lang="ts">
const { t } = useI18n()
const { section, armed, visible } = useReveal()
</script>

<template>
  <section
    id="projects"
    ref="section"
    class="mx-auto max-w-6xl border-t border-text/10 px-5 py-24"
    :class="{ armed, in: visible }"
  >
    <div class="reveal max-w-2xl">
      <h2 class="font-display text-4xl font-bold md:text-5xl">{{ t('projects.title') }}</h2>
    </div>

    <div
      class="reveal mt-12 grid place-items-center rounded-3xl border-2 border-dashed border-text/15 bg-surface/40 px-6 py-20 text-center"
      style="transition-delay: 120ms"
    >
      <span class="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-bg font-logo text-xl font-bold text-accent2" aria-hidden="true">
        &lt;/&gt;
      </span>
      <p class="font-display text-3xl font-bold md:text-4xl">{{ t('projects.soon') }}</p>
      <p class="mt-3 max-w-md text-muted">{{ t('projects.desc') }}</p>
    </div>
  </section>
</template>
