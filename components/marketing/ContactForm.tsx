'use client'

import { useRouter } from 'next/navigation'
import { type FocusEvent, type FormEvent, useEffect, useRef, useState } from 'react'
import { useI18n } from '@/components/i18n/I18nProvider'
import Link from '@/components/i18n/LocalizedLink'
import { Button } from '@/components/primitives/Button'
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
    if (!(field instanceof HTMLInputElement) && !(field instanceof HTMLTextAreaElement)) return
    if (!Object.hasOwn(fieldLimits, field.name)) return
    const name = field.name as ContactField
    const error = validateContactField(name, field.value)
    setErrors((current) => ({
      ...current,
      [name]: error,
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
    payload.name = values['first-name']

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
      {/* Keep the existing Netlify fields while collecting less on new inquiries. */}
      <input type="hidden" name="last-name" />
      <input type="hidden" name="business" />
      <input type="hidden" name="region" />
      <input type="hidden" name="region-code" />
      <input type="hidden" name="preferred-language" />
      <input type="hidden" name="website" />
      <input type="hidden" name="website-language" value={localeInfo[locale].tag} />
      {/* Spam honeypot: hidden from humans and assistive tech, only bots fill it. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="bot-field">{t('Leave this field empty')}</label>
        <input autoComplete="off" id="bot-field" name="bot-field" tabIndex={-1} />
      </div>

      <div>
        <label className={labelClasses} htmlFor="first-name">
          {t('Name')}
        </label>
        <input
          aria-describedby={errors['first-name'] ? 'first-name-error' : undefined}
          aria-invalid={Boolean(errors['first-name'])}
          autoComplete="name"
          className={fieldClasses}
          dir="auto"
          id="first-name"
          maxLength={fieldLimits['first-name']}
          name="first-name"
          required
          spellCheck={false}
          type="text"
        />
        {fieldError('first-name')}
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
        <label className={labelClasses} htmlFor="message">
          {t(
            isPrivate
              ? 'What would you like to make easier?'
              : 'What are you trying to build or improve?',
          )}
        </label>
        <p className="mt-1 text-sm leading-6 text-slate-400" id="message-help">
          {t('A sentence or two is enough.')}
          {isPrivate && (
            <>
              {' '}
              {t('Leave out financial records, identity documents, and other sensitive details.')}
            </>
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
          rows={3}
        />
        <p className="mt-2 text-sm text-slate-400" id="message-count">
          {t('{count} / {limit} characters', {
            count: messageLength.toLocaleString(localeInfo[locale].tag),
            limit: fieldLimits.message.toLocaleString(localeInfo[locale].tag),
          })}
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
