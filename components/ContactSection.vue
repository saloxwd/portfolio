<script setup lang="ts">
import { site } from '~/config/site'
import { icons } from '~/config/icons'

const { t, locale } = useI18n()
const { section, armed, visible } = useReveal()

const links = [
  { id: 'telegram', href: site.links.telegram, label: 'Telegram', primary: true },
  { id: 'email', href: site.links.email, label: 'Email' },
  { id: 'github', href: site.links.github, label: 'GitHub' },
  { id: 'linkedin', href: site.links.linkedin, label: 'LinkedIn' }
].filter((l) => l.href)

// ---- Forma ----
const f = reactive({ name: '', contact: '', message: '', website: '' })
const touched = reactive({ name: false, contact: false, message: false })
const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
const errorMsg = ref('')
const mountedAt = ref(0)
onMounted(() => { mountedAt.value = Date.now() })

const errors = computed(() => ({
  name: f.name.trim().length < 2 ? t('contact.errors.name') : '',
  contact: f.contact.trim().length < 3 ? t('contact.errors.contact') : '',
  message: f.message.trim().length < 10 ? t('contact.errors.message') : ''
}))
const show = (k: 'name' | 'contact' | 'message') => (touched[k] && errors.value[k]) || ''

async function submit() {
  touched.name = touched.contact = touched.message = true
  const firstBad = (['name', 'contact', 'message'] as const).find((k) => errors.value[k])
  if (firstBad) {
    document.getElementById('c-' + firstBad)?.focus()
    return
  }
  status.value = 'sending'
  errorMsg.value = ''
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { ...f, locale: locale.value, elapsed: Date.now() - mountedAt.value }
    })
    status.value = 'success'
  } catch (e: any) {
    const code = e?.statusCode ?? e?.status ?? e?.response?.status
    errorMsg.value = code === 429 ? t('contact.errors.rate') : code ? t('contact.errors.server') : t('contact.errors.network')
    status.value = 'error'
  }
}

function again() {
  f.name = f.contact = f.message = ''
  touched.name = touched.contact = touched.message = false
  status.value = 'idle'
  mountedAt.value = Date.now()
}

const field =
  'peer w-full rounded-2xl border bg-surface px-4 pb-2 pt-6 text-base text-text outline-none transition-colors placeholder-transparent focus:border-accent2'
const label =
  'pointer-events-none absolute left-4 top-2 origin-left scale-75 text-muted transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:scale-75 peer-focus:text-accent2'
</script>

