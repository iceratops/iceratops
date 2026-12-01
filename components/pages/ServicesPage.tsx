import { ClosingCta } from '@/components/marketing/ClosingCta'
import { PageHero } from '@/components/marketing/PageHero'
import { SectionHeading } from '@/components/marketing/SectionHeading'
import { ServiceCardGrid } from '@/components/marketing/services/ServiceCardGrid'
import { ButtonLink } from '@/components/primitives/Button'
import { Card, CardText, CardTitle } from '@/components/primitives/Card'
import { Container } from '@/components/primitives/Container'
import { Section } from '@/components/primitives/Section'
import { ServicesJsonLd } from '@/components/seo/ServicesJsonLd'
import { aiWorkflow, services, workflowAutomationSlug } from '@/content/services'
import { servicesHandoff, servicesPage } from '@/content/site'
import type { Locale } from '@/lib/i18n'
import { getTranslator } from '@/lib/translations'
import { getWorkingDemoUrl } from '@/lib/working-demo'

export default function ServicesPage({ locale = 'en' }: { locale?: Locale }) {
  const t = getTranslator(locale)
  const workingDemoUrl = getWorkingDemoUrl()

  return (
    <>
      <ServicesJsonLd locale={locale} />
      <PageHero
        description={t(servicesPage.description)}
        eyebrow={t(servicesPage.eyebrow)}
        title={t(servicesPage.title)}
      />

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container>
          <ServiceCardGrid
            services={services.map((service) => ({
              ...service,
              name: t(service.name),
              outcome: t(service.outcome),
              summary: t(service.summary),
              highlights: service.highlights.map((value) => t(value)),
            }))}
          />
        </Container>
      </Section>

      <Section className="scroll-mt-32" id={workflowAutomationSlug}>
        <Container>
          <SectionHeading
            className="reveal"
            description={t(aiWorkflow.description)}
            title={t(aiWorkflow.title)}
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {aiWorkflow.details.map((detail) => (
              <Card className="reveal" key={detail.title}>
                <CardTitle as="h3">{t(detail.title)}</CardTitle>
                <CardText>{t(detail.text)}</CardText>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="scroll-mt-16" id="handoff" surface="panel">
        <Container className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <SectionHeading
            className="reveal"
            description={t(servicesHandoff.description)}
            title={t(servicesHandoff.title)}
          />
          <div className="reveal">
            <ul className="list-disc space-y-2 ps-5 text-base leading-7 text-slate-200 marker:text-amber-300">
              {servicesHandoff.deliverables.map((deliverable) => (
                <li key={deliverable}>{t(deliverable)}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-slate-300">{t(servicesHandoff.support)}</p>
            {workingDemoUrl ? (
              <ButtonLink
                className="mt-6"
                data-working-demo-cta="true"
                href={workingDemoUrl}
                variant="secondary"
              >
                {t('Explore ClearFlow')}
              </ButtonLink>
            ) : null}
          </div>
        </Container>
      </Section>

      <ClosingCta locale={locale} title={t(servicesPage.closingCta.title)} />
    </>
  )
}
