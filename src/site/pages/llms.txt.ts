import { llmsTxt } from '../lib/llms.ts';
import { site } from '../lib/site.ts';

export const GET = () => new Response(llmsTxt(site));
