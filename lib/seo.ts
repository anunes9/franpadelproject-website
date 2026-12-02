import { Metadata } from 'next'
import { IBE_EDITIONS, IBE_2027_PRICING } from './constants'

export const SITE_URL = 'https://franpadelproject.com'
const INSTAGRAM_URL = 'https://www.instagram.com/franfreitas.padel'

// Base metadata configuration
const baseMetadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  verification: {
    google: '34Zef2hewb5cSa273VzlsqI_UeGCMUY5fBIJyKEtRfg',
  },
}

// Open Graph default configuration
const openGraphDefaults = {
  type: 'website',
  siteName: 'Fran Padel Project',
  images: [
    {
      url: '/assets/fran-logo.png',
      width: 1099,
      height: 312,
      alt: 'Fran Padel Project',
    },
  ],
}

// Twitter Card default configuration
const twitterDefaults = {
  card: 'summary_large_image',
}

// Generate metadata for different pages
export function generateMetadata(
  locale: string,
  page: string,
  customData?: {
    title?: string
    description?: string
    keywords?: string
    image?: string
    url?: string
  }
): Metadata {
  const pageData = getPageData(locale, page, customData)

  return {
    ...baseMetadata,
    title: pageData.title,
    description: pageData.description,
    keywords: pageData.keywords.split(',').map((k: string) => k.trim()),
    alternates: {
      canonical: pageData.url,
    },
    openGraph: {
      ...openGraphDefaults,
      title: pageData.title,
      description: pageData.description,
      url: pageData.url,
      images: customData?.image
        ? [{ url: customData.image, width: 1200, height: 630, alt: pageData.title }]
        : openGraphDefaults.images,
    },
    twitter: {
      ...twitterDefaults,
      title: pageData.title,
      description: pageData.description,
      images: customData?.image || '/assets/fran-logo.png',
    },
  }
}

// Page-specific data
function getPageData(locale: string, page: string, customData?: any) {
  const pages = {
    home: {
      pt: {
        title: 'Fran Padel Project - Metodologia de Padel',
        description:
          'Melhore o seu padel com a metodologia Fran Padel Project. Treinos personalizados, clínicas e formação de jogadores profissionais.',
        keywords: 'padel, treino padel, metodologia padel, fran padel project, clínicas padel, formação padel',
        url: SITE_URL,
      },
      en: {
        title: 'Fran Padel Project - Padel Methodology',
        description:
          'Improve your padel with Fran Padel Project methodology. Personalized training, clinics and professional player development.',
        keywords: 'padel, padel training, padel methodology, fran padel project, padel clinics, padel coaching',
        url: SITE_URL,
      },
    },
    'ibe-2027': {
      pt: {
        title: 'Iberian Padel Experience 2027 | Inscrições | Fran Padel Project',
        description:
          'IBE 2027 em Madrid (Padel G24): 3 ou 4 dias de treino intensivo de padel com o FRAN Padel Project e a Legend Padel Academy. Grupos de 8 a 16 jogadores. Inscreva-se.',
        keywords:
          'iberian padel experience 2027, ibe 2027, treino padel madrid, legend padel academy, padel g24, fran padel project, clínica padel espanha',
        url: `${SITE_URL}/ibe-2027`,
      },
      en: {
        title: 'Iberian Padel Experience 2027 | Registration | Fran Padel Project',
        description:
          'IBE 2027 in Madrid (Padel G24): 3 or 4 days of intensive padel training with FRAN Padel Project and Legend Padel Academy. Groups of 8 to 16 players. Register now.',
        keywords:
          'iberian padel experience 2027, ibe 2027, padel training madrid, legend padel academy, padel g24, fran padel project, padel clinic spain',
        url: `${SITE_URL}/ibe-2027`,
      },
    },
    'ibe-2026': {
      pt: {
        title: 'IBE 2026 Recap · Edição Anterior | Fran Padel Project',
        description:
          'Revive a Iberian Padel Experience 2026 — duas sessões, em abril e setembro, de treino intensivo de padel em Madrid pelo Fran Padel Project e CEPAC.',
        keywords: 'iberian padel experience 2026, ibe padel, treino padel madrid, fran padel project, evento padel espanha',
        url: `${SITE_URL}/ibe-2026`,
      },
      en: {
        title: 'IBE 2026 Recap · Previous Edition | Fran Padel Project',
        description:
          'Recap the Iberian Padel Experience 2026 — two sessions, in April and September, of intensive padel training in Madrid by Fran Padel Project and CEPAC.',
        keywords: 'iberian padel experience 2026, ibe padel, padel training madrid, fran padel project, padel event spain',
        url: `${SITE_URL}/ibe-2026`,
      },
    },
  }

  const pageData = pages[page as keyof typeof pages]?.[locale as 'pt' | 'en']

  if (!pageData) {
    // Fallback to home page data
    return pages.home[locale as 'pt' | 'en']
  }

  // Override with custom data if provided
  return {
    ...pageData,
    ...customData,
  }
}

// Generate structured data (JSON-LD)
export function generateStructuredData(locale: string, page: string) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Fran Padel Project',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/fran-logo.png`,
    description:
      locale === 'pt'
        ? 'Metodologia de padel inovadora para jogadores de todos os níveis'
        : 'Innovative padel methodology for players of all levels',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PT',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
    },
    sameAs: [INSTAGRAM_URL],
  }

  return structuredData
}

// Generate Event structured data (JSON-LD) for an IBE edition — one SportsEvent per session
export function generateEventStructuredData(locale: string, editionKey: keyof typeof IBE_EDITIONS) {
  const edition = IBE_EDITIONS[editionKey]
  const isPt = locale === 'pt'
  const prices = editionKey === '2027' ? IBE_2027_PRICING.flatMap((p) => p.prices.map((x) => x.price)) : []

  return edition.sessions.map((session) => ({
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: `Iberian Padel Experience (IBE) ${edition.year}`,
    description: isPt
      ? `Evento intensivo de treino de padel de vários dias em Madrid, Espanha, pelo Fran Padel Project em parceria com ${edition.partner}.`
      : `An intensive multi-day padel training event in Madrid, Spain by Fran Padel Project in partnership with ${edition.partner}.`,
    startDate: session.startDate,
    endDate: session.endDate,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: edition.venue.name,
      address: {
        '@type': 'PostalAddress',
        addressLocality: edition.venue.locality,
        addressCountry: edition.venue.country,
      },
    },
    organizer: [
      { '@type': 'Organization', name: 'Fran Padel Project', url: SITE_URL },
      { '@type': 'Organization', name: edition.partner },
    ],
    ...(prices.length > 0 && {
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'EUR',
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}${edition.path}`,
      },
    }),
    url: `${SITE_URL}${edition.path}`,
  }))
}

// Generate sitemap data
export function generateSitemapData() {
  const pages = ['', '/ibe-2027', '/ibe-2026', '/privacy-policy', '/terms-of-service']

  return pages.map((page) => ({
    url: `${SITE_URL}${page}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: page === '' ? 1 : 0.8,
  }))
}
