export const site = {
  name: 'Iceratops',
  url: 'https://iceratops.com',
  shortDescription:
    'Iceratops builds websites, automations, and custom software that connect customer inquiries to booked and completed work.',
  footerTagline: 'Connected revenue and operations systems. Founder-led, available worldwide.',
  origin: {
    city: 'Pflugerville',
    state: 'Texas',
    country: 'United States',
  },
  availability: 'Available for projects worldwide.',
  contact: {
    email: 'hello@iceratops.com',
    responseCommitment: 'We reply within one business day.',
    projectSubject: 'Project%20inquiry',
  },
  commitments: [
    'No long contracts to start.',
    'Clear deliverables, documentation, and ownership terms.',
    'A human stays in the loop for AI-assisted work.',
    'We explain the approach before we build.',
  ] as const,
} as const

export const contactPage = {
  title: 'Get a workflow review',
  description:
    'Tell us where work slows down or what you want to build. We reply within one business day.',
  reviewSummary:
    'The initial review is free. We use what you share to suggest a practical next step.',
  success: {
    title: 'Thanks, your review request is in.',
    description:
      "We'll review what you shared and reply within one business day with a practical next step.",
  },
} as const

export const servicesPage = {
  eyebrow: 'Services',
  title: 'Connect your tools from inquiry to delivery.',
  description:
    'Build a quote form, staff portal, or a connection between your CRM and calendar. Start with one improvement or connect the full workflow.',
  closingCta: {
    title: 'What do you need to build or fix?',
  },
} as const

export const servicesHandoff = {
  title: 'What you get at handoff',
  description:
    'Before we start, we agree on what to build, how to test it, and who will own the code and accounts.',
  deliverables: [
    'Working software tested against the agreed scope.',
    'Access to the agreed accounts and code, with license terms documented.',
    'A walkthrough and notes on how to run and maintain the system.',
  ],
  support: 'Optional support can cover updates, integration checks, and small improvements.',
} as const

export const approachPage = {
  title: 'Approach',
  description: 'A clear path from first conversation to handoff.',
  steps: [
    {
      name: 'Understand',
      text: 'We talk through your goals, current tools, and the people who will use the system. Together, we identify the problem worth solving and what a useful first outcome looks like.',
      outcome: 'A summary of the problem, the goal, and the proposed next step.',
    },
    {
      name: 'Scope',
      text: 'We define the deliverables, integrations, and technical boundaries. Scope, timing, cost, ownership, and software licensing terms are agreed before work begins.',
      outcome: 'A written scope with deliverables, responsibilities, and acceptance checks.',
    },
    {
      name: 'Build',
      text: 'We share working drafts in small stages so you can give feedback as the system takes shape. We test how it works for your team and with your existing tools before it goes live.',
      outcome: 'Working software reviewed against the agreed scope.',
    },
    {
      name: 'Handoff',
      text: 'We walk your team through the finished work and provide documentation for using and maintaining it. If you need ongoing support or further improvements, we agree those next steps together.',
      outcome: 'A documented handoff and a clear plan for what comes next.',
    },
  ],
} as const

export const aboutPage = {
  eyebrow: 'About',
  title: 'Founder-led software development.',
  description:
    'We build websites, workflows, and custom software for teams that need their tools to work together.',
  story: [
    'Clients work directly with the person designing and building the system. That keeps requirements clear, decisions close to the work, and technical tradeoffs easy to understand.',
    'The work draws on software engineering, cloud infrastructure, security, automation, and large-scale technical delivery. Each project is shaped around a real operational need, then built and tested in understandable stages.',
    'Systems are documented and designed to remain maintainable after handoff. AI is used selectively, with human review for judgment, pricing, commitments, or sensitive decisions.',
    'Iceratops was founded in Pflugerville, Texas, and is available to work with clients internationally.',
  ] as const,
} as const
