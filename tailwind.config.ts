import type { Config } from 'tailwindcss'

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`

export default <Partial<Config>>{
  content: [],
  theme: {
    extend: {
      colors: {
        bg: c('bg'),
        surface: c('surface'),
        text: c('text'),
        muted: c('muted'),
        accent: c('accent'),
        accent2: c('accent2'),
        onaccent: c('on-accent')
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Syne', '"Plus Jakarta Sans"', 'sans-serif'],
        logo: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      }
    }
  }
}
