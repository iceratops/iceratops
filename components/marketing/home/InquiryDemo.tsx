'use client'

import { type CSSProperties, useEffect, useReducer, useRef, useState } from 'react'
import { useI18n } from '@/components/i18n/I18nProvider'
import { Eyebrow } from '@/components/marketing/Eyebrow'
import { ButtonLink } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'

const CUSTOMER_MESSAGE =
  'Hi, I need a water heater replacement. Do you have anything Tuesday afternoon?'
const APPROVED_REPLY =
  'Hi Maya, yes. We have Tuesday at 2:00 PM or Wednesday at 10:00 AM. Which works better?'
const CUSTOMER_CONFIRMATION = 'Tuesday at 2 works. Thank you!'
const CUSTOMER_MESSAGE_WORDS = CUSTOMER_MESSAGE.split(' ')
const TYPING_WORD_INTERVAL_MS = 250
const TYPING_WORD_REVEAL_MS = 300
const TYPING_CURSOR_DELAY_MS =
  (CUSTOMER_MESSAGE_WORDS.length - 1) * TYPING_WORD_INTERVAL_MS + TYPING_WORD_REVEAL_MS

const PHASES = ['Inquiry', 'Reply', 'Confirmed', 'Service'] as const
type Phase = (typeof PHASES)[number]
type SceneId =
  | 'compose'
  | 'send'
  | 'inbox'
  | 'approved-reply'
  | 'customer-reply'
  | 'calendar'
  | 'service'
  | 'payoff'

type StoryScene = {
  id: SceneId
  durationMs: number
  phase: Phase
  caption: string
}

const SCENES: StoryScene[] = [
  {
    id: 'compose',
    durationMs: 5000,
    phase: 'Inquiry',
    caption: 'A customer starts with one simple availability question.',
  },
  {
    id: 'send',
    durationMs: 1400,
    phase: 'Inquiry',
    caption: 'The message moves into the business workflow.',
  },
  {
    id: 'inbox',
    durationMs: 2200,
    phase: 'Inquiry',
    caption: 'The inquiry arrives organized and ready to act on.',
  },
  {
    id: 'approved-reply',
    durationMs: 3800,
    phase: 'Reply',
    caption: 'An AI-assisted reply follows rules the business has approved.',
  },
  {
    id: 'customer-reply',
    durationMs: 2200,
    phase: 'Reply',
    caption: 'The customer picks the time that works.',
  },
  {
    id: 'calendar',
    durationMs: 2900,
    phase: 'Confirmed',
    caption: 'The selected appointment lands on the business calendar.',
  },
  {
    id: 'service',
    durationMs: 3800,
    phase: 'Service',
    caption: 'The clean handoff gives the technician the job context.',
  },
  {
    id: 'payoff',
    durationMs: 3700,
    phase: 'Service',
    caption: 'One connected story, from first message to service.',
  },
]

const STATIC_SUMMARY = [
  {
    number: '01',
    title: 'Inquiry received',
    detail: 'Maya asks about a replacement and Tuesday availability.',
  },
  {
    number: '02',
    title: 'Reply prepared',
    detail: 'An approved response rule offers two appointment times.',
  },
  {
    number: '03',
    title: 'Appointment confirmed',
    detail: 'Tuesday at 2:00 PM is added to the business calendar.',
  },
  {
    number: '04',
    title: 'Service scheduled',
    detail: 'The technician receives the scheduled job and customer notes.',
  },
]

type PlayerState = {
  sceneIndex: number
  previousSceneIndex: number | null
  manuallyPaused: boolean
  cycle: number
}

type PlayerAction = { type: 'advance' } | { type: 'toggle-pause' } | { type: 'replay' }

const initialPlayerState: PlayerState = {
  sceneIndex: 0,
  previousSceneIndex: null,
  manuallyPaused: false,
  cycle: 0,
}

