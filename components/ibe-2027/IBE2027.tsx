import Image from 'next/image'
import { ArrowRight, Calendar, ChevronRight, Globe, Instagram, Mail, MapPin } from 'lucide-react'
import { t } from '@/lib/i18n'
import { formatSessionDates } from '@/lib/ibe'
import {
  IBE_2027_ASSISTANT_COACHES,
  IBE_2027_HEAD_COACHES,
  IBE_2027_HISTORIC_FIGURES,
  IBE_2027_FORMATS,
  IBE_EDITIONS,
  IBECoach,
} from '@/lib/constants'
import IBERegistrationForm from './IBERegistrationForm'

const EDITION = IBE_EDITIONS['2027']
const ASSETS = '/assets/ibe-2027'

interface Props {
  locale: string
}

// Sections alternate between dark (navy) and light (white / off-white) backgrounds
const DARK = 'bg-[#0a1e33] text-white'
const LIGHT = 'bg-white text-fran-navy'
const LIGHT_ALT = 'bg-[#f4f6f6] text-fran-navy'

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className='flex items-center gap-3 mb-4'>
      <div className={`w-8 h-px ${light ? 'bg-green-600' : 'bg-fran-teal'}`} />
      <span
        className={`text-xs font-mono font-bold tracking-widest uppercase ${light ? 'text-green-600' : 'text-fran-teal'}`}
      >
        {children}
      </span>
    </div>
  )
}

function SectionTitle({
  children,
  className = '',
  light = false,
}: {
  children: React.ReactNode
  className?: string
  light?: boolean
}) {
  return (
    <h2
      className={`font-display font-black ${light ? 'text-fran-navy' : 'text-white'} uppercase tracking-tighter leading-tight mb-12 md:mb-16 ibe-reveal ${className}`}
      style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)' }}
    >
      {children}
    </h2>
  )
}

