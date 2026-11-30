<script setup lang="ts">
import { site } from '~/config/site'
const { t, locale } = useI18n()

const hero = ref<HTMLElement | null>(null)
const nameEl = ref<HTMLElement | null>(null)
const nameBox = ref<HTMLElement | null>(null)

// Ism har doim ekranga to'liq sig'sin: shrift o'lchamini kenglikka moslaydi
function fitName() {
  const n = nameEl.value
  const box = nameBox.value
  if (!n || !box) return
  const base = Math.min(window.innerWidth * 0.12, 144)
  n.style.fontSize = base + 'px'
  const ratio = box.clientWidth / n.scrollWidth
  if (ratio < 1) n.style.fontSize = Math.floor(base * ratio * 0.97) + 'px'
}
onMounted(() => {
  fitName()
  document.fonts?.ready.then(fitName)
  window.addEventListener('resize', fitName)
})
onBeforeUnmount(() => window.removeEventListener('resize', fitName))

function onMove(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  const h = hero.value
  const n = nameEl.value
  if (!h || !n) return
  const hr = h.getBoundingClientRect()
  const nr = n.getBoundingClientRect()
  h.style.setProperty('--sx', `${e.clientX - hr.left}px`)
  h.style.setProperty('--sy', `${e.clientY - hr.top}px`)
  n.style.setProperty('--mx', `${e.clientX - nr.left}px`)
  n.style.setProperty('--my', `${e.clientY - nr.top}px`)
  n.style.setProperty('--glow', '1')
}
function onLeave() {
  nameEl.value?.style.setProperty('--glow', '0')
}
</script>

<template>
  <section
    id="home"
    ref="hero"
    class="relative flex min-h-screen items-center overflow-hidden"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <div class="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

    <div class="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-28">
      <Transition name="swap" mode="out-in">
        <p :key="locale + 'g'" class="rise mb-4 text-lg text-muted" style="animation-delay: .1s">
          {{ t('hero.greeting') }}
        </p>
      </Transition>

      <div ref="nameBox" class="w-full">
        <h1 ref="nameEl" class="hero-name font-display font-extrabold" :data-text="site.name">
          {{ site.name }}
        </h1>
      </div>

      <Transition name="swap" mode="out-in">
        <div :key="locale" class="rise mt-10 grid gap-6 md:grid-cols-[auto_1fr] md:gap-16" style="animation-delay: .5s">
          <h2 class="font-display text-2xl font-bold text-accent2 md:text-3xl">
            {{ t('hero.role') }}
          </h2>
          <div>
            <p class="max-w-xl text-lg leading-relaxed text-muted">{{ t('hero.tagline') }}</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                class="rounded-full bg-accent px-6 py-3 text-base font-semibold text-onaccent transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30"
              >
                {{ t('hero.ctaProjects') }}
              </a>
              <a
                href="#contact"
                class="rounded-full border border-text/20 px-6 py-3 text-base font-semibold transition hover:-translate-y-0.5 hover:border-accent2 hover:text-accent2"
              >
                {{ t('hero.ctaContact') }}
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>
