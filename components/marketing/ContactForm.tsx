'use client'

import { useRouter } from 'next/navigation'
import { type FocusEvent, type FormEvent, useEffect, useRef, useState } from 'react'
import { useI18n } from '@/components/i18n/I18nProvider'
import Link from '@/components/i18n/LocalizedLink'
import { CountrySelect } from '@/components/marketing/CountrySelect'
import { Button } from '@/components/primitives/Button'
import { countries } from '@/content/countries'
import { site } from '@/content/site'
import {
  type ContactErrors,
  type ContactField,
  type ContactValues,
  fieldLimits,
  type InquiryType,
  normalizeContactEmail,
  validateContact,
  validateContactField,
} from '@/lib/contact-form'
import { localeInfo, localizedPath } from '@/lib/i18n'

type SubmitState = 'idle' | 'submitting' | 'error' | 'preview'

const fieldClasses =
  'mt-2 w-full rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white transition-colors placeholder:text-slate-400 hover:border-white/25 focus:border-amber-300/60 focus:outline-none focus:ring-2 focus:ring-amber-300/40'
const labelClasses = 'block text-sm font-semibold text-white'

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&')
}

export function ContactForm({ inquiryType = 'business' }: { inquiryType?: InquiryType }) {
  const isPrivate = inquiryType === 'private'
  const { locale, t } = useI18n()
  const router = useRouter()
  const [isInteractive, setIsInteractive] = useState(false)
  const [isLocalPreview, setIsLocalPreview] = useState(false)
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [messageLength, setMessageLength] = useState(0)
  const submittingRef = useRef(false)

  useEffect(() => {
    setIsLocalPreview(['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname))
    setIsInteractive(true)
  }, [])

  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const field = event.target
    if (
      !(field instanceof HTMLInputElement) &&
      !(field instanceof HTMLSelectElement) &&
      !(field instanceof HTMLTextAreaElement)
    )
      return
    const fieldName = field.dataset.contactField ?? field.name
    if (!Object.hasOwn(fieldLimits, fieldName)) return
    const name = fieldName as ContactField
    const value = new FormData(event.currentTarget).get(name)
    setErrors((current) => ({
      ...current,
      [name]: validateContactField(name, String(value ?? '')),
    }))
  }

  function fieldError(name: ContactField) {
    return errors[name] ? (
      <p className="mt-2 text-sm leading-6 text-amber-200" id={`${name}-error`}>
        {t(errors[name] ?? '', { limit: fieldLimits[name].toLocaleString(localeInfo[locale].tag) })}
      </p>
    ) : null
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current || submitState === 'submitting') return
    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(
      Object.keys(fieldLimits).map((field) => [field, String(data.get(field) ?? '').trim()]),
    ) as ContactValues
    values.email = normalizeContactEmail(values.email)
    const validationErrors = validateContact(values)
    setErrors(validationErrors)
    setSubmitState('idle')
    const firstInvalidField = Object.keys(validationErrors)[0]
    if (firstInvalidField) {
      const input = form.querySelector<HTMLElement>(`#${firstInvalidField}`)
      requestAnimationFrame(() => input?.focus())
      return
    }
    // Local Next.js cannot deliver Netlify Forms submissions. Validate without
    // posting or redirecting to a receipt page that would imply delivery.
    if (isLocalPreview) {
      setSubmitState('preview')
      return
    }
    const payload: Record<string, string> = { 'form-name': 'contact' }
    data.forEach((value, key) => {
      payload[key] = typeof value === 'string' ? value : ''
    })
    Object.assign(payload, values)
    payload['inquiry-type'] = inquiryType
    // Preserve the original full-name field for existing Netlify integrations.
    payload.name = [values['first-name'], values['last-name']].filter(Boolean).join(' ')
    payload['region-code'] = countries.find((country) => country.name === values.region)?.code ?? ''

    submittingRef.current = true
    setSubmitState('submitting')
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(payload),
        signal: controller.signal,
      })
      if (!response.ok) {
        throw new Error('Request failed')
      }
      router.push(
        localizedPath(isPrivate ? '/private/success' : '/start-a-project/success', locale),
      )
    } catch {
      setSubmitState('error')
    } finally {
      clearTimeout(timeout)
      submittingRef.current = false
    }
  }

  return (
    // Netlify's Next.js runtime requires this submission to use AJAX. Keep the
    // submit control disabled until hydration so the form cannot imply a
    // supported full-page fallback; the noscript message provides email instead.
    <form
      action="/__forms.html"
      aria-busy={submitState === 'submitting'}
      className="space-y-5"
      data-netlify="true"
      method="POST"
      name="contact"
      netlify-honeypot="bot-field"
      noValidate
      onBlur={handleBlur}
      onInput={() => {
        if (submitState === 'error' || submitState === 'preview') setSubmitState('idle')
      }}
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="name" />
      <input type="hidden" name="inquiry-type" value={inquiryType} />
      <input type="hidden" name="region-code" />
      <input type="hidden" name="website-language" value={localeInfo[locale].tag} />
      {/* Spam honeypot: hidden from humans and assistive tech, only bots fill it. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="bot-field">{t('Leave this field empty')}</label>
        <input autoComplete="off" id="bot-field" name="bot-field" tabIndex={-1} />
      </div>

      <div>
        <label className={labelClasses} htmlFor="first-name">
          {t('First name')}
        </label>
        <input
          aria-describedby={errors['first-name'] ? 'first-name-error' : undefined}
          aria-invalid={Boolean(errors['first-name'])}
          autoComplete="given-name"
          className={fieldClasses}
          dir="auto"
          id="first-name"
          maxLength={fieldLimits['first-name']}
          name="first-name"
          required
          type="text"
        />
        {fieldError('first-name')}
      </div>

      <div>
        <label className={labelClasses} htmlFor="last-name">
          {t('Last name')} <span className="font-normal text-slate-400">{t('(optional)')}</span>
        </label>
        <input
          aria-describedby={errors['last-name'] ? 'last-name-error' : undefined}
          aria-invalid={Boolean(errors['last-name'])}
          autoComplete="family-name"
          className={fieldClasses}
          dir="auto"
          id="last-name"
          maxLength={fieldLimits['last-name']}
          name="last-name"
          type="text"
        />
        {fieldError('last-name')}
      </div>

      <div>
        <label className={labelClasses} htmlFor="email">
          {t('Email')}
        </label>
        <input
          aria-describedby={errors.email ? 'email-error' : undefined}
          aria-invalid={Boolean(errors.email)}
          autoCapitalize="none"
          autoComplete="email"
          className={fieldClasses}
          dir="ltr"
          id="email"
          maxLength={fieldLimits.email}
          name="email"
          required
          spellCheck={false}
          type="email"
        />
        {fieldError('email')}
      </div>

      <div>
        <label className={labelClasses} htmlFor="business">
          {t(isPrivate ? 'Your role or household' : 'Company or organization')}{' '}
          <span className="font-normal text-slate-400">{t('(optional)')}</span>
        </label>
        <input
          aria-describedby={errors.business ? 'business-error' : undefined}
          aria-invalid={Boolean(errors.business)}
          autoComplete={isPrivate ? 'off' : 'organization'}
          className={fieldClasses}
          dir="auto"
          id="business"
          maxLength={fieldLimits.business}
          name="business"
          type="text"
        />
        {fieldError('business')}
      </div>

      <div>
        <label className={labelClasses} htmlFor="region">
          {t('Country or region')}{' '}
          <span className="font-normal text-slate-400">{t('(optional)')}</span>
        </label>
        <CountrySelect
          className={fieldClasses}
          error={errors.region}
          onValueChange={(value) => {
            setErrors((current) => ({
              ...current,
              region: current.region ? validateContactField('region', value) : undefined,
            }))
            if (submitState === 'error' || submitState === 'preview') setSubmitState('idle')
          }}
        />
        {fieldError('region')}
      </div>

      <div>
        <label className={labelClasses} htmlFor="preferred-language">
          {t('Preferred reply language')}{' '}
          <span className="font-normal text-slate-400">{t('(optional)')}</span>
        </label>
        <p className="mt-1 text-sm leading-6 text-slate-400" id="preferred-language-help">
          {t(
            'Tell us which language you prefer for our written reply. You can write its name in your own language.',
          )}
        </p>
        <input
          aria-describedby={`preferred-language-help${errors['preferred-language'] ? ' preferred-language-error' : ''}`}
          aria-invalid={Boolean(errors['preferred-language'])}
          autoComplete="language"
          className={fieldClasses}
          dir="auto"
          id="preferred-language"
          defaultValue={localeInfo[locale].name}
          maxLength={fieldLimits['preferred-language']}
          name="preferred-language"
          type="text"
        />
        {fieldError('preferred-language')}
      </div>

      {isPrivate ? (
        <input type="hidden" name="website" value="" />
      ) : (
        <div>
          <label className={labelClasses} htmlFor="website">
            {t('Website URL')} <span className="font-normal text-slate-400">{t('(optional)')}</span>
          </label>
          <input
            aria-describedby={errors.website ? 'website-error' : undefined}
            aria-invalid={Boolean(errors.website)}
            autoCapitalize="none"
            autoComplete="url"
            className={fieldClasses}
            dir="ltr"
            id="website"
            maxLength={fieldLimits.website}
            name="website"
            placeholder="https://example.com"
            spellCheck={false}
            type="url"
          />
          {fieldError('website')}
        </div>
      )}

      <div>
        <label className={labelClasses} htmlFor="message">
          {t(
            isPrivate
              ? 'What would you like to make easier?'
              : 'What are you trying to build or improve?',
          )}
        </label>
        <p className="mt-1 text-sm leading-6 text-slate-400" id="message-help">
          {t(
            isPrivate
              ? 'A high-level outline is enough. Please leave out financial records, identity documents, and other sensitive details.'
              : 'Write in the language you prefer. Share the current situation, the outcome you want, and any important constraints.',
          )}
        </p>
        <textarea
          aria-describedby={`message-help message-count${errors.message ? ' message-error' : ''}`}
          aria-invalid={Boolean(errors.message)}
          className={fieldClasses}
          dir="auto"
          id="message"
          maxLength={fieldLimits.message}
          name="message"
          onChange={(event) => setMessageLength(event.target.value.length)}
          required
          rows={5}
        />
        <p className="mt-2 text-sm text-slate-400" id="message-count">
          {t(messageLength.toLocaleString(localeInfo[locale].tag))} /{' '}
          {t(fieldLimits.message.toLocaleString(localeInfo[locale].tag))} {t('characters')}
        </p>
        {fieldError('message')}
      </div>

      <p className="text-sm leading-6 text-slate-400">
        {t('We use these details to review your request and reply. Read the')}{' '}
        <Link className="font-semibold text-amber-200 underline underline-offset-4" href="/privacy">
          {t('privacy notice')}
        </Link>
        .
      </p>

      <noscript>
        <p className="text-sm leading-6 text-amber-200">
          {t('JavaScript is required to submit this form online. Email')}{' '}
          <a
            className="font-semibold underline underline-offset-4"
            href={`mailto:${site.contact.email}?subject=${isPrivate ? 'Iceratops%20Private' : site.contact.projectSubject}`}
          >
            {t(site.contact.email)}
          </a>{' '}
          {t('instead.')}
        </p>
      </noscript>

      <div>
        {isLocalPreview && (
          <p className="mb-3 text-sm leading-6 text-slate-400">
            {t('Local preview: check your entries here. Inquiries are sent from the live site.')}
          </p>
        )}
        <Button
          className="w-full sm:w-auto"
          disabled={!isInteractive || submitState === 'submitting'}
          type="submit"
        >
          {t(
            submitState === 'submitting'
              ? 'Sending...'
              : isLocalPreview
                ? 'Check inquiry'
                : isPrivate
                  ? 'Discuss a private system'
                  : 'Request a workflow review',
          )}
        </Button>
      </div>

      {submitState === 'preview' && (
        <p className="text-sm leading-6 text-amber-200" role="status">
          {t('Your entries passed validation. This is a local preview, so no inquiry was sent.')}
        </p>
      )}

      {submitState === 'error' && (
        <p className="text-sm leading-6 text-amber-200" role="alert">
          {t('Something went wrong sending your note. Please email')}{' '}
          <a
            className="font-semibold underline underline-offset-4"
            href={`mailto:${site.contact.email}`}
          >
            {t(site.contact.email)}
          </a>{' '}
          {t('and we will reply within one business day.')}
        </p>
      )}
    </form>
  )
}
