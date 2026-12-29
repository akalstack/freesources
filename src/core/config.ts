import project from '../../freesources.config.json';

/** Name, domain and repository live in freesources.config.json only. */
export const PROJECT = project;
export const REPO_URL = `https://github.com/${project.repo}`;
export const DATA_URL = `${project.siteUrl}/data`;

export const CATEGORIES = {
  'ai-text': 'AI text',
  'ai-coding': 'AI coding',
  'ai-image': 'AI images',
  'text-to-speech': 'Text to speech',
  'speech-to-text': 'Speech to text',
  'realtime-voice': 'Live and realtime AI',
  embeddings: 'Embeddings and reranking',
  'web-search': 'Web search and scraping',
  compute: 'Compute and functions',
  gpu: 'GPUs and notebooks',
  hosting: 'Web hosting',
  database: 'Databases',
  'vector-database': 'Vector databases',
  storage: 'File storage',
  queue: 'Queues and jobs',
  email: 'Email',
  auth: 'Sign-in and bot checks',
  ci: 'CI and code hosting',
  monitoring: 'Monitoring and analytics',
  cloud: 'Whole clouds',
} as const;
export type CategoryId = keyof typeof CATEGORIES;
export const CATEGORY_IDS = Object.keys(CATEGORIES) as CategoryId[];

export const KINDS = {
  'always-free': 'Always free',
  'trial-credit': 'Trial or one-time credit',
  'included-with-plan': 'Included with a paid plan',
  program: 'Students, open source or startups',
} as const;
export type KindId = keyof typeof KINDS;
export const KIND_IDS = Object.keys(KINDS) as KindId[];
