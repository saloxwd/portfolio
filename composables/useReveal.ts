// Bo'lim ko'ringanda ichidagi `.reveal` elementlarini silliq paydo qiladi
export const useReveal = () => {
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
      { threshold: 0.15 }
    )
    io.observe(el)
    onBeforeUnmount(() => io.disconnect())
  })

  return { section, armed, visible }
}
