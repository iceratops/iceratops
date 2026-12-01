import { Eyebrow } from '@/components/marketing/Eyebrow'
import { Container } from '@/components/primitives/Container'
import type { Locale } from '@/lib/i18n'
import { getTranslator } from '@/lib/translations'

const engagements = [
  {
    title: 'Fix a bottleneck',
    text: 'Resolve one costly break in the process, such as weak intake, missed follow-up, or repeated data entry. A defined scope and a clear finish.',
  },
  {
    title: 'Connect a workflow',
    text: 'Connect the steps from inquiry to team handoff. We assess your tools and agree which integrations and controls the workflow needs.',
  },
  {
    title: 'Build a custom operational system',
    text: 'For larger or more complex organizations: bespoke software, APIs, and shared dashboards, delivered in stages with documentation and ongoing support.',
  },
] as const

export function Engagements({ locale = 'en' }: { locale?: Locale }) {
  const t = getTranslator(locale)
  return (
    <section
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-white/[0.02] py-14 sm:py-16 lg:py-20"
      id="engagements"
    >
      <Container>
        <div className="reveal max-w-2xl">
          <Eyebrow>{t('Ways to work together')}</Eyebrow>
          <h2 className="font-orbitron mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
            {t('Start with the problem worth solving.')}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            {t(
              'Bring us one thing to improve or a larger system to build. We’ll agree on scope, timing, and cost before work begins.',
            )}
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {engagements.map((engagement) => (
            <div
              className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              key={engagement.title}
            >
              <h3 className="font-orbitron text-lg font-semibold leading-snug text-white">
                {t(engagement.title)}
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">{t(engagement.text)}</p>
            </div>
          ))}
        </div>
        <p className="reveal mt-6 max-w-3xl text-sm leading-6 text-slate-400">
          {t(
            'No long contracts to start. Ownership of custom project deliverables and any software licenses are agreed in the scope, with clear documentation for your team.',
          )}
        </p>
      </Container>
    </section>
  )
}
