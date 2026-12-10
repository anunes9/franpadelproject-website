'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { t } from '@/lib/i18n'
import { IBE_2027_PRICING, IBEFormat } from '@/lib/constants'

const LEVELS = ['beginner', 'intermediate', 'advanced', 'competition'] as const

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  level: '',
  group: '',
  message: '',
  consent: false,
}

const inputClass =
  'w-full bg-gray-50 border border-gray-200 px-4 py-3 text-fran-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fran-teal focus:border-transparent'
const labelClass = 'block text-xs font-bold uppercase tracking-widest text-fran-navy/70 mb-2'

export default function IBERegistrationForm({ locale }: { locale: string }) {
  const tr = (key: string) => t(locale, 'ibe-2027', key)
  const ref = useRef<HTMLDivElement>(null)
  const [format, setFormat] = useState<IBEFormat>('4d')
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  // Pricing cards link to #register-3d / #register-4d: preselect the format and scroll here
  useEffect(() => {
    const applyHash = () => {
      const match = window.location.hash.match(/^#register-(3d|4d)$/)
      if (!match) return
      setFormat(match[1] as IBEFormat)
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [])

  const update = (field: keyof typeof EMPTY_FORM, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch('/api/ibe-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, format, locale }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      setForm(EMPTY_FORM)
    } catch {
      setStatus('error')
    }
  }

  return (
    <div ref={ref} className='bg-white p-6 md:p-10 scroll-mt-28 shadow-sm'>
      <form onSubmit={handleSubmit} className='space-y-6'>
        {status === 'success' && (
          <div role='status' className='bg-green-50 border border-green-200 text-green-800 px-4 py-3 flex items-center gap-2'>
            <CheckCircle size={20} className='shrink-0' />
            <span className='text-sm font-medium'>{tr('form-success')}</span>
          </div>
        )}
        {status === 'error' && (
          <div role='alert' className='bg-red-50 border border-red-200 text-red-800 px-4 py-3 flex items-center gap-2'>
            <AlertCircle size={20} className='shrink-0' />
            <span className='text-sm font-medium'>{tr('form-error')}</span>
          </div>
        )}

        <fieldset>
          <legend className={labelClass}>{tr('form-format')}</legend>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {IBE_2027_PRICING.map((p) => (
              <label
                key={p.format}
                className={`cursor-pointer border-2 px-4 py-3 transition-colors ${
                  format === p.format
                    ? 'border-fran-teal bg-fran-teal/10'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type='radio'
                  name='format'
                  value={p.format}
                  checked={format === p.format}
                  onChange={() => setFormat(p.format)}
                  className='sr-only'
                />
                <span className='block font-display font-black text-fran-navy text-lg'>
                  {tr(`format-${p.format}`)}
                </span>
                <span className='block text-xs text-fran-navy/60 mt-0.5'>
                  {p.padelSessions} {tr('padel-sessions')} · {p.physicalSessions}{' '}
                  {tr(p.physicalSessions === 1 ? 'physical-session' : 'physical-sessions')}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
          <div>
            <label htmlFor='ibe-name' className={labelClass}>
              {tr('form-name')} *
            </label>
            <input
              id='ibe-name'
              required
              autoComplete='name'
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder={tr('form-name-placeholder')}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor='ibe-email' className={labelClass}>
              {tr('form-email')} *
            </label>
            <input
              id='ibe-email'
              type='email'
              required
              autoComplete='email'
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder={tr('form-email-placeholder')}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor='ibe-phone' className={labelClass}>
              {tr('form-phone')} *
            </label>
            <input
              id='ibe-phone'
              type='tel'
              required
              autoComplete='tel'
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder={tr('form-phone-placeholder')}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor='ibe-level' className={labelClass}>
              {tr('form-level')} *
            </label>
            <select
              id='ibe-level'
              required
              value={form.level}
              onChange={(e) => update('level', e.target.value)}
              className={inputClass}
            >
              <option value='' disabled>
                {tr('form-level-placeholder')}
              </option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {tr(`level-${l}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor='ibe-group' className={labelClass}>
            {tr('form-group')}
          </label>
          <input
            id='ibe-group'
            value={form.group}
            onChange={(e) => update('group', e.target.value)}
            placeholder={tr('form-group-placeholder')}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor='ibe-message' className={labelClass}>
            {tr('form-message')}
          </label>
          <textarea
            id='ibe-message'
            rows={4}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder={tr('form-message-placeholder')}
            className={`${inputClass} resize-none`}
          />
        </div>

        <label className='flex items-start gap-3 text-sm text-fran-navy/80 cursor-pointer'>
          <input
            type='checkbox'
            required
            checked={form.consent}
            onChange={(e) => update('consent', e.target.checked)}
            className='mt-1 h-4 w-4 accent-fran-teal shrink-0'
          />
          <span>
            {tr('form-consent')}{' '}
            <a href='/privacy-policy' target='_blank' className='underline font-semibold'>
              {tr('privacy-policy')}
            </a>
            .
          </span>
        </label>

        <button
          type='submit'
          disabled={status === 'submitting'}
          className='w-full bg-fran-navy text-white font-bold py-4 uppercase tracking-wider hover:bg-fran-teal hover:text-fran-navy transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
        >
          {status === 'submitting' ? tr('form-submitting') : tr('form-submit')}
        </button>
      </form>
    </div>
  )
}