<template>
  <section
    id="contact"
    ref="section"
    class="mx-auto max-w-6xl border-t border-text/10 px-5 pb-32 pt-24"
    :class="{ armed, in: visible }"
  >
    <div class="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <!-- Chap: havolalar -->
      <div>
        <h2 class="reveal font-display text-4xl font-bold md:text-5xl">{{ t('contact.title') }}</h2>
        <p class="reveal mt-4 max-w-md text-lg text-muted" style="transition-delay: 80ms">{{ t('contact.subtitle') }}</p>

        <ul class="mt-10 space-y-3">
          <li v-for="(l, i) in links" :key="l.id" class="reveal" :style="{ transitionDelay: 160 + i * 80 + 'ms' }">
            <a
              :href="l.href"
              :target="l.id === 'email' ? undefined : '_blank'"
              rel="noopener noreferrer"
              class="group flex items-center gap-4 rounded-2xl border p-4 transition duration-300 hover:-translate-y-0.5"
              :class="l.primary
                ? 'border-transparent bg-accent text-onaccent hover:shadow-lg hover:shadow-accent/30'
                : 'border-text/10 bg-surface hover:border-accent2/60'"
            >
              <span
                class="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                :class="l.primary ? 'bg-onaccent/10' : 'bg-bg text-accent2'"
                aria-hidden="true"
              >
                <svg v-if="l.id === 'telegram'" viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor"><path :d="icons.aiogram.path" /></svg>
                <svg v-else-if="l.id === 'github'" viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor"><path :d="icons.github.path" /></svg>
                <svg v-else-if="l.id === 'email'" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                <svg v-else viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
              </span>
              <span class="font-semibold">{{ l.label }}</span>
              <svg class="ml-auto h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </li>
        </ul>
      </div>

      <!-- O'ng: forma -->
      <div class="reveal" style="transition-delay: 160ms">
        <Transition name="swap" mode="out-in">
          <!-- Muvaffaqiyat -->
          <div
            v-if="status === 'success'"
            key="ok"
            class="grid min-h-[26rem] place-items-center rounded-3xl border border-text/10 bg-surface p-8 text-center"
            role="status"
          >
            <div>
              <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent2/15 text-accent2">
                <svg viewBox="0 0 24 24" class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path class="check" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <h3 class="mt-6 font-display text-3xl font-bold">{{ t('contact.success.title') }}</h3>
              <p class="mx-auto mt-3 max-w-xs text-muted">{{ t('contact.success.desc') }}</p>
              <button
                type="button"
                class="mt-8 rounded-full border border-text/20 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-accent2 hover:text-accent2"
                @click="again"
              >
                {{ t('contact.success.again') }}
              </button>
            </div>
          </div>

          <!-- Forma -->
          <form v-else key="form" class="space-y-4 rounded-3xl border border-text/10 bg-surface/60 p-5 md:p-8" novalidate @submit.prevent="submit">
            <div>
              <div class="relative">
                <input
                  id="c-name" v-model="f.name" type="text" placeholder=" " autocomplete="name" maxlength="80"
                  :class="[field, show('name') ? 'border-accent' : 'border-text/15']"
                  :aria-invalid="!!show('name')" aria-describedby="e-name" @blur="touched.name = true"
                >
                <label for="c-name" :class="label">{{ t('contact.form.name') }}</label>
              </div>
              <p id="e-name" class="mt-1.5 min-h-[1.25rem] px-1 text-sm text-accent">{{ show('name') }}</p>
            </div>

            <div>
              <div class="relative">
                <input
                  id="c-contact" v-model="f.contact" type="text" placeholder=" " autocomplete="off" maxlength="120"
                  :class="[field, show('contact') ? 'border-accent' : 'border-text/15']"
                  :aria-invalid="!!show('contact')" aria-describedby="e-contact" @blur="touched.contact = true"
                >
                <label for="c-contact" :class="label">{{ t('contact.form.contact') }}</label>
              </div>
              <p id="e-contact" class="mt-1.5 min-h-[1.25rem] px-1 text-sm text-accent">{{ show('contact') }}</p>
            </div>

            <div>
              <div class="relative">
                <textarea
                  id="c-message" v-model="f.message" rows="5" placeholder=" " maxlength="2000"
                  :class="[field, 'resize-none', show('message') ? 'border-accent' : 'border-text/15']"
                  :aria-invalid="!!show('message')" aria-describedby="e-message" @blur="touched.message = true"
                />
                <label for="c-message" :class="label">{{ t('contact.form.message') }}</label>
              </div>
              <div class="mt-1.5 flex justify-between gap-4 px-1 text-sm">
                <p id="e-message" class="min-h-[1.25rem] text-accent">{{ show('message') }}</p>
                <span class="text-muted">{{ f.message.length }}/2000</span>
              </div>
            </div>

            <!-- Spam tuzog'i: odam ko'rmaydi -->
            <input v-model="f.website" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px] h-0 w-0 opacity-0">

            <p v-if="status === 'error'" class="rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm" role="alert">
              {{ errorMsg }}
            </p>

            <button
              type="submit"
              :disabled="status === 'sending'"
              class="flex w-full items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 text-base font-semibold text-onaccent transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30 disabled:translate-y-0 disabled:opacity-70 disabled:shadow-none"
            >
              <svg v-if="status === 'sending'" class="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" opacity=".25" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
              </svg>
              {{ status === 'sending' ? t('contact.form.sending') : t('contact.form.send') }}
            </button>
          </form>
        </Transition>
      </div>
    </div>
  </section>
</template>
