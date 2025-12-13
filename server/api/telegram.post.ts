// In-memory rate limiting map
const lastRequestTime = new Map<string, number>()

export default defineEventHandler(async (event) => {
  // 1. Rate limiting (1 request per 2 seconds per IP)
  const ip = getHeader(event, 'x-forwarded-for') ||
             getHeader(event, 'x-real-ip') ||
             'unknown'
  const now = Date.now()

  const lastTime = lastRequestTime.get(ip)
  if (lastTime && now - lastTime < 2000) {
    throw createError({
      statusCode: 429,
      message: 'Too many requests. Please wait.'
    })
  }
  lastRequestTime.set(ip, now)

  // Clean up old entries periodically (keep map from growing indefinitely)
  if (lastRequestTime.size > 1000) {
    const threshold = now - 60000 // 1 minute
    for (const [key, time] of lastRequestTime.entries()) {
      if (time < threshold) {
        lastRequestTime.delete(key)
      }
    }
  }

  // 2. Parse and validate body
  const body = await readBody(event)
  const { event: eventType, promoCode } = body

  // Validate event type
  if (!eventType || !['win', 'lose'].includes(eventType)) {
    throw createError({
      statusCode: 400,
      message: 'Invalid event type. Must be "win" or "lose".'
    })
  }

  // Validate promoCode for win events
  if (eventType === 'win') {
    if (!promoCode || typeof promoCode !== 'string' || !/^\d{5}$/.test(promoCode)) {
      throw createError({
        statusCode: 400,
        message: 'Invalid promoCode. Must be exactly 5 digits.'
      })
    }
  }

  // 3. Compose message
  const text = eventType === 'win'
    ? `🎉 Победа! Промокод выдан: ${promoCode}`
    : '😔 Проигрыш'

  // 4. Get config from environment
  const config = useRuntimeConfig()
  const token = config.telegramBotToken
  const chatId = config.telegramChatId

  if (!token || !chatId) {
    console.error('Missing Telegram credentials in environment variables')
    throw createError({
      statusCode: 500,
      message: 'Server configuration error'
    })
  }

  // 5. Send message to Telegram
  const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`

  try {
    await $fetch(telegramUrl, {
      method: 'POST',
      body: {
        chat_id: chatId,
        text,
        parse_mode: 'HTML'
      }
    })

    return { ok: true }
  } catch (error: any) {
    console.error('Failed to send Telegram message:', error?.message || error)
    throw createError({
      statusCode: 500,
      message: 'Failed to send notification'
    })
  }
})

