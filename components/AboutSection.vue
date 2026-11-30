<script setup lang="ts">
import { site } from '~/config/site'
import { icons } from '~/config/icons'

const { t } = useI18n()
const { section, armed, visible } = useReveal()

// Sarlavhaning oxirgi so'zi gradientda ("Men haqimda" → "haqimda")
const title = computed(() => {
  const s = t('about.title')
  const i = s.lastIndexOf(' ')
  return i < 0 ? { head: '', last: s } : { head: s.slice(0, i + 1), last: s.slice(i + 1) }
})

const stack = [
  { id: 'vue', name: 'Vue' },
  { id: 'nuxt', name: 'Nuxt' },
  { id: 'react', name: 'React' },
  { id: 'python', name: 'Python' },
  { id: 'aiogram', name: 'aiogram' }
]

// Rasm kartasi kursorga javob beradigan yengil 3D qiyalik
const tilt = ref<HTMLElement | null>(null)
function onMove(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = tilt.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
}
function onLeave() {
  if (tilt.value) tilt.value.style.transform = ''
}
</script>

<template>
  <section
    id="about"
    ref="section"
    class="mx-auto max-w-6xl border-t border-text/10 px-5 py-24"
    :class="{ armed, in: visible }"
  >
    <div class="grid items-center gap-12 md:grid-cols-[minmax(0,420px)_1fr] md:gap-16">
      <!-- Portret: gradient ramka va nur -->
      <div class="reveal mx-auto w-full max-w-[420px]">
        <div
          ref="tilt"
          class="group relative transition-transform duration-200 ease-out"
          @pointermove="onMove"
          @pointerleave="onLeave"
        >
          <div
            class="absolute -inset-2 -z-10 rounded-[2rem] bg-gradient-to-br from-accent to-accent2 opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-55"
            aria-hidden="true"
          />
          <div class="rounded-[28px] bg-gradient-to-br from-accent to-accent2 p-[2px]">
            <div class="aspect-[4/5] overflow-hidden rounded-[26px] bg-surface">
              <img
                src="/me.webp"
                :alt="site.name"
                width="1000"
                height="1094"
                loading="lazy"
                class="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              >
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 class="reveal font-display text-4xl font-bold md:text-6xl" style="transition-delay: 100ms">
          {{ title.head }}<span class="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">{{ title.last }}</span>
        </h2>

        <Transition name="swap" mode="out-in">
          <p
            :key="$i18n.locale"
            class="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed"
            style="transition-delay: 200ms"
          >
            {{ t('about.text') }}
          </p>
        </Transition>

        <ul
          class="reveal mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-text/10 pt-7"
          style="transition-delay: 300ms"
        >
          <li v-for="s in stack" :key="s.id">
            <span
              class="block transition duration-300 hover:-translate-y-1 hover:scale-110"
              :title="s.name"
            >
              <svg viewBox="0 0 24 24" class="h-8 w-8" :fill="icons[s.id].color" role="img" :aria-label="s.name">
                <path :d="icons[s.id].path" />
              </svg>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
