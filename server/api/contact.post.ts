// Aloqa formasi: xabarni Telegram botga va/yoki emailga yuboradi.
// Kalitlar .env faylida turadi (NUXT_TELEGRAM_BOT_TOKEN va h.k.) — ochiq kodga tushmaydi.

const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 3

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default defineEventHandler(async (event) => {
  const body = (await readBody(event).catch(() => ({}))) ?? {}

  // Spamdan himoya: yashirin maydon to'ldirilgan yoki forma juda tez yuborilgan bo'lsa, jimgina "muvaffaqiyat" qaytaramiz
  if (clean(body.website, 50) || (Number(body.elapsed) || 0) < 1500) return { ok: true }

  const name = clean(body.name, 80)
  const contact = clean(body.contact, 120)
  const message = clean(body.message, 2000)
  const locale = ['uz', 'en', 'ru'].includes(body.locale) ? body.locale : 'uz'

  if (name.length < 2 || contact.length < 3 || message.length < 10) {
    throw createError({ statusCode: 400, statusMessage: 'invalid' })
  }

  // Tezlikni cheklash (bir IP dan 10 daqiqada 3 ta xabar)
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_HITS) throw createError({ statusCode: 429, statusMessage: 'rate_limited' })
  hits.set(ip, [...recent, now])

  const cfg = useRuntimeConfig(event)
  const jobs: Promise<unknown>[] = []

  if (cfg.telegramBotToken && cfg.telegramChatId) {
    const text =
      `📩 <b>Portfolio: yangi xabar</b>\n\n` +
      `👤 <b>Ism:</b> ${esc(name)}\n` +
      `📞 <b>Aloqa:</b> ${esc(contact)}\n` +
      `🌐 <b>Til:</b> ${locale}\n\n` +
      `💬 ${esc(message)}`
    jobs.push(
      $fetch(`https://api.telegram.org/bot${cfg.telegramBotToken}/sendMessage`, {
        method: 'POST',
        body: { chat_id: cfg.telegramChatId, text, parse_mode: 'HTML', disable_web_page_preview: true },
        timeout: 8000
      })
    )
  }

  if (cfg.resendApiKey && cfg.contactEmailTo) {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
    jobs.push(
      $fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${cfg.resendApiKey}` },
        body: {
          from: 'Portfolio <onboarding@resend.dev>',
          to: [cfg.contactEmailTo],
          subject: `Portfolio: ${name}`,
          text: `Ism: ${name}\nAloqa: ${contact}\nTil: ${locale}\n\n${message}`,
          ...(looksLikeEmail ? { reply_to: contact } : {})
        },
        timeout: 8000
      })
    )
  }

  // Hech qaysi kanal sozlanmagan
  if (!jobs.length) {
    if (import.meta.dev) {
      console.log('\n[contact] Kalitlar hali sozlanmagan — xabar faqat konsolda:\n', { name, contact, locale, message }, '\n')
      return { ok: true, dev: true }
    }
    throw createError({ statusCode: 503, statusMessage: 'not_configured' })
  }

  const results = await Promise.allSettled(jobs)
  results.forEach((r) => {
    // Xatoda URL (ichida token bor) logga tushmasligi uchun faqat status yoziladi
    if (r.status === 'rejected') console.error('[contact] yuborilmadi:', (r.reason as any)?.statusCode ?? 'xato')
  })
  if (!results.some((r) => r.status === 'fulfilled')) {
    throw createError({ statusCode: 502, statusMessage: 'delivery_failed' })
  }
  return { ok: true }
})
