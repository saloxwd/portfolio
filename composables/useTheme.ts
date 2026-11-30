export const useTheme = () => {
  const theme = useState<'light' | 'dark'>('theme', () => 'dark')

  onMounted(() => {
    theme.value = (document.documentElement.dataset.theme as 'light' | 'dark') || 'dark'
  })

  const toggle = () => {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theme-anim')
    root.dataset.theme = next
    theme.value = next
    try { localStorage.setItem('theme', next) } catch (e) {}
    setTimeout(() => root.classList.remove('theme-anim'), 500)
  }

  return { theme, toggle }
}
