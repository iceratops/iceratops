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
    outcome: 'Give your team a tool built for the job it needs to do.',
    summary:
      'Purpose-built applications and platforms for customer, operational, and product needs, scoped around a clear outcome.',
    highlights: [
      'Web applications and internal tools',
      'Customer and operational platforms',
      'Product prototypes and focused MVPs',
    ],
  },
  {
    slug: 'websites-digital-experiences',
    name: 'Websites & Digital Experiences',
    outcome: 'Make it easy for customers to request a quote or book.',
    summary:
      'Modern websites and front ends built to communicate clearly, support useful inquiry paths, and stay maintainable.',
    highlights: [
      'Responsive websites and redesigns',
      'Conversion and inquiry paths',
      'Accessible, maintainable front ends',
    ],
  },
  {
    slug: workflowAutomationSlug,
    name: 'Workflow Automation & AI',
    outcome: 'Cut repeat work and keep decisions with your team.',
    summary:
      'Extract details from incoming requests, route them to the right person, and draft replies or reports for review.',
    highlights: [
      'Inquiry and request workflows',
      'LLM integration and staff review',
      'Process visibility and documented handoffs',
    ],
  },
  {
    slug: 'systems-integrations',
    name: 'Systems & Integrations',
    outcome: 'Keep customer records and schedules in sync.',
    summary:
      'Integrations and cloud-connected applications that move information reliably between the platforms your team uses.',
    highlights: [
      'API and platform integrations',
      'Reliable data flows',
      'Modernization of fragmented processes',
    ],
  },
] as const satisfies readonly Service[]
