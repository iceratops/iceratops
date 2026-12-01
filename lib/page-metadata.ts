import { privatePage } from '@/content/private'
import { aboutPage, approachPage, servicesPage, site } from '@/content/site'
import type { Locale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { getTranslator } from '@/lib/translations'

const pages: Record<
  string,
  { title: string; description: string; absoluteTitle?: boolean; noIndex?: boolean }
> = {
  '/': {
    title: 'Iceratops | Websites, Automation & Custom Software',
    description: site.shortDescription,
    absoluteTitle: true,
  },
  '/services': { title: 'Services', description: servicesPage.description },
  '/private': {
    title: 'Iceratops Private',
    description: privatePage.description,
    absoluteTitle: true,
  },
  '/private/success': {
    title: 'Request received',
    description: 'Thanks for contacting Iceratops. We reply within one business day.',
    noIndex: true,
  },
  '/approach': { title: approachPage.title, description: approachPage.description },
  '/about': { title: 'About', description: aboutPage.description },
  '/start-a-project': {
    title: 'Get a workflow review',
    description:
      'Get a workflow review for your growing service business or discuss a custom software and systems project.',
  },
  '/start-a-project/success': {
    title: 'Request received',
    description: 'Thanks for contacting Iceratops. We reply within one business day.',
    noIndex: true,
  },
  '/404': {
    title: 'Page not found',
    description: 'The page you requested could not be found.',
    noIndex: true,
  },
  '/privacy': {
    title: 'Privacy',
    description: 'How Iceratops handles information shared through this website.',
  },
}
export function pageMetadata(path: string, locale: Locale) {
  const t = getTranslator(locale)
  const page = pages[path]
  return buildMetadata({
    ...page,
    title: t(page.title),
    description: t(page.description),
    path,
    locale,
  })
}
