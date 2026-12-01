export type Service = {
  slug: string
  name: string
  outcome: string
  summary: string
  highlights: readonly string[]
}

export const workflowAutomationSlug = 'workflow-automation-ai'

export const aiWorkflow = {
  title: 'AI models for specific tasks',
  description:
    'We use large language models (LLMs) to pull details from requests, draft service reports, and search approved documents with links to the sources.',
  details: [
    {
      title: 'Hosted and local models',
      text: 'We can evaluate hosted options such as OpenAI GPT, Anthropic Claude, and Google Gemini against your data rules, cost, and response time. Our field service prototype supports running Qwen3 locally through Ollama.',
    },
    {
      title: 'Structured outputs and retrieval',
      text: 'We validate the fields a model returns before they reach your systems. For document search, retrieval-augmented generation (RAG) gives the model approved source material to use in a draft answer.',
    },
    {
      title: 'Approval and testing',
      text: 'We test with examples from your workflow and flag missing or uncertain details. Your team approves sensitive replies, prices, and commitments before they go out.',
    },
  ],
} as const

export const services = [
  {
    slug: 'custom-software-digital-products',
    name: 'Custom Software & Digital Products',
    outcome: 'Give customers and staff one place to manage work.',
    summary:
      'We build web apps that replace spreadsheet trackers and shared inboxes. Start with the smallest version your customers or staff can use.',
    highlights: [
      'Customer portals for requests and status',
      'Staff dashboards with permissions and work queues',
      'Prototypes and first releases for new products',
    ],
  },
  {
    slug: 'websites-digital-experiences',
    name: 'Websites & Digital Experiences',
    outcome: 'Make it easy for customers to request a quote or book.',
    summary:
      'We build and rebuild service websites. A quote request or booking can go straight to the person or tool responsible for following up.',
    highlights: [
      'Responsive service pages and landing pages',
      'Quote forms, booking flows, and confirmations',
      'Search setup with page titles, sitemaps, and redirects',
    ],
  },
  {
    slug: workflowAutomationSlug,
    name: 'Workflow Automation & AI',
    outcome: 'Cut repeat work and keep decisions with your team.',
    summary:
      'Extract details from incoming requests, route them to the right person, and draft replies or reports for review.',
    highlights: [
      'Intake rules and request routing',
      'LLM integration and staff review',
      'Follow-up reminders and flags for missing details',
    ],
  },
  {
    slug: 'systems-integrations',
    name: 'Systems & Integrations',
    outcome: 'Keep customer records and schedules in sync.',
    summary:
      'Connect bookings, customer records, and job status across your tools. We define where each record lives and how to handle a failed update.',
    highlights: [
      'CRM, calendar, and form connections',
      'API integrations and field mapping',
      'Duplicate checks and retries for failed updates',
    ],
  },
] as const satisfies readonly Service[]
