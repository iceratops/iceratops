import { Eyebrow } from '@/components/marketing/Eyebrow'
import { Container } from '@/components/primitives/Container'
import type { Locale } from '@/lib/i18n'
import { getTranslator } from '@/lib/translations'

const gaps = [
  [
    'Inquiries without a next step',
    'Missed calls, slow replies, and thin intake leave your team chasing details instead of helping the customer.',
  ],
  [
    'Estimates without follow-up',
    'Manual qualification and scattered reminders make it hard to see which opportunities need attention.',
  ],
  [
    'Booked work without context',
    'Disconnected calendars, CRM records, and team handoffs mean repeated questions, re-entry, and avoidable delays.',
  ],
] as const

export function WorkflowGaps({ locale = 'en' }: { locale?: Locale }) {
  const t = getTranslator(locale)
  return (
    <section className="border-y border-white/[0.06] bg-white/[0.02] py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="reveal max-w-2xl">
          <Eyebrow>{t('Where work gets lost')}</Eyebrow>
          <h2 className="font-orbitron mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
            {t('The gaps between your tools cost your team time and opportunities.')}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            {t(
              'Built for service companies with steady inquiry volume, multiple people handling the work, and processes that have outgrown inboxes and spreadsheets.',
            )}
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {gaps.map(([title, text], index) => (
            <article
              className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              key={title}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span aria-hidden="true" className="font-orbitron text-sm text-amber-300">
                0{index + 1}
              </span>
              <h3 className="font-orbitron mt-4 text-lg font-semibold text-white">{t(title)}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{t(text)}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
