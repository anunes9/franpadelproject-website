import { Metadata } from 'next'
import Script from 'next/script'
import { getServerLocale } from '@/lib/i18n'
import { generateMetadata as generateSEOMetadata, generateEventStructuredData } from '@/lib/seo'
import IBE2027 from '@/components/ibe-2027/IBE2027'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  return generateSEOMetadata(locale, 'ibe-2027')
}

export default async function IBE2027Page() {
  const locale = await getServerLocale()
  const eventStructuredData = generateEventStructuredData(locale, '2027')

  return (
    <>
      <Script
        id="ibe-2027-event-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventStructuredData),
        }}
      />
      <IBE2027 locale={locale} />
    </>
  )
}
