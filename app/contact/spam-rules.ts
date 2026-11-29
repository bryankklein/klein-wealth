// Spam rules for the contact form.
//
// Anything that matches these rules is silently dropped: the sender sees the
// normal "Thanks" message, no email is sent, and the reason is logged to the
// Vercel logs (search for "[contact-spam]").
//
// To block a new spammer, add their email or domain to BLOCKED_SENDERS, or add
// a phrase from their message to BLOCKED_PHRASES. Everything is case-insensitive.

/** Email addresses or domains. A domain entry blocks every address at that domain. */
export const BLOCKED_SENDERS: string[] = [
  'talltower100@gmail.com',
  'viperagency.com',
]

/**
 * Words or phrases that only show up in sales pitches. Matched against the
 * name and message. Keep these specific — a phrase a real prospect might use
 * ("book a time", "quick call") does NOT belong here.
 */
export const BLOCKED_PHRASES: string[] = [
  'viperagency',
  'viper agency',
  'forbes, bloomberg',
  'financial advisory features',
  'guest post',
  'sponsored post',
  'backlink',
  'link building',
  'seo services',
  'seo agency',
  'search engine optimization',
  'first page of google',
  'rank higher on google',
  'lead generation',
  'qualified leads',
  'appointment setting',
  'web design services',
  'website redesign',
  'virtual assistant services',
]

/** Submissions faster than this (from page load) are treated as bots. */
export const MIN_FILL_TIME_MS = 3000

// Links: http(s)://, www., or a bare domain followed by a path (calendly.com/xyz).
// A bare domain on its own (e.g. "gmail.com" in "reach me at me@gmail.com") is allowed.
const LINK_PATTERN =
  /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|ly|me|biz|info|xyz|ai|app|link|site|online)\/\S/i

export type SpamCheckInput = {
  name: string
  email: string
  phone: string
  message: string
  /** Value of the hidden "loaded at" field (ms since epoch), as submitted. */
  loadedAt: string
  /** Current time in ms; passed in so the check is easy to test. */
  now: number
}

/** Returns a short reason if the submission is spam, otherwise null. */
export function spamReason(input: SpamCheckInput): string | null {
  const email = input.email.toLowerCase()
  for (const sender of BLOCKED_SENDERS) {
    const s = sender.toLowerCase()
    if (email === s || email.endsWith('@' + s)) return `blocked sender (${sender})`
  }

  const text = `${input.name}\n${input.phone}\n${input.message}`
  if (LINK_PATTERN.test(text)) return 'contains a link'

  const lower = text.toLowerCase()
  for (const phrase of BLOCKED_PHRASES) {
    if (lower.includes(phrase.toLowerCase())) return `blocked phrase ("${phrase}")`
  }

  const loadedAt = Number(input.loadedAt)
  if (!input.loadedAt || !Number.isFinite(loadedAt)) return 'missing load time'
  const elapsed = input.now - loadedAt
  if (elapsed < MIN_FILL_TIME_MS) return `submitted too fast (${elapsed} ms)`

  return null
}
