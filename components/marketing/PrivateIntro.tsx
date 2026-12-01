import { Eyebrow } from '@/components/marketing/Eyebrow'
import { ButtonLink } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'
import { Section } from '@/components/primitives/Section'
import type { Locale } from '@/lib/i18n'
import { getTranslator } from '@/lib/translations'

export function PrivateIntro({ locale = 'en' }: { locale?: Locale }) {
  const t = getTranslator(locale)
  return (
    <Section surface="panel">
      <Container>
        <div className="reveal grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow>{t('Iceratops Private')}</Eyebrow>
            <h2 className="font-orbitron mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
              {t('For life beyond the business.')}
            </h2>
          </div>
          <div>
            <p className="text-base leading-7 text-slate-300">
              {t(
                'Personal systems for you, your household, and the people who support you. Coordinate properties, documents, and recurring obligations around your own routines.',
              )}
            </p>
            <ButtonLink className="mt-5" href="/private" variant="secondary">
              {t('Explore Iceratops Private')}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  )
}
