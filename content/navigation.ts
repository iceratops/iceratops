export type NavItem = {
  href: string
  label: string
}

/**
 * Business inquiry action. Private pages use the audience-specific variant
 * below; each page keeps one primary conversion concept.
 */
export const primaryCta = {
  href: '/start-a-project',
  label: 'Get a workflow review',
} as const satisfies NavItem

/**
 * Anchor id of the form card on the project inquiry page. Shared so the
 * header CTA's in-page scroll target and the form's id cannot drift apart.
 */
export const projectFormId = 'project-form'
export const privateFormId = 'private-inquiry'
export const privateCta = {
  href: `/private#${privateFormId}`,
  label: 'Discuss a private system',
} as const satisfies NavItem

/**
 * The one nav list. Desktop header and the mobile drawer both render this, so
 * their intent is identical: four destinations plus the contextual inquiry CTA. Contact
 * is not a nav destination; the CTA carries the conversion path.
 */
export const headerNavItems = [
  { href: '/services', label: 'Services' },
  { href: '/approach', label: 'Approach' },
  { href: '/about', label: 'About' },
  { href: '/private', label: 'Private' },
] as const satisfies readonly NavItem[]