function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case 'advance': {
      const nextSceneIndex = (state.sceneIndex + 1) % SCENES.length
      return {
        ...state,
        sceneIndex: nextSceneIndex,
        previousSceneIndex: state.sceneIndex,
        cycle: nextSceneIndex === 0 ? state.cycle + 1 : state.cycle,
      }
    }
    case 'toggle-pause':
      return { ...state, manuallyPaused: !state.manuallyPaused }
    case 'replay':
      return {
        sceneIndex: 0,
        previousSceneIndex: state.sceneIndex,
        manuallyPaused: false,
        cycle: state.cycle + 1,
      }
    default:
      return state
  }
}

function StaticSummaryCards() {
  const { t } = useI18n()
  return (
    <div className="grid min-h-[inherit] content-center gap-3 p-4 md:grid-cols-2 sm:gap-4 sm:p-6">
      {STATIC_SUMMARY.map((item) => (
        <article
          className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 sm:p-5"
          key={item.title}
        >
          <div className="flex items-center gap-3">
            <span className="font-orbitron text-xs font-bold text-amber-300">{t(item.number)}</span>
            <h3 className="text-base font-semibold text-white">{t(item.title)}</h3>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">{t(item.detail)}</p>
        </article>
      ))}
    </div>
  )
}

function BrandDot({ label }: { label: string }) {
  const { t } = useI18n()
  return (
    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl border border-amber-300/25 bg-amber-300/10 font-orbitron text-xs font-bold text-amber-200">
      {t(label)}
    </span>
  )
}

function TypingMessage() {
  const { locale, t } = useI18n()
  if (locale !== 'en') return <span>{t(CUSTOMER_MESSAGE)}</span>
  return (
    <span>
      {CUSTOMER_MESSAGE_WORDS.map((word, index) => (
        <span
          className="io-typing-word"
          key={word}
          style={
            {
              '--io-word-delay': `${index * TYPING_WORD_INTERVAL_MS}ms`,
            } as CSSProperties
          }
        >
          {t(word)}{' '}
        </span>
      ))}
      <span
        aria-hidden="true"
        className="io-story-cursor"
        style={{ '--io-cursor-delay': `${TYPING_CURSOR_DELAY_MS}ms` } as CSSProperties}
      />
    </span>
  )
}

function ComposeScene() {
  const { t } = useI18n()
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-950/75 shadow-2xl shadow-purple-950/40">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <BrandDot label="AC" />
            <div>
              <p className="text-sm font-semibold text-white">{t('Acme Plumbing Co.')}</p>
              <p className="text-xs text-slate-400">{t('Website inquiry')}</p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
            {t('Online')}
          </span>
        </div>
        <div className="bg-white/[0.035] p-4 sm:p-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-400/15 text-sm font-bold text-purple-200">
                {t('M')}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{t('Maya')}</p>
                <p className="text-xs text-slate-400">{t('How can we help?')}</p>
              </div>
            </div>
            <div className="mt-4 min-h-28 rounded-xl border border-white/10 bg-white/[0.05] p-4 text-base leading-7 text-slate-100">
              <TypingMessage />
            </div>
            <div className="mt-3 flex justify-end">
              <span className="io-compose-send inline-flex min-h-11 items-center rounded-xl bg-amber-300 px-5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-300/10">
                {t('Send')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SendScene() {
  const { t } = useI18n()
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col justify-center">
      <div className="relative h-64 rounded-3xl border border-white/10 bg-slate-950/45 p-5 sm:h-60 sm:p-7">
        <div className="absolute left-5 top-5 flex items-center gap-3 sm:left-8 sm:top-8">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-400/15 text-sm font-bold text-purple-200">
            {t('M')}
          </span>
          <span className="text-sm font-semibold text-slate-300">{t('Customer')}</span>
        </div>
        <div className="absolute bottom-5 right-5 flex items-center gap-3 sm:bottom-8 sm:right-8">
          <span className="text-sm font-semibold text-slate-300">{t('Acme inbox')}</span>
          <BrandDot label="AC" />
        </div>
        <div className="io-flight-path absolute left-16 right-16 top-1/2 h-px bg-gradient-to-r from-purple-300/20 via-amber-300/50 to-emerald-300/20" />
        <div className="io-flight-bubble absolute left-1/2 top-1/2 max-w-52 rounded-2xl rounded-br-md border border-amber-300/25 bg-slate-900 px-4 py-3 text-sm leading-5 text-white shadow-2xl shadow-purple-950/60">
          {t('Water heater replacement, Tuesday afternoon?')}
        </div>
      </div>
      <p className="mt-4 text-center text-sm font-medium text-amber-200">
        {t('Moving to Acme inbox')}
      </p>
    </div>
  )
}

function InboxScene() {
  const { t } = useI18n()
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="relative rounded-3xl border border-white/15 bg-slate-950/75 p-4 shadow-2xl shadow-purple-950/40 sm:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-orbitron text-sm font-bold text-white">{t('Inquiry inbox')}</p>
            <p className="mt-1 text-xs text-slate-400">{t('Acme Plumbing Co.')}</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-300" /> {t('Connected')}
          </span>
        </div>
        <div className="io-inbox-row mt-4 flex items-start gap-3 rounded-2xl border border-amber-300/30 bg-amber-300/[0.07] p-4">
          <BrandDot label="W" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">{t('Maya · Website')}</p>
              <span className="rounded-full bg-amber-300 px-2.5 py-1 text-[11px] font-bold text-slate-950">
                {t('New')}
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-300">{t(CUSTOMER_MESSAGE)}</p>
          </div>
        </div>
        <div className="io-notification-toast mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 shadow-xl sm:absolute sm:-right-6 sm:-top-8 sm:mt-0 sm:max-w-xs">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-emerald-300/10 text-lg text-emerald-200">
            ✓
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
              {t('New website inquiry')}
            </p>
            <p className="mt-1 text-sm font-medium text-white">{t('Water heater replacement')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ThreadHeader() {
  const { t } = useI18n()
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-3">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-400/15 text-sm font-bold text-purple-200">
          {t('M')}
        </span>
        <div>
          <p className="text-sm font-semibold text-white">{t('Maya')}</p>
          <p className="text-xs text-slate-400">{t('Water heater replacement')}</p>
        </div>
      </div>
      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-300">
        {t('Website')}
      </span>
    </div>
  )
}

function ApprovedReplyScene() {
  const { t } = useI18n()
  return (
    <div className="mx-auto w-full max-w-2xl rounded-3xl border border-white/15 bg-slate-950/75 p-4 shadow-2xl shadow-purple-950/40 sm:p-6">
      <ThreadHeader />
      <div className="mt-4 space-y-3">
        <div className="ms-auto max-w-[88%] rounded-2xl rounded-br-md bg-purple-400/15 px-4 py-3 text-sm leading-6 text-purple-50">
          {t(CUSTOMER_MESSAGE)}
        </div>
        <div className="io-reply-bubble max-w-[92%] rounded-2xl rounded-bl-md border border-emerald-300/20 bg-emerald-300/[0.08] px-4 py-3 text-sm leading-6 text-slate-100">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-emerald-200">
            <span className="font-orbitron">{t('AI')}</span>
            <span>{t('Approved reply')}</span>
          </div>
          {t(APPROVED_REPLY)}
        </div>
        <div className="io-trust-label inline-flex max-w-full items-start gap-2 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-3 py-2 text-xs leading-5 text-amber-100">
          <span className="mt-0.5 text-amber-300">✓</span>
          <span>
            {t('Sent using an approved response rule. Acme controls what can send automatically.')}
          </span>
        </div>
      </div>
    </div>
  )
}

function CustomerReplyScene() {
  const { t } = useI18n()
  return (
    <div className="mx-auto w-full max-w-2xl rounded-3xl border border-white/15 bg-slate-950/75 p-4 shadow-2xl shadow-purple-950/40 sm:p-6">
      <ThreadHeader />
      <div className="mt-4 space-y-3">
        <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-emerald-300/15 bg-emerald-300/[0.06] px-4 py-3 text-sm leading-6 text-slate-200">
          {t(APPROVED_REPLY)}
        </div>
        <div className="io-customer-reply ms-auto max-w-[88%] rounded-2xl rounded-br-md bg-purple-400/20 px-4 py-3 text-sm font-medium leading-6 text-white">
          {t(CUSTOMER_CONFIRMATION)}
        </div>
        <p className="io-reply-received text-end text-xs font-semibold text-emerald-200">
          {t('Reply received · Ready to confirm')}
        </p>
      </div>
    </div>
  )
}

const CALENDAR_DAYS = [
  { day: 'Mon', date: '12' },
  { day: 'Tue', date: '13', selected: true },
  { day: 'Wed', date: '14' },
  { day: 'Thu', date: '15' },
  { day: 'Fri', date: '16' },
]

function CalendarScene() {
  const { t } = useI18n()
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-4 md:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-3xl border border-white/15 bg-slate-950/75 p-3 shadow-2xl shadow-purple-950/40 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-orbitron text-sm font-bold text-white">{t('Service calendar')}</p>
            <p className="mt-1 text-xs text-slate-400">{t('Available appointments')}</p>
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">
            {t('May')}
          </span>
        </div>
        <div className="mt-5 grid min-w-0 grid-cols-5 gap-1 sm:gap-2">
          {CALENDAR_DAYS.map((item) => (
            <div
              className={`min-w-0 rounded-xl border px-0.5 py-2 text-center sm:px-1.5 sm:py-3 ${
                item.selected
                  ? 'io-calendar-selected border-amber-300/50 bg-amber-300/15 text-white'
                  : 'border-white/10 bg-white/[0.03] text-slate-400'
              }`}
              key={item.day}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wide sm:text-[11px] sm:tracking-wider">
                {t(item.day)}
              </p>
              <p className="mt-1 font-orbitron text-base font-bold">{t(item.date)}</p>
              {item.selected ? (
                <p className="mt-2 text-[11px] font-bold leading-4 text-amber-200">
                  <span className="block sm:inline">2:00</span>
                  <span className="block sm:inline"> {t('PM')}</span>
                </p>
              ) : (
                <p className="mt-2 text-[11px] text-slate-400">{t('Open')}</p>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="io-confirmation-card flex flex-col justify-center rounded-3xl border border-emerald-300/20 bg-emerald-300/[0.07] p-5 sm:p-6">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-300/15 text-xl font-bold text-emerald-200">
          ✓
        </span>
        <p className="mt-4 font-orbitron text-base font-bold text-white">
          {t('Appointment confirmed')}
        </p>
        <p className="mt-2 text-sm font-semibold text-emerald-200">{t('Tuesday at 2:00 PM')}</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          {t("Added to Acme Plumbing Co.'s calendar")}
        </p>
      </div>
    </div>
  )
}

function ServiceScene() {
  const { t } = useI18n()
  return (
    <div className="mx-auto w-full max-w-2xl rounded-3xl border border-white/15 bg-slate-950/75 p-5 shadow-2xl shadow-purple-950/40 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">
            {t('Tuesday · 1:55 PM')}
          </p>
          <p className="mt-2 font-orbitron text-lg font-bold text-white">{t('Service handoff')}</p>
        </div>
        <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
          {t('On site')}
        </span>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="io-technician-avatar flex h-20 w-20 items-center justify-center rounded-3xl border border-purple-300/20 bg-purple-400/10 font-orbitron text-lg font-bold text-purple-100">
          {t('JR')}
        </div>
        <div>
          <p className="io-service-status text-lg font-semibold text-emerald-200">
            {t('Technician arrived')}
          </p>
          <p className="mt-2 text-base font-semibold text-white">
            {t('Water heater replacement: Job in progress')}
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="io-service-progress h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-300" />
          </div>
          <p className="mt-2 text-xs text-slate-400">
            {t('Appointment details and customer notes included')}
          </p>
        </div>
      </div>
    </div>
  )
}

function PayoffScene() {
  const { t } = useI18n()
  return (
    <div className="io-payoff mx-auto flex w-full max-w-3xl flex-col items-center text-center">
      <div className="flex items-center gap-2" aria-hidden="true">
        {PHASES.map((phase, index) => (
          <span className="flex items-center gap-2" key={phase}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-300/25 bg-emerald-300/10 text-sm font-bold text-emerald-200">
              ✓
            </span>
            {index < PHASES.length - 1 ? (
              <span className="h-px w-4 bg-gradient-to-r from-emerald-300/60 to-amber-300/60 sm:w-9" />
            ) : null}
          </span>
        ))}
      </div>
      <p className="font-orbitron mt-7 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
        {t('One inquiry. One clean handoff. A booked job without the back-and-forth.')}
      </p>
      <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
        {t(
          'Approved rules handle the routine steps. The business stays in control of what happens next.',
        )}
      </p>
      <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.08] px-4 py-2 text-sm font-semibold text-amber-100">
        {t('Acme Plumbing Co. · Demonstration workflow')}
      </span>
    </div>
  )
}

function StorySceneVisual({ id }: { id: SceneId }) {
  switch (id) {
    case 'compose':
      return <ComposeScene />
    case 'send':
      return <SendScene />
    case 'inbox':
      return <InboxScene />
    case 'approved-reply':
      return <ApprovedReplyScene />
    case 'customer-reply':
      return <CustomerReplyScene />
    case 'calendar':
      return <CalendarScene />
    case 'service':
      return <ServiceScene />
    case 'payoff':
      return <PayoffScene />
  }
}

export function InquiryDemo({ workingDemoUrl }: { workingDemoUrl?: string }) {
  const { t } = useI18n()
  const [player, dispatch] = useReducer(playerReducer, initialPlayerState)
  const [enhanced, setEnhanced] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [motionPreferenceReady, setMotionPreferenceReady] = useState(false)
  const [observerReady, setObserverReady] = useState(false)
  const [stageInView, setStageInView] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [announcement, setAnnouncement] = useState('')
  const stageRef = useRef<HTMLDivElement>(null)
  const remainingMsRef = useRef(SCENES[0].durationMs)
  const activeSceneTokenRef = useRef('0:compose')

  const currentScene = SCENES[player.sceneIndex]
  const previousScene =
    player.previousSceneIndex === null ? null : SCENES[player.previousSceneIndex]
  const currentPhaseIndex = PHASES.indexOf(currentScene.phase)
  const sceneToken = `${player.cycle}:${currentScene.id}`
  const showStaticSummary = !enhanced || reducedMotion || !motionPreferenceReady || !observerReady
  const shouldRun =
    !showStaticSummary && hasStarted && stageInView && pageVisible && !player.manuallyPaused

  useEffect(() => {
    setEnhanced(true)
    if (typeof window.matchMedia !== 'function') return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotionPreference = () => {
      setReducedMotion(media.matches)
      setMotionPreferenceReady(true)
    }
    syncMotionPreference()
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', syncMotionPreference)
      return () => media.removeEventListener('change', syncMotionPreference)
    }
    media.addListener(syncMotionPreference)
    return () => media.removeListener(syncMotionPreference)
  }, [])

  useEffect(() => {
    const syncPageVisibility = () => setPageVisible(!document.hidden)
    const markPageHidden = () => setPageVisible(false)
    syncPageVisibility()
    document.addEventListener('visibilitychange', syncPageVisibility)
    window.addEventListener('blur', markPageHidden)
    window.addEventListener('focus', syncPageVisibility)
    window.addEventListener('pagehide', markPageHidden)
    window.addEventListener('pageshow', syncPageVisibility)
    return () => {
      document.removeEventListener('visibilitychange', syncPageVisibility)
      window.removeEventListener('blur', markPageHidden)
      window.removeEventListener('focus', syncPageVisibility)
      window.removeEventListener('pagehide', markPageHidden)
      window.removeEventListener('pageshow', syncPageVisibility)
    }
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof IntersectionObserver === 'undefined') return
    setObserverReady(true)

    const observer = new IntersectionObserver(
      ([entry]) => {
        const sufficientlyVisible = entry.isIntersecting && entry.intersectionRatio >= 0.35
        setStageInView(sufficientlyVisible)
        if (sufficientlyVisible) setHasStarted(true)
      },
      { threshold: [0, 0.35, 0.6] },
    )

    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (activeSceneTokenRef.current !== sceneToken) {
      activeSceneTokenRef.current = sceneToken
      remainingMsRef.current = currentScene.durationMs
    }
    if (!shouldRun) return

    let completed = false
    const remainingAtStart = remainingMsRef.current
    const startedAt = performance.now()
    const timer = window.setTimeout(() => {
      if (document.hidden) {
        setPageVisible(false)
        return
      }
      completed = true
      dispatch({ type: 'advance' })
    }, remainingAtStart)

    return () => {
      window.clearTimeout(timer)
      if (!completed) {
        const elapsed = performance.now() - startedAt
        remainingMsRef.current = Math.max(100, remainingAtStart - elapsed)
      }
    }
  }, [currentScene.durationMs, sceneToken, shouldRun])

  const togglePause = () => {
    const willPause = !player.manuallyPaused
    dispatch({ type: 'toggle-pause' })
    setAnnouncement(willPause ? 'Workflow story paused.' : 'Workflow story resumed.')
  }

  const replay = () => {
    dispatch({ type: 'replay' })
    setAnnouncement(
      stageInView ? 'Workflow story replayed from the beginning.' : 'Replay ready when visible.',
    )
  }

  const playerState = shouldRun ? 'playing' : 'paused'

  return (
    <section className="scroll-mt-24 py-14 sm:py-16 lg:py-20" id="example">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>{t('Example: Service inquiry workflow')}</Eyebrow>
          <h2 className="font-orbitron mt-4 text-xl font-bold leading-tight text-white sm:text-2xl">
            {t('From inquiry to service, with every handoff connected.')}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            {t(
              'A service inquiry becomes a scheduled job through approved rules and a clear team handoff. Explore this demonstration using a fictional business.',
            )}
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-6">
          <ol
            aria-label={t('Workflow progress')}
            className="mx-auto flex max-w-3xl items-start justify-between gap-2"
          >
            {PHASES.map((phase, index) => {
              const active = !showStaticSummary && index === currentPhaseIndex
              const complete = showStaticSummary || index < currentPhaseIndex
              return (
                <li
                  aria-current={active ? 'step' : undefined}
                  className="flex min-w-0 flex-1 flex-col items-center gap-2"
                  key={phase}
                >
                  <div className="flex w-full items-center">
                    <span
                      className={`h-px flex-1 ${index === 0 ? 'opacity-0' : complete || active ? 'bg-amber-300/70' : 'bg-white/10'}`}
                    />
                    <span
                      className={`flex h-4 w-4 flex-none items-center justify-center rounded-full border transition-colors ${
                        active
                          ? 'border-amber-200 bg-amber-300 shadow-[0_0_0_5px_rgba(251,191,36,0.12)]'
                          : complete
                            ? 'border-emerald-300/60 bg-emerald-300/80'
                            : 'border-white/20 bg-slate-900'
                      }`}
                    >
                      <span className="sr-only">
                        {t(active ? 'Current: ' : complete ? 'Complete: ' : '')}
                      </span>
                    </span>
                    <span
                      className={`h-px flex-1 ${index === PHASES.length - 1 ? 'opacity-0' : complete ? 'bg-emerald-300/60' : 'bg-white/10'}`}
                    />
                  </div>
                  <span
                    className={`text-center text-[11px] font-semibold sm:text-xs ${active ? 'text-amber-200' : complete ? 'text-emerald-200' : 'text-slate-400'}`}
                  >
                    {t(phase)}
                  </span>
                </li>
              )
            })}
          </ol>
          <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-amber-200 sm:hidden">
            {t(showStaticSummary ? 'Four-step summary' : currentScene.phase)}
          </p>

          <figure className="mx-auto mt-6 max-w-5xl">
            <div
              className="io-story-stage relative min-h-[35rem] min-w-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.025] shadow-2xl shadow-purple-950/30 sm:min-h-[31rem] md:min-h-[28rem]"
              data-cycle={player.cycle}
              data-enhanced={enhanced}
              data-has-started={hasStarted}
              data-in-view={stageInView}
              data-page-visible={pageVisible}
              data-player-state={playerState}
              data-reduced-motion={reducedMotion}
              data-scene={showStaticSummary ? 'summary' : currentScene.id}
              data-testid="inquiry-story"
              ref={stageRef}
            >
              {!showStaticSummary ? (
                <div
                  aria-hidden="true"
                  className="io-scene-progress absolute inset-x-0 top-0 z-10 h-0.5 origin-left bg-amber-300/70"
                  key={sceneToken}
                  style={{ '--io-scene-duration': `${currentScene.durationMs}ms` } as CSSProperties}
                />
              ) : null}
              <div aria-hidden="true" className="io-story-grid absolute inset-0" />
              <div aria-hidden="true" className="io-story-orb io-story-orb-one" />
              <div aria-hidden="true" className="io-story-orb io-story-orb-two" />

              {showStaticSummary ? (
                <StaticSummaryCards />
              ) : (
                <div aria-hidden="true" className="relative grid min-h-[inherit]">
                  {previousScene ? (
                    <div
                      className="io-story-layer io-story-layer-exit"
                      key={`previous-${player.cycle}-${previousScene.id}`}
                    >
                      <StorySceneVisual id={previousScene.id} />
                    </div>
                  ) : null}
                  <div
                    className="io-story-layer io-story-layer-enter"
                    key={`current-${player.cycle}-${currentScene.id}`}
                  >
                    <StorySceneVisual id={currentScene.id} />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <figcaption className="min-h-6 text-sm leading-6 text-slate-300">
                <span className="font-semibold text-amber-200">
                  {t(showStaticSummary ? 'Summary' : currentScene.phase)}:
                </span>{' '}
                {t(
                  showStaticSummary
                    ? 'A clear four-step path from inquiry to scheduled service.'
                    : currentScene.caption,
                )}
              </figcaption>

              {enhanced && !showStaticSummary ? (
                <fieldset className="flex items-center gap-2">
                  <legend className="sr-only">{t('Animation controls')}</legend>
                  <button
                    aria-label={t(
                      player.manuallyPaused ? 'Resume workflow story' : 'Pause workflow story',
                    )}
                    aria-pressed={player.manuallyPaused}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4 text-base font-semibold text-slate-200 transition hover:border-amber-300/35 hover:bg-white/[0.07] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                    onClick={togglePause}
                    type="button"
                  >
                    {t(player.manuallyPaused ? 'Resume' : 'Pause')}
                  </button>
                  <button
                    aria-label={t('Replay workflow story from the beginning')}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4 text-base font-semibold text-slate-200 transition hover:border-amber-300/35 hover:bg-white/[0.07] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                    onClick={replay}
                    type="button"
                  >
                    {t('Replay')}
                  </button>
                </fieldset>
              ) : enhanced ? (
                <span className="text-sm font-semibold text-slate-400">
                  {t(reducedMotion ? 'Reduced motion summary' : 'Static workflow summary')}
                </span>
              ) : null}
            </div>
          </figure>

          <div className="sr-only">
            <h3>{t('Workflow story transcript')}</h3>
            <ol>
              {STATIC_SUMMARY.map((item) => (
                <li key={item.title}>
                  <strong>{t(item.title)}.</strong> {t(item.detail)}
                </li>
              ))}
            </ol>
          </div>
          <p aria-live="polite" className="sr-only">
            {t(announcement)}
          </p>
        </div>
        <div className="reveal mt-6 rounded-2xl border border-amber-300/20 bg-amber-300/[0.04] p-6 sm:p-8">
          <Eyebrow>{t('Built by Iceratops')}</Eyebrow>
          <h3 className="font-orbitron mt-3 text-xl font-semibold text-white">
            {t('ClearFlow: a working system example')}
          </h3>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
            {t(
              'ClearFlow demonstrates service intake, qualification, owner review, and scheduling for an irrigation and drainage business. It is an Iceratops demonstration, not a client results claim.',
            )}
          </p>
          {workingDemoUrl ? (
            <ButtonLink
              className="mt-5"
              data-working-demo-cta="true"
              href={workingDemoUrl}
              variant="secondary"
            >
              {t('Explore ClearFlow')}
            </ButtonLink>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
