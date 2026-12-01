'use client'

import { usePathname } from 'next/navigation'
import { useI18n } from '@/components/i18n/I18nProvider'
import Link from '@/components/i18n/LocalizedLink'
import { primaryCta, privateCta } from '@/content/navigation'
import { unlocalizedPath } from '@/lib/i18n'

export function FooterInquiryLink({ className }: { className?: string }) {
  const { t } = useI18n()
  const path = unlocalizedPath(usePathname())
  const cta = path === '/private' || path.startsWith('/private/') ? privateCta : primaryCta
  return (
    <Link className={className} href={cta.href}>
      {t(cta.label)}
    </Link>
  )
}
