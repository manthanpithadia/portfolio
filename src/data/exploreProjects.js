export const EXPLORE_PROJECTS = [
  {
    id: 'whatsapp-business',
    title: 'WhatsApp Business Automation',
    category: 'Customer support',
    status: 'Concept',
    description:
      'Receive WhatsApp enquiries, answer common questions and collect lead details through an automated workflow.',
    stack: ['n8n', 'WhatsApp Business API', 'AI API'],
    flow: ['Message', 'Classify', 'Reply'],
    problems: [
      'Missed enquiries outside working hours',
      'Manual replies to repetitive questions',
      'Lead details scattered across chats',
    ],
    deliverables: [
      'Automated enquiry routing',
      'FAQ response workflow',
      'Lead capture and human handoff',
    ],
    extras: [
      'WhatsApp messaging charges, if applicable',
      'AI API usage',
      'Hosting and database, if required',
    ],
    learning:
      'Planned experiment: explore message templates, webhook handling, and human escalation.',
    theme: 'mint',
    setup: 'Quote pending',
    monthly: 'Quote pending',
    dashboard: 'Optional',
    database: 'Optional',
    pricingNote: 'Pricing will be confirmed after testing and defining the scope.',
  },
  {
    id: 'forms-to-sheets',
    title: 'Smart Lead Capture',
    category: 'Sales & leads',
    status: 'Learning project',
    description:
      'Capture form submissions, validate enquiries and organize lead details in a Google Sheet.',
    stack: ['n8n', 'Google Forms', 'Google Sheets'],
    flow: ['Form', 'Validate', 'Sheets'],
    problems: [
      'Manual data entry from enquiries',
      'Incomplete or inconsistent lead information',
    ],
    deliverables: [
      'Form-to-spreadsheet workflow',
      'Input validation',
      'Organized lead records',
    ],
    extras: [
      'Hosting for n8n',
      'Google account or workspace charges, if applicable',
    ],
    learning:
      'Experimented with connecting form data and Google Sheets, validating project descriptions and preparing data for follow-ups.',
    theme: 'blue',
    setup: 'Not set',
    monthly: 'Not set',
    dashboard: 'Not included',
    database: 'Google Sheets',
    pricingNote: 'Pricing will be confirmed after testing and defining the scope.',
  },
  {
    id: 'daily-news',
    title: 'Daily AI News Digest',
    category: 'Content',
    status: 'Learning project',
    description:
      'Collect technology news, filter recent articles, generate short summaries and deliver them to Telegram.',
    stack: ['n8n', 'News API', 'Telegram', 'AI API'],
    flow: ['News', 'Summarize', 'Telegram'],
    problems: [
      'Time spent browsing news sources',
      'Difficulty keeping a consistent daily digest',
    ],
    deliverables: [
      'Article collection and filtering',
      'AI summary workflow',
      'Telegram delivery',
    ],
    extras: [
      'News provider limits and fees',
      'AI model usage',
      'n8n hosting',
    ],
    learning:
      'Explored merging article data, filtering recent stories, formatting Telegram captions and delivering messages.',
    theme: 'lavender',
    setup: 'Not set',
    monthly: 'Not set',
    dashboard: 'Not included',
    database: 'Not included',
    pricingNote: 'Pricing will be confirmed after testing and defining the scope.',
  },
  {
    id: 'audio-transcription',
    title: 'Audio to Text Assistant',
    category: 'AI assistants',
    status: 'Learning project',
    description:
      'Send an audio message to a Telegram bot and explore automatic transcription into readable text.',
    stack: ['n8n', 'Telegram', 'AI transcription'],
    flow: ['Audio', 'Transcribe', 'Text'],
    problems: [
      'Time spent manually transcribing recordings',
      'Hard-to-search voice notes',
    ],
    deliverables: [
      'Telegram audio workflow',
      'Transcription step',
      'Text delivery',
    ],
    extras: ['Transcription API usage', 'Hosting and optional storage'],
    learning:
      'Learning about audio file size limits, media handling and API failures.',
    theme: 'peach',
    setup: 'Not set',
    monthly: 'Not set',
    dashboard: 'Not included',
    database: 'Not included',
    pricingNote: 'Pricing will be confirmed after testing and defining the scope.',
  },
  {
    id: 'events-discovery',
    title: 'Community Event Discovery',
    category: 'Data & reporting',
    status: 'Learning project',
    description:
      'Explore collecting events by topic and location and presenting structured results for a community audience.',
    stack: ['n8n', 'Event data API', 'Telegram'],
    flow: ['Schedule', 'Events', 'Digest'],
    problems: [
      'Searching multiple event listings manually',
      'Inconsistent event data',
    ],
    deliverables: [
      'Event collection and normalization',
      'Filtering',
      'Structured event delivery',
    ],
    extras: ['Authorized event data provider subscription', 'Hosting'],
    learning:
      'Learned about data collection, deduplication, and the importance of licensing before commercial use.',
    theme: 'blue',
    setup: 'Not set',
    monthly: 'Not set',
    dashboard: 'Not included',
    database: 'Not included',
    pricingNote: 'Pricing will be confirmed after testing and defining the scope.',
  },
  {
    id: 'telegram-receiver',
    title: 'Telegram Bot Receiver',
    category: 'AI assistants',
    status: 'Learning project',
    description:
      'Receive incoming Telegram messages and route them to a workflow for further processing.',
    stack: ['n8n', 'Telegram', 'Webhook'],
    flow: ['Message', 'Route', 'Task'],
    problems: [
      'Manual monitoring of incoming messages',
      'Unstructured requests',
    ],
    deliverables: [
      'Message trigger',
      'Routing logic',
      'Foundation for additional workflows',
    ],
    extras: ['Hosting and HTTPS webhook setup'],
    learning:
      'Explored Telegram webhook setup and message handling during n8n development.',
    theme: 'mint',
    setup: 'Not set',
    monthly: 'Not set',
    dashboard: 'Not included',
    database: 'Not included',
    pricingNote: 'Pricing will be confirmed after testing and defining the scope.',
  },
];

export const THEME_COLORS = {
  blue: '#bfd8ff',
  mint: '#ccece3',
  lavender: '#e4dcff',
  peach: '#ffe4d4',
};

/**
 * Database-ready lookup helper.
 * Replace the body with a fetch/Supabase/Firebase call when connecting a backend.
 */
export async function getProjectBySlug(slug) {
  return EXPLORE_PROJECTS.find((p) => p.id === slug || p.slug === slug) || null;
}
