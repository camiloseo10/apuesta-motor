import type { Metadata } from 'next'

interface SEOConfig {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  section?: string
}

const defaultSEO = {
  title: 'ApuestaMotor - Apuestas de Fórmula 1, MotoGP y Rally',
  description: 'Portal especializado en apuestas de automovilismo. Pronósticos, análisis y las mejores cuotas para F1, MotoGP y Rally.',
  keywords: ['apuestas', 'formula 1', 'motogp', 'rally', 'automovilismo', 'pronósticos', 'cuotas'],
  image: '/logos/formula1-logo.webp',
  url: 'https://apuestamotor.com',
  type: 'website' as const
}

export function generateSEO(config: SEOConfig = {}): Metadata {
  const {
    title = defaultSEO.title,
    description = defaultSEO.description,
    keywords = defaultSEO.keywords,
    image = defaultSEO.image,
    url = defaultSEO.url,
    type = defaultSEO.type,
    publishedTime,
    modifiedTime,
    author,
    section
  } = config

  const metadata: Metadata = {
    title,
    description,
    keywords: keywords.join(', '),
    authors: author ? [{ name: author }] : undefined,
    creator: 'ApuestaMotor',
    publisher: 'ApuestaMotor',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: 'ApuestaMotor',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'es_ES',
      ...(type === 'article' && {
        publishedTime,
        modifiedTime,
        authors: author ? [author] : undefined,
        section,
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@apuestamotor',
      site: '@apuestamotor',
    },
    alternates: {
      canonical: url,
    },
    other: {
      'theme-color': '#e10600',
      'color-scheme': 'light dark',
    },
  }

  return metadata
}

export function generateStructuredData(config: SEOConfig & { 
  breadcrumbs?: Array<{ name: string; url: string }>
  faq?: Array<{ question: string; answer: string }>
}) {
  const { breadcrumbs, faq } = config

  const structuredData: any[] = [
    // Organization
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'ApuestaMotor',
      url: 'https://apuestamotor.com',
      logo: 'https://apuestamotor.com/logos/formula1-logo.webp',
      description: 'Portal especializado en apuestas de automovilismo',
      sameAs: [
        'https://twitter.com/apuestamotor',
        'https://facebook.com/apuestamotor'
      ]
    },
    // Website
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'ApuestaMotor',
      url: 'https://apuestamotor.com',
      description: 'Portal especializado en apuestas de automovilismo',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://apuestamotor.com/search?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    }
  ]

  // Breadcrumbs
  if (breadcrumbs && breadcrumbs.length > 0) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url
      }))
    })
  }

  // FAQ
  if (faq && faq.length > 0) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    })
  }

  return structuredData
}

export const seoConfig = {
  defaultSEO,
  generateSEO,
  generateStructuredData
}