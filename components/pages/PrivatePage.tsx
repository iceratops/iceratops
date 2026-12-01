import Link from '@/components/i18n/LocalizedLink'
import { ContactForm } from '@/components/marketing/ContactForm'
import { Eyebrow } from '@/components/marketing/Eyebrow'
import { PageHero } from '@/components/marketing/PageHero'
import { Container } from '@/components/primitives/Container'
import { Section } from '@/components/primitives/Section'
import { privateFormId } from '@/content/navigation'
import { privatePage } from '@/content/private'
import { site } from '@/content/site'
import type { Locale } from '@/lib/i18n'
import { getTranslator } from '@/lib/translations'

export default function PrivatePage({ locale = 'en' }: { locale?: Locale }) {
  const t = getTranslator(locale)
  return (
    <>
      <PageHero
        eyebrow={t('Iceratops Private')}
        title={t(privatePage.title)}
        description={t(privatePage.description)}
      />
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <p className="reveal max-w-3xl text-base leading-7 text-slate-300">
            {t(privatePage.introduction)}
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {privatePage.examples.map((item) => (
              <div
                className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                key={item.title}
              >
                <h2 className="font-orbitron text-lg font-semibold leading-snug text-white">
                  {t(item.title)}
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-300">{t(item.text)}</p>
              </div>
            ))}
          </div>
          <p className="reveal mt-5 text-sm leading-6 text-slate-400">
            {t(
              'Examples to scope with you. The tools, connections, and access controls are agreed for each project.',
            )}
          </p>
        </Container>
      </Section>
      <Section surface="panel">
        <Container>
          <div className="reveal max-w-3xl">
            <Eyebrow>{t('Which service fits?')}</Eyebrow>
            <h2 className="font-orbitron mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
              {t('Company operations or personal coordination?')}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {t(
                'Choose by the work the system supports. A founder may need both. Every engagement uses the same engineering standards.',
              )}
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="reveal rounded-2xl border border-white/10 bg-slate-950/30 p-6 sm:p-8">
              <h3 className="font-orbitron text-xl font-semibold text-white">
                {t('For your company')}
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-300">
                {t(
                  'Customer portals, revenue workflows, internal tools, and software products. Built for company teams and customers, with business operations at the center.',
                )}
              </p>
              <Link
                className="mt-5 inline-flex min-h-11 items-center font-semibold text-amber-200 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
                href="/services"
              >
                {t('Explore business capabilities')}
              </Link>
            </div>
            <div className="reveal rounded-2xl border border-amber-300/25 bg-amber-300/[0.04] p-6 sm:p-8">
              <h3 className="font-orbitron text-xl font-semibold text-white">
                {t('For your personal life')}
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-300">
                {t(
                  'Properties, household staff, plans, and personal obligations. Built for you and your trusted circle, with less coordination and clearer responsibilities at the center.',
                )}
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                {t(
                  'An assistant or family office can inquire on your behalf. A system for the office’s own business operations belongs with our business services.',
                )}
              </p>
            </div>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <h2 className="reveal font-orbitron max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl">
            {t('Built around the way your life works.')}
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {privatePage.approach.map((item, index) => (
              <li className="reveal border-s-2 border-amber-300/30 ps-5" key={item.title}>
                <span aria-hidden="true" className="text-sm font-semibold text-amber-200">
                  {(index + 1).toLocaleString(locale)}
                </span>
                <h3 className="font-orbitron mt-3 text-lg font-semibold text-white">
                  {t(item.title)}
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-300">{t(item.text)}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-8 max-w-3xl text-sm leading-6 text-slate-400">
            {t(
              'We build the tools your people use. Your assistant or household team remains in charge of day-to-day coordination.',
            )}
          </p>
        </Container>
      </Section>
      <Section className="scroll-mt-24" id={privateFormId} surface="panel">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="reveal">
            <Eyebrow>{t('Iceratops Private')}</Eyebrow>
            <h2 className="font-orbitron mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
              {t('Discuss a private system')}
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
              {t(
                'Tell us what you want to make easier and who helps you manage it. We will reply within one business day with a practical next step.',
              )}
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              {t(
                'You work directly with the builder. Scope, access, ownership, timing, and cost are agreed before work begins.',
              )}
            </p>
          </div>
          <div className="reveal min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-8">
            <ContactForm inquiryType="private" />
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-6 text-slate-400">
              {t('Prefer email?')}{' '}
              <a
                className="font-semibold text-amber-200 underline underline-offset-4"
                href={`mailto:${site.contact.email}?subject=Iceratops%20Private`}
              >
                {site.contact.email}
              </a>
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}
