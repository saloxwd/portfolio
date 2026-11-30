<script setup lang="ts">
import { site } from '~/config/site'
const { t } = useI18n()
const links = ['skills', 'projects', 'about', 'services', 'contact']
const scrolled = ref(false)
const open = ref(false)

const onScroll = () => { scrolled.value = window.scrollY > 24 }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-all duration-300"
    :class="scrolled || open ? 'border-text/10 bg-bg/80 backdrop-blur-lg' : 'border-transparent'"
  >
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
      <a href="#home" class="font-logo text-lg font-bold tracking-tight" @click="open = false">
        {{ site.logo }}<span class="text-accent">.</span>
      </a>

      <ul class="hidden items-center gap-8 md:flex">
        <li v-for="id in links" :key="id">
          <a
            :href="'#' + id"
            class="relative text-sm font-medium text-muted transition-colors hover:text-text after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100"
          >
            {{ t('nav.' + id) }}
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <LangSwitcher />
        <ThemeToggle />
        <button
          type="button"
          class="grid h-9 w-9 place-items-center rounded-full border border-text/15 md:hidden"
          :aria-expanded="open"
          :aria-label="t('nav.menu')"
          @click="open = !open"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </nav>

    <Transition name="swap">
      <ul v-if="open" class="border-t border-text/10 px-5 pb-4 pt-2 md:hidden">
        <li v-for="id in links" :key="id">
          <a :href="'#' + id" class="block py-3 text-base font-medium text-muted hover:text-text" @click="open = false">
            {{ t('nav.' + id) }}
          </a>
        </li>
      </ul>
    </Transition>
  </header>
</template>
