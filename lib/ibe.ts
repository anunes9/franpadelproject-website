import { IBESession } from './constants'
import { t } from './i18n'

const intlLocale = (locale: string) => (locale === 'pt' ? 'pt-PT' : 'en-GB')

/**
 * Human-readable dates for an IBE session.
 * Exact dates → "12–15 April 2027"; month only → "April 2027 · Dates TBA".
 */
export function formatSessionDates(locale: string, session: IBESession): string {
  if (session.datesConfirmed) {
    const fmt = new Intl.DateTimeFormat(intlLocale(locale), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    })
    return fmt.formatRange(new Date(session.startDate), new Date(session.endDate))
  }

  const month = new Intl.DateTimeFormat(intlLocale(locale), {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${session.startDate.slice(0, 7)}-01`))

  return `${month.charAt(0).toUpperCase()}${month.slice(1)} · ${t(locale, 'ibe-2027', 'dates-tba')}`
}

export function formatPrice(locale: string, value: number): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(value)
}
