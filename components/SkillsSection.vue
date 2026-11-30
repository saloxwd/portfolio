<script setup lang="ts">
import { icons } from '~/config/icons'
const { t } = useI18n()

type Tone = 'accent' | 'accent2'
const groups: { id: string; tone: Tone; items: { id: string; name: string }[] }[] = [
  {
    id: 'frontend',
    tone: 'accent',
    items: [
      { id: 'js', name: 'JavaScript' },
      { id: 'vue', name: 'Vue' },
      { id: 'nuxt', name: 'Nuxt' },
      { id: 'react', name: 'React' },
      { id: 'tailwind', name: 'Tailwind CSS' }
    ]
  },
  {
    id: 'backend',
    tone: 'accent2',
    items: [
      { id: 'python', name: 'Python' },
      { id: 'aiogram', name: 'aiogram' }
    ]
  },
  {
    id: 'ai',
    tone: 'accent',
    items: [{ id: 'aiwork', name: '' }]
  }
]

const section = ref<HTMLElement | null>(null)
const armed = ref(false)
const visible = ref(false)

onMounted(() => {
  armed.value = true
  const el = section.value
  if (!el || !('IntersectionObserver' in window)) { visible.value = true; return }
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) { visible.value = true; io.disconnect() }
    },
    { threshold: 0.12 }
  )
  io.observe(el)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <section
    id="skills"
    ref="section"
    class="mx-auto max-w-6xl border-t border-text/10 px-5 py-24"
    :class="{ armed, in: visible }"
  >
    <div class="reveal max-w-2xl">
      <h2 class="font-display text-4xl font-bold md:text-5xl">{{ t('skills.title') }}</h2>
      <p class="mt-4 text-lg text-muted">{{ t('skills.subtitle') }}</p>
    </div>

    <div class="mt-14 space-y-12">
      <div
        v-for="(g, gi) in groups"
        :key="g.id"
        class="grid gap-6 md:grid-cols-[260px_1fr] md:gap-12"
      >
        <div class="reveal" :style="{ transitionDelay: gi * 120 + 'ms' }">
          <h3 class="font-display text-xl font-bold" :class="g.tone === 'accent' ? 'text-accent' : 'text-accent2'">
            {{ t(`skills.groups.${g.id}.name`) }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">{{ t(`skills.groups.${g.id}.desc`) }}</p>
        </div>

        <ul class="grid gap-3 sm:grid-cols-2">
          <li
            v-for="(s, si) in g.items"
            :key="s.id"
            class="reveal group flex items-start gap-4 rounded-2xl border border-text/10 bg-surface p-4 transition duration-300 hover:-translate-y-1 hover:border-accent2/60"
            :style="{ transitionDelay: gi * 120 + si * 70 + 'ms' }"
          >
            <span
              class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bg transition duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]"
              aria-hidden="true"
            >
              <svg v-if="icons[s.id]" viewBox="0 0 24 24" class="h-6 w-6" :fill="icons[s.id].color">
                <path :d="icons[s.id].path" />
              </svg>
              <svg v-else viewBox="0 0 24 24" class="h-6 w-6 text-accent" fill="currentColor">
                <path d="M12 2l2.2 6.3L20.5 10l-6.3 1.7L12 18l-2.2-6.3L3.5 10l6.3-1.7zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9zM5 3l.7 1.6L7.3 5.3 5.7 6 5 7.6 4.3 6 2.7 5.3 4.3 4.6z" />
              </svg>
            </span>
            <div>
              <p class="font-semibold">{{ s.name || t(`skills.items.${s.id}.name`) }}</p>
              <p class="mt-1 text-sm leading-relaxed text-muted">{{ t(`skills.items.${s.id}.desc`) }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