function CoachCard({ coach, locale, showBullets }: { coach: IBECoach; locale: string; showBullets: boolean }) {
  return (
    <article className='relative aspect-[3/4] overflow-hidden bg-fran-navy group ibe-reveal'>
      <Image
        src={coach.image}
        alt={coach.name}
        fill
        sizes='(min-width: 768px) 33vw, 100vw'
        className={`object-cover ${showBullets ? 'object-center' : 'object-top'} group-hover:scale-105 transition-transform duration-700`}
      />
      <div className='absolute inset-0 bg-gradient-to-t from-[#0a1e33] via-[#0a1e33]/70 via-40% to-transparent' />
      <div className='absolute inset-x-0 bottom-0 p-6 md:p-7'>
        <h3 className='font-display font-black text-xl md:text-2xl text-white leading-tight'>{coach.name}</h3>
        <p className='text-fran-teal text-sm mt-1'>{t(locale, 'ibe-2027', `${coach.id}-role`)}</p>
        {showBullets && coach.bullets > 0 && (
          <ul className='mt-4 space-y-1.5 text-white/75 text-sm leading-snug'>
            {Array.from({ length: coach.bullets }, (_, i) => (
              <li key={i} className='flex gap-2'>
                <span className='mt-2 w-1 h-1 shrink-0 bg-fran-teal' aria-hidden />
                {t(locale, 'ibe-2027', `${coach.id}-bullet-${i + 1}`)}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className='absolute bottom-0 left-0 h-0.5 w-0 bg-fran-teal group-hover:w-full transition-all duration-500' />
    </article>
  )
}

export default function IBE2027({ locale }: Props) {
  const tr = (key: string) => t(locale, 'ibe-2027', key)
  const dates = formatSessionDates(locale, EDITION.sessions[0])

  const numbers = [
    { value: tr('num-days-value'), label: tr('num-days') },
    { value: '8–16', label: tr('num-players') },
    { value: '3h', label: tr('num-padel') },
    { value: '1', label: tr('num-talk') },
    { value: '2h', label: tr('num-physical') },
  ]

  const steps = [1, 2, 3].map((n) => ({
    n,
    title: tr(`step-${n}-title`),
    desc: tr(`step-${n}-desc`),
  }))

  return (
    <div className='min-h-screen overflow-x-hidden' style={{ background: '#0a1e33' }}>
      {/* ── HERO ── */}
      <section className='relative overflow-hidden'>
        <div className='absolute inset-0 grid-bg opacity-60' />
        <div
          className='absolute inset-0'
          style={{
            background: 'radial-gradient(ellipse 70% 70% at 75% 40%, rgba(104,191,163,0.12) 0%, transparent 70%)',
          }}
        />
        <div
          className='absolute inset-0 flex items-center justify-end pointer-events-none select-none overflow-hidden'
          aria-hidden
        >
          <span
            className='font-display font-black leading-none'
            style={{
              fontSize: '30vw',
              color: 'transparent',
              WebkitTextStroke: '1px rgba(104,191,163,0.08)',
              letterSpacing: '-0.05em',
            }}
          >
            2027
          </span>
        </div>

        <div className='relative z-10 container max-w-7xl mx-auto px-6 pt-28 md:pt-36 pb-16 md:pb-24'>
          <div className='grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 items-center'>
            <div>
              <p className='text-fran-teal text-sm font-bold tracking-[0.25em] uppercase mb-6'>{tr('kicker')}</p>

              <div className='flex flex-wrap items-center gap-3 mb-8'>
                <span className='flex items-center gap-2 text-fran-teal border border-fran-teal/30 px-4 py-1.5 text-xs font-mono tracking-widest uppercase bg-fran-teal/5'>
                  <Globe className='w-3 h-3' />
                  {tr('edition-badge')}
                </span>
                <span className='flex items-center gap-2 text-white/60 border border-white/10 px-4 py-1.5 text-xs font-mono tracking-widest uppercase'>
                  <Calendar className='w-3 h-3' />
                  {dates}
                </span>
                <span className='flex items-center gap-2 text-white/60 border border-white/10 px-4 py-1.5 text-xs font-mono tracking-widest uppercase'>
                  <MapPin className='w-3 h-3' />
                  {EDITION.venue.name} · {EDITION.venue.locality}
                </span>
              </div>

              <h1
                className='font-display font-black leading-none tracking-tighter mb-6'
                style={{ fontSize: 'clamp(2.75rem, 6vw, 6rem)' }}
              >
                <span className='block'>
                  <span className='text-white'>IBE</span>
                  <span className='text-fran-teal'>RIAN</span>
                </span>
                <span className='block text-fran-teal'>PADEL</span>
                <span className='block' style={{ color: 'transparent', WebkitTextStroke: '2px white' }}>
                  EXPERIENCE
                </span>
              </h1>

              <p className='text-white/70 text-lg md:text-xl leading-relaxed border-l-2 border-fran-teal/40 pl-6 max-w-xl'>
                {tr('tagline')}
              </p>

              <div className='flex flex-wrap gap-4 mt-10'>
                <a
                  href='#register'
                  className='group inline-flex items-center gap-3 bg-fran-teal text-fran-navy px-7 py-3.5 font-bold uppercase tracking-wider text-sm hover:bg-white transition-colors clip-corner-br'
                >
                  {tr('cta-register')}
                  <ChevronRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                </a>
                <a
                  href='#formats'
                  className='inline-flex items-center gap-3 border border-white/20 text-white px-7 py-3.5 font-bold uppercase tracking-wider text-sm hover:bg-white/5 transition-colors'
                >
                  {tr('cta-formats')}
                </a>
              </div>

              <div className='mt-12'>
                <p className='text-white/40 text-xs font-mono tracking-widest uppercase mb-4'>
                  {tr('in-partnership')}
                </p>
                <div className='flex items-center gap-6'>
                  <Image
                    src={`${ASSETS}/logo-fran-padel-project.png`}
                    alt='FRAN Padel Project'
                    width={1099}
                    height={312}
                    className='h-8 md:h-10 w-auto'
                  />
                  <div className='w-px h-12 bg-white/20' aria-hidden />
                  <Image
                    src={`${ASSETS}/logo-legend-padel-academy.png`}
                    alt='Legend Padel Academy'
                    width={730}
                    height={642}
                    className='h-16 md:h-20 w-auto'
                  />
                </div>
              </div>
            </div>

            <div className='relative hidden sm:block'>
              <div className='absolute inset-x-8 bottom-0 top-1/4 bg-fran-teal/10 blur-3xl rounded-full' aria-hidden />
              <Image
                src={`${ASSETS}/hero-padel-smash.png`}
                alt=''
                width={1200}
                height={1142}
                priority
                sizes='(min-width: 1024px) 45vw, 80vw'
                className='relative w-full h-auto max-w-md lg:max-w-none mx-auto'
              />
            </div>
          </div>
        </div>
        <div className='absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#0a1e33] to-transparent' />
      </section>

      {/* ── ABOUT ── */}
      <section id='about' className={`py-20 md:py-28 ${LIGHT}`}>
        <div className='container max-w-7xl mx-auto px-6 ibe-reveal'>
          <SectionLabel light>{tr('about-tag')}</SectionLabel>
          <h2
            className='font-display font-black leading-tight tracking-tighter mb-10 text-fran-navy'
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
          >
            {tr('about-title-1')}
            <br />
            <span className='text-green-600'>{tr('about-title-2')}</span>
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 text-fran-navy/70 leading-relaxed text-base md:text-lg'>
            <p>{tr('about-p1')}</p>
            <p>{tr('about-p2')}</p>
          </div>
        </div>
      </section>

      {/* ── NUMBERS ── */}
      <section id='numbers' className={`py-20 md:py-28 ${DARK}`}>
        <div className='container max-w-7xl mx-auto px-6'>
          <SectionLabel>{tr('numbers-tag')}</SectionLabel>
          <SectionTitle>{tr('numbers-title')}</SectionTitle>
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10'>
            {numbers.map((n, i) => (
              <div
                key={i}
                className='border-l-2 border-fran-teal pl-5 py-2 ibe-reveal'
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <p
                  className='font-display font-black text-fran-teal leading-none mb-3 whitespace-nowrap'
                  style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
                >
                  {n.value}
                </p>
                <p className='text-white/70 text-sm md:text-base leading-snug'>{n.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HISTORY ── */}
      <section id='history' className={`py-20 md:py-28 ${LIGHT}`}>
        <div className='container max-w-7xl mx-auto px-6'>
          <SectionLabel light>{tr('history-tag')}</SectionLabel>
          <SectionTitle light>{tr('history-title')}</SectionTitle>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 border-t-2 border-fran-teal pt-10'>
            {IBE_2027_HISTORIC_FIGURES.map((f) => (
              <div key={f.id} className='ibe-reveal'>
                <p className='text-green-600 text-xs font-mono font-bold tracking-widest uppercase mb-3'>
                  {tr(`${f.id}-label`)}
                </p>
                <h3 className='font-display font-black text-xl md:text-2xl text-fran-navy leading-tight mb-4'>{f.name}</h3>
                <p className='text-fran-navy/70 text-sm md:text-base leading-relaxed'>{tr(`${f.id}-desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY ── */}
      <section id='methodology' className={`py-20 md:py-28 ${LIGHT_ALT}`}>
        <div className='container max-w-7xl mx-auto px-6'>
          <SectionLabel light>{tr('method-tag')}</SectionLabel>
          <SectionTitle light>{tr('method-title')}</SectionTitle>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6'>
            {steps.map((s, i) => (
              <div
                key={s.n}
                className='relative bg-white p-8 md:p-10 border-t-4 border-fran-teal shadow-sm ibe-reveal'
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div
                  className='absolute top-6 right-8 font-display font-black leading-none select-none'
                  style={{ color: 'rgba(15,38,64,0.05)', fontSize: '6rem' }}
                  aria-hidden
                >
                  {String(s.n).padStart(2, '0')}
                </div>
                <p className='text-green-600 text-xs font-mono font-bold tracking-widest uppercase mb-4'>
                  {tr('step')} {s.n}
                </p>
                <h3 className='font-display font-black text-xl md:text-2xl text-fran-navy leading-tight mb-3'>{s.title}</h3>
                <p className='text-fran-navy/70 text-sm md:text-base leading-relaxed'>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section className='py-20 md:py-28 bg-fran-teal text-fran-navy'>
        <div className='container max-w-5xl mx-auto px-6 ibe-reveal'>
          <blockquote
            className='font-display font-black leading-tight tracking-tight mb-8'
            style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.5rem)' }}
          >
            “{tr('quote')}”
          </blockquote>
          <p className='font-bold text-sm md:text-base'>
            Francisco Freitas · <span className='font-medium'>{tr('quote-author-title')}</span>
          </p>
        </div>
      </section>

      {/* ── WHO LEADS ── */}
      <section id='who-leads' className={`py-20 md:py-28 ${DARK}`}>
        <div className='container max-w-7xl mx-auto px-6'>
          <div className='grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16 items-center'>
            <div className='relative max-w-md mx-auto lg:mx-0 w-full ibe-reveal'>
              <Image
                src={`${ASSETS}/francisco-freitas.png`}
                alt='Francisco Freitas'
                width={457}
                height={521}
                sizes='(min-width: 1024px) 40vw, 90vw'
                className='w-full h-auto'
              />
            </div>
            <div className='ibe-reveal'>
              <SectionLabel>{tr('lead-tag')}</SectionLabel>
              <h2
                className='font-display font-black text-white tracking-tighter leading-none mb-4'
                style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
              >
                Francisco Freitas
              </h2>
              <p className='text-white/60 text-base md:text-lg mb-8'>{tr('lead-role')}</p>
              <ul className='space-y-3'>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <li key={n} className='flex gap-3 text-white/80 text-sm md:text-base leading-relaxed'>
                    <span className='mt-2.5 w-1.5 h-1.5 shrink-0 bg-fran-teal' aria-hidden />
                    {tr(`lead-cred-${n}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── COACHES ── */}
      <section id='coaches' className={`py-20 md:py-28 ${LIGHT_ALT}`}>
        <div className='container max-w-7xl mx-auto px-6'>
          <div className='flex items-start justify-between gap-6'>
            <div>
              <SectionLabel light>{tr('coaches-tag')}</SectionLabel>
              <SectionTitle light>{tr('head-coaches')}</SectionTitle>
            </div>
            {/* The Legend logo is light-coloured, so it sits on a navy tile */}
            <div className='bg-fran-navy p-3 md:p-4 shrink-0'>
              <Image
                src={`${ASSETS}/logo-legend-padel-academy.png`}
                alt='Legend Padel Academy'
                width={730}
                height={642}
                className='h-12 md:h-16 w-auto'
              />
            </div>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6'>
            {IBE_2027_HEAD_COACHES.map((c) => (
              <CoachCard key={c.id} coach={c} locale={locale} showBullets={false} />
            ))}
          </div>

          <div className='mt-20 md:mt-28'>
            <SectionLabel light>{tr('coaches-tag')}</SectionLabel>
            <SectionTitle light>{tr('assistant-coaches')}</SectionTitle>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6'>
              {IBE_2027_ASSISTANT_COACHES.map((c) => (
                <CoachCard key={c.id} coach={c} locale={locale} showBullets />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FORMATS (prices are sent after registration) ── */}
      <section id='formats' className={`py-20 md:py-28 scroll-mt-20 ${LIGHT}`}>
        <div className='container max-w-7xl mx-auto px-6'>
          <SectionLabel light>{tr('formats-tag')}</SectionLabel>
          <SectionTitle light>{tr('formats-title')}</SectionTitle>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
            {IBE_2027_FORMATS.map((f) => (
              <div key={f.format} className='bg-fran-navy p-8 md:p-10 flex flex-col border-t-4 border-fran-teal ibe-reveal'>
                <h3 className='font-display font-black text-3xl md:text-4xl text-white mb-6'>
                  {tr(`format-${f.format}`)}
                </h3>
                <ul className='space-y-3 text-white/80 text-base md:text-lg mb-8'>
                  {[
                    `${f.padelSessions} ${tr('padel-sessions')}`,
                    `${f.physicalSessions} ${tr(f.physicalSessions === 1 ? 'physical-session' : 'physical-sessions')}`,
                    `${f.talks} ${tr('talk')}`,
                  ].map((item) => (
                    <li key={item} className='flex gap-3'>
                      <span className='mt-2.5 w-1.5 h-1.5 shrink-0 bg-fran-teal' aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={`#register-${f.format}`}
                  className='group mt-auto inline-flex items-center gap-2 self-start text-fran-teal font-bold uppercase tracking-wider text-xs hover:text-white transition-colors'
                >
                  {tr('choose-format')}
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                </a>
              </div>
            ))}
          </div>

          <div className='mt-6 bg-[#f4f6f6] border-l-4 border-fran-teal p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 ibe-reveal'>
            <div>
              <h3 className='font-display font-black text-xl md:text-2xl text-fran-navy mb-2'>
                {tr('prices-callout-title')}
              </h3>
              <p className='text-fran-navy/70 text-sm md:text-base max-w-2xl'>{tr('prices-callout-desc')}</p>
            </div>
            <a
              href='#register'
              className='group inline-flex items-center gap-3 shrink-0 bg-fran-navy text-white px-7 py-3.5 font-bold uppercase tracking-wider text-sm hover:bg-fran-teal hover:text-fran-navy transition-colors clip-corner-br'
            >
              {tr('prices-callout-cta')}
              <ChevronRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
            </a>
          </div>
        </div>
      </section>

      {/* ── REGISTRATION ── */}
      <section id='register' className={`py-20 md:py-28 scroll-mt-20 ${LIGHT_ALT}`}>
        {/* The navbar's "Book now" button targets #contact on every page */}
        <span id='contact' className='block relative -top-20' aria-hidden />
        <div className='container max-w-7xl mx-auto px-6'>
          <SectionLabel light>{tr('register-tag')}</SectionLabel>
          <SectionTitle light className='!mb-4'>
            {tr('register-title')}
          </SectionTitle>
          <p className='text-fran-navy/70 text-base md:text-lg mb-12 max-w-2xl'>{tr('register-intro')}</p>

          <div className='grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6'>
            <IBERegistrationForm locale={locale} />

            <aside className='bg-fran-navy text-white p-7 md:p-8 border-t-4 border-fran-teal flex flex-col'>
              <p className='text-fran-teal text-xs font-bold tracking-widest uppercase mb-6'>{tr('students-tag')}</p>
              <h3 className='font-display font-black text-2xl md:text-3xl leading-tight mb-4'>
                {tr('students-title')}
              </h3>
              <p className='text-white/70 text-sm md:text-base mb-8'>{tr('students-desc')}</p>
              <a
                href='mailto:fran@franpadelproject.com'
                className='mt-auto inline-flex items-center gap-2 font-bold break-all hover:underline'
              >
                <Mail className='w-4 h-4 shrink-0' />
                fran@franpadelproject.com
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* ── PREVIOUS EDITION ── */}
      <section className={`py-16 md:py-20 ${DARK}`}>
        <div className='container max-w-7xl mx-auto px-6'>
          <a
            href={IBE_EDITIONS['2026'].path}
            className='group flex flex-col md:flex-row md:items-center justify-between gap-6 border border-white/10 p-8 md:p-10 hover:border-fran-teal/40 hover:bg-white/[0.02] transition-colors'
          >
            <div>
              <p className='text-fran-teal text-xs font-mono tracking-widest uppercase mb-2'>{tr('prev-tag')}</p>
              <h2 className='font-display font-black text-3xl md:text-4xl text-white uppercase tracking-tighter mb-3'>
                {tr('prev-title')}
              </h2>
              <p className='text-white/60 max-w-2xl'>{tr('prev-desc')}</p>
            </div>
            <span className='inline-flex items-center gap-3 text-white font-bold uppercase tracking-wider text-sm shrink-0'>
              {tr('prev-cta')}
              <ArrowRight className='w-4 h-4 text-fran-teal group-hover:translate-x-1 transition-transform' />
            </span>
          </a>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className={`py-20 md:py-28 border-t border-white/5 relative overflow-hidden ${DARK}`}>
        <div className='absolute inset-0 grid-bg opacity-30' />
        <div className='relative z-10 container max-w-7xl mx-auto px-6 ibe-reveal'>
          <div className='flex items-center gap-6 mb-12'>
            <Image
              src={`${ASSETS}/logo-fran-padel-project.png`}
              alt='FRAN Padel Project'
              width={1099}
              height={312}
              className='h-8 md:h-10 w-auto'
            />
            <div className='w-px h-12 bg-white/20' aria-hidden />
            <Image
              src={`${ASSETS}/logo-legend-padel-academy.png`}
              alt='Legend Padel Academy'
              width={730}
              height={642}
              className='h-14 md:h-16 w-auto'
            />
          </div>
          <h2
            className='font-display font-black text-white tracking-tighter leading-none mb-6'
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            {tr('final-title-1')}
            <br />
            <span className='text-fran-teal'>{tr('final-title-2')}</span>
          </h2>
          <p className='text-white/60 text-base md:text-lg max-w-2xl mb-12'>{tr('final-desc')}</p>

          <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl'>
            <a href='mailto:fran@franpadelproject.com' className='group'>
              <p className='text-fran-teal text-xs font-mono tracking-widest uppercase mb-2 flex items-center gap-2'>
                <Mail className='w-3 h-3' /> {tr('email')}
              </p>
              <p className='text-white font-bold group-hover:underline break-all'>fran@franpadelproject.com</p>
            </a>
            <a
              href='https://www.instagram.com/franfreitas.padel/'
              target='_blank'
              rel='noopener noreferrer'
              className='group'
            >
              <p className='text-fran-teal text-xs font-mono tracking-widest uppercase mb-2 flex items-center gap-2'>
                <Instagram className='w-3 h-3' /> {tr('instagram')}
              </p>
              <p className='text-white font-bold group-hover:underline'>@franfreitas.padel</p>
            </a>
            <a href='#register' className='group'>
              <p className='text-fran-teal text-xs font-mono tracking-widest uppercase mb-2 flex items-center gap-2'>
                <Calendar className='w-3 h-3' /> {dates}
              </p>
              <p className='text-white font-bold group-hover:underline'>{tr('cta-register')} →</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
