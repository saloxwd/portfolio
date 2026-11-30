<script setup lang="ts">
import { site } from '~/config/site'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-text/10 px-5 py-8">
    <p class="mx-auto max-w-6xl text-sm text-muted">
      © {{ year }} {{ site.name }} · <span class="font-logo">{{ site.logo }}<span class="text-accent">.</span></span>
    </p>
  </footer>
</template>
