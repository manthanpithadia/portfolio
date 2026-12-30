import { supabase } from '../lib/supabase';

export const EXPLORE_PROJECTS = [
  {
    id: 'whatsapp-business',
    slug: 'whatsapp-business',
    title: 'WhatsApp Business Automation',
    category: 'Customer support',
    status: 'Concept',
    description:
      'Receive WhatsApp enquiries, answer common questions and collect lead details through an automated workflow.',
    stack: ['n8n', 'WhatsApp Business API', 'AI API'],
    tags: ['WhatsApp', 'AI agent', 'Automation'],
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
    slug: 'forms-to-sheets',
    title: 'Smart Lead Capture',
    category: 'Sales & leads',
    status: 'Learning project',
    description:
      'Capture form submissions, validate enquiries and organize lead details in a Google Sheet.',
    stack: ['n8n', 'Google Forms', 'Google Sheets'],
    tags: ['Forms', 'Data capture', 'Sheets'],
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
    slug: 'daily-news',
    title: 'Daily AI News Digest',
    category: 'Content',
    status: 'Learning project',
    description:
      'Collect technology news, filter recent articles, generate short summaries and deliver them to Telegram.',
    stack: ['n8n', 'News API', 'Telegram', 'AI API'],
    tags: ['News', 'AI summarization', 'Telegram'],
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
    slug: 'audio-transcription',
    title: 'Audio to Text Assistant',
    category: 'AI assistants',
    status: 'Learning project',
    description:
      'Send an audio message to a Telegram bot and explore automatic transcription into readable text.',
    stack: ['n8n', 'Telegram', 'AI transcription'],
    tags: ['Audio', 'Transcription', 'AI'],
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
    slug: 'events-discovery',
    title: 'Community Event Discovery',
    category: 'Data & reporting',
    status: 'Learning project',
    description:
      'Explore collecting events by topic and location and presenting structured results for a community audience.',
    stack: ['n8n', 'Event data API', 'Telegram'],
    tags: ['Events', 'Event data', 'Automation'],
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
    slug: 'telegram-receiver',
    title: 'Telegram Bot Receiver',
    category: 'AI assistants',
    status: 'Learning project',
    description:
      'Receive incoming Telegram messages and route them to a workflow for further processing.',
    stack: ['n8n', 'Telegram', 'Webhook'],
    tags: ['Telegram', 'Task automation', 'Webhook'],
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

const STAGE_LABELS = {
  concept: 'Concept',
  learning_project: 'Learning project',
  tested_prototype: 'Tested prototype',
  client_case_study: 'Client case study',
};

export function mapSupabaseProject(row) {
  let thumbnailUrl = null;
  if (row.thumbnail_path && supabase) {
    const { data } = supabase.storage
      .from('project-media')
      .getPublicUrl(row.thumbnail_path);
    thumbnailUrl = data?.publicUrl || null;
  }

  return {
    id: row.slug || row.id,
    slug: row.slug || row.id,
    title: row.title,
    category: row.category || 'Operations',
    status: STAGE_LABELS[row.stage] || row.stage || 'Learning project',
    description: row.short_description || row.overview || '',
    tags: Array.isArray(row.tags) ? row.tags : [],
    stack: Array.isArray(row.tags) ? row.tags : [],
    flow: ['Trigger', 'Workflow', 'Action'],
    problems: Array.isArray(row.business_problems) ? row.business_problems : [],
    deliverables: Array.isArray(row.benefits) ? row.benefits : [],
    extras: [],
    learning: row.lessons_learned || row.overview || '',
    videoUrl: row.video_url || '',
    infographicHtml: row.infographic_html || '',
    thumbnailUrl,
    thumbnailAlt: row.thumbnail_alt || row.title,
    theme: 'blue',
    setup: row.setup_cost || 'Quote pending',
    monthly: row.monthly_fee || 'Quote pending',
    extras: Array.isArray(row.client_subscription_costs) ? row.client_subscription_costs : [],
    finalDeliverables: Array.isArray(row.final_deliverables) ? row.final_deliverables : [],
    pricingNote: 'Pricing will be confirmed after testing and defining the scope.',
  };
}

export async function fetchPublishedProjects() {
  if (!supabase) return EXPLORE_PROJECTS;

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('status', 'published')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) {
    return EXPLORE_PROJECTS;
  }

  return data.map(mapSupabaseProject);
}

export async function getProjectBySlug(slug) {
  if (supabase) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (!error && data) {
      return mapSupabaseProject(data);
    }
  }

  return EXPLORE_PROJECTS.find((p) => p.id === slug || p.slug === slug) || null;
}
