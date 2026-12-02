import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'
import { escapeHtml } from '@/lib/escapeHtml'

const resend = new Resend(process.env.RESEND_API_KEY)

const FORMATS: Record<string, string> = { '3d': 'IBE · 3 days', '4d': 'IBE · 4 days' }
const LEVELS = ['beginner', 'intermediate', 'advanced', 'competition']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LEN = 2000

const str = (value: unknown) => (typeof value === 'string' ? value.trim().slice(0, MAX_LEN) : '')

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = str(body.name)
    const email = str(body.email)
    const phone = str(body.phone)
    const format = str(body.format)
    const level = str(body.level)
    const group = str(body.group)
    const message = str(body.message)
    const locale = str(body.locale) === 'en' ? 'en' : 'pt'

    if (!name || !email || !phone || !format || !level || body.consent !== true) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 })
    }
    if (!FORMATS[format] || !LEVELS.includes(level)) {
      return NextResponse.json({ error: 'Invalid format or level' }, { status: 400 })
    }

    const rows: [string, string][] = [
      ['Format', FORMATS[format]],
      ['Name', name],
      ['Email', email],
      ['Phone', phone],
      ['Playing level', level],
      ['Group / club', group || '—'],
      ['Language', locale.toUpperCase()],
      ['Message', message || '—'],
    ]

    const { data, error } = await resend.emails.send({
      from: 'IBE Registration <contact@franpadelproject.com>',
      to: ['fran@franpadelproject.com'],
      replyTo: email,
      subject: `IBE 2027 registration – ${FORMATS[format]} – ${name.replace(/[\r\n]+/g, ' ')}`,
      html: `
        <h2>New IBE 2027 registration</h2>
        <table cellpadding="6" style="border-collapse:collapse">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="font-weight:bold;vertical-align:top">${label}</td><td>${escapeHtml(value).replace(/\n/g, '<br>')}</td></tr>`
            )
            .join('')}
        </table>
      `,
      text: ['New IBE 2027 registration', '', ...rows.map(([label, value]) => `${label}: ${value}`)].join('\n'),
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Failed to send registration' }, { status: 500 })
    }

    return NextResponse.json({ message: 'Registration sent', id: data?.id }, { status: 200 })
  } catch (error) {
    console.error('IBE registration error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
