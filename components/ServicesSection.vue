<script setup lang="ts">
const { t } = useI18n()

const { section: headEl, armed: headArmed, visible: headIn } = useReveal()
const { section: procEl, armed: procArmed, visible: procIn } = useReveal()
const { section: ctaEl, armed: ctaArmed, visible: ctaIn } = useReveal()

type Tone = 'accent' | 'accent2'
const services: { id: string; tone: Tone }[] = [
  { id: 'web', tone: 'accent' },
  { id: 'shop', tone: 'accent2' },
  { id: 'bot', tone: 'accent' },
  { id: 'ai', tone: 'accent2' }
]
const steps = ['talk', 'plan', 'build', 'launch']
const STEP_OFFSET = 14 // px — har keyingi karta oldingisining ustiga shuncha past bo'lib yopishadi

// Skroll qilganda karta keyingisi tagida kichrayib, qorayib boradi
const cards: HTMLElement[] = []
let raf = 0
function update() {
  raf = 0
  cards.forEach((el, i) => {
    const next = cards[i + 1]
    if (!el || !next) return
    const stickyTop = parseFloat(getComputedStyle(el).top) || 0
    const h = el.offsetHeight || 1
    const p = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - stickyTop) / h))
    el.style.setProperty('--p', p.toFixed(3))
  })
}
function onScroll() {
  if (!raf) raf = requestAnimationFrame(update)
}
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <section id="services" class="mx-auto max-w-6xl border-t border-text/10 px-5 py-24">
    <div ref="headEl" :class="{ armed: headArmed, in: headIn }">
      <div class="reveal max-w-2xl">
        <h2 class="font-display text-4xl font-bold md:text-5xl">{{ t('services.title') }}</h2>
        <p class="mt-4 text-lg text-muted">{{ t('services.subtitle') }}</p>
      </div>
    </div>

    <!-- Yopishib, bir-birining ustiga yig'iladigan kartalar -->
    <ul class="mt-14">
      <li
        v-for="(s, i) in services"
        :key="s.id"
        :ref="(el) => { if (el) cards[i] = el as HTMLElement }"
        class="stack-card mb-6 last:mb-0"
        :style="{ top: `calc(5rem + ${i * STEP_OFFSET}px)` }"
      >
        <article
          class="stack-inner relative overflow-hidden rounded-3xl border border-text/10 bg-surface p-7 md:p-10"
        >
          <div
            class="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
            :class="s.tone === 'accent' ? 'bg-accent/15' : 'bg-accent2/15'"
            aria-hidden="true"
          />

          <div class="relative grid gap-8 md:grid-cols-[1fr_minmax(0,320px)] md:items-end md:gap-12">
            <div>
              <span
                class="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-bg"
                :class="s.tone === 'accent' ? 'text-accent' : 'text-accent2'"
                aria-hidden="true"
              >
                <svg v-if="s.id === 'web'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
                <svg v-else-if="s.id === 'shop'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                <svg v-else-if="s.id === 'bot'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg>
              </span>
              <h3 class="font-display text-2xl font-bold md:text-4xl">{{ t(`services.items.${s.id}.name`) }}</h3>
              <p class="mt-3 max-w-lg text-base leading-relaxed text-muted md:text-lg">
                {{ t(`services.items.${s.id}.desc`) }}
              </p>
            </div>

            <ul class="flex flex-wrap gap-2 md:justify-end">
              <li
                v-for="n in 4"
                :key="n"
                class="rounded-full border border-text/15 px-3.5 py-1.5 text-sm text-muted"
              >
                {{ t(`services.items.${s.id}.l${n}`) }}
              </li>
            </ul>
          </div>

          <!-- Keyingi karta ustiga yopilganda qorayadi -->
          <div class="stack-dim pointer-events-none absolute inset-0 bg-bg" aria-hidden="true" />
        </article>
      </li>
    </ul>

    <!-- Qanday ishlayman -->
    <div ref="procEl" class="mt-28" :class="{ armed: procArmed, in: procIn }">
      <h3 class="reveal font-display text-3xl font-bold md:text-4xl">{{ t('services.process') }}</h3>
      <ol class="mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
        <li v-for="(st, i) in steps" :key="st" class="reveal relative pt-6" :style="{ transitionDelay: i * 120 + 'ms' }">
          <div class="absolute inset-x-0 top-0 h-px bg-text/15" aria-hidden="true">
            <div class="draw h-full origin-left bg-accent" :style="{ transitionDelay: i * 200 + 'ms' }" />
          </div>
          <span class="font-logo text-sm font-bold text-accent2">{{ i + 1 }}</span>
          <h4 class="mt-2 font-display text-xl font-bold">{{ t(`services.steps.${st}.name`) }}</h4>
          <p class="mt-2 text-sm leading-relaxed text-muted">{{ t(`services.steps.${st}.desc`) }}</p>
        </li>
      </ol>
    </div>

    <!-- Chaqiruv -->
    <div ref="ctaEl" class="mt-24" :class="{ armed: ctaArmed, in: ctaIn }">
      <div
        class="reveal rounded-3xl border border-text/10 px-7 py-12 text-center md:px-12 md:py-16"
        style="background-image: linear-gradient(135deg, rgb(var(--accent) / .14), rgb(var(--accent2) / .14))"
      >
        <h3 class="font-display text-3xl font-bold md:text-5xl">{{ t('services.cta.title') }}</h3>
        <p class="mx-auto mt-4 max-w-md text-lg text-muted">{{ t('services.cta.desc') }}</p>
        <a
          href="#contact"
          class="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-onaccent transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30"
        >
          {{ t('services.cta.btn') }}
        </a>
      </div>
    </div>
  </section>
</template>
