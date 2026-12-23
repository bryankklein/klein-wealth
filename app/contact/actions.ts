'use server'

import {Resend} from 'resend'
import {spamReason} from './spam-rules'

const resend = new Resend(process.env.RESEND_API_KEY)

const INBOX = 'bryan@klein-wealth.com'
const FROM = 'Klein Wealth Management <contact@klein-wealth.com>'

export type ContactFormState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<
    Record<'name' | 'email' | 'topic' | 'message', string>
  >
  /** What the visitor typed, sent back after a problem so the form keeps it. */
  values?: Record<'name' | 'email' | 'phone' | 'topic' | 'message', string>
}

export async function submitContactForm(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot — if a bot filled this hidden field, pretend success and drop the submission.
  const honeypot = formData.get('company')
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return {status: 'success', message: "Thanks — we'll be in touch soon."}
  }

  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const topic = String(formData.get('topic') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const values = {name, email, phone, topic, message}

  const errors: NonNullable<ContactFormState['errors']> = {}
  if (!name) errors.name = 'Required'
  if (!email) errors.email = 'Required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Enter a valid email address'
  if (!topic) errors.topic = 'Please choose a topic'
  if (!message) errors.message = 'Required'

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      errors,
      values,
      message: 'Please correct the highlighted fields.',
    }
  }

  // Spam rules (see spam-rules.ts) — drop silently, but log why.
  const reason = spamReason({
    name,
    email,
    phone,
    message,
    loadedAt: String(formData.get('loaded_at') ?? ''),
    now: Date.now(),
  })
  if (reason) {
    console.log(`[contact-spam] dropped: ${reason} | email=${email} | name=${name}`)
    return {status: 'success', message: "Thanks — we'll be in touch soon."}
  }

  try {
    const result = await resend.emails.send({
      from: FROM,
      to: INBOX,
      replyTo: email,
      subject: `Contact form — ${topic} — ${name}`,
      html: buildEmailHtml({name, email, phone, topic, message}),
    })

    if (result.error) {
      console.error('Resend error:', result.error)
      return {
        status: 'error',
        values,
        message: `Something went wrong sending your message. Please email ${INBOX} directly.`,
      }
    }

    return {status: 'success', message: "Thanks — we'll be in touch soon."}
  } catch (e) {
    console.error('Contact form error:', e)
    return {
      status: 'error',
      values,
      message: `Something went wrong sending your message. Please email ${INBOX} directly.`,
    }
  }
}

function buildEmailHtml({
  name,
  email,
  phone,
  topic,
  message,
}: {
  name: string
  email: string
  phone: string
  topic: string
  message: string
}) {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; color: #222;">
      <h2 style="font-weight: 400; margin-bottom: 16px;">New contact form submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> <a href="mailto:${escapeAttr(email)}">${escapeHtml(email)}</a></p>
      ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
      <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeAttr(s: string) {
  return escapeHtml(s)
}
