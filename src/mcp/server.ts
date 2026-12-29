import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import manifest from '../../package.json';
import { CATEGORY_IDS, KIND_IDS, PROJECT } from '../core/config.ts';
import { Service } from '../core/service.ts';

// Some clients decide from the first 512 characters, so the rules come first.
const INSTRUCTIONS = `Free tiers and free credits of real services, with exact limits read from official pages.
1. The user wants something free, or asks what a free plan includes: call find_free_offer or get_offer before answering. Free limits change often and your memory of them is likely out of date.
2. Give the limit, its source URL and the checked date. Repeat any stale warning. Never invent a missing number.
3. Say when a card is required.`;

const service = new Service();
const annotations = { readOnlyHint: true, openWorldHint: true };
const answer = async (work: Promise<Record<string, unknown>>) => ({ content: [{ type: 'text' as const, text: JSON.stringify(await work) }] });

function createServer(): McpServer {
  const server = new McpServer({ name: PROJECT.name, title: PROJECT.displayName, version: manifest.version }, { instructions: INSTRUCTIONS });

  server.registerTool('find_free_offer', {
    title: 'Find a free offer by need',
    description: 'Find free tiers and free credits for a need, such as "free text to speech API, no card" or "Postgres for a side project". Covers AI models and APIs, hosting, databases, storage, email, CI, monitoring, sign-in and clouds. Call before recommending a free plan from memory.',
    inputSchema: z.object({
      need: z.string().min(1).max(300).describe('The need in plain words. "no card" is understood'),
      category: z.enum(CATEGORY_IDS as [string, ...string[]]).optional(),
      kind: z.enum(KIND_IDS as [string, ...string[]]).optional().describe('always-free, trial-credit, included-with-plan, or program for students, open source and startups'),
      noCard: z.boolean().optional().describe('Only offers whose provider states that no credit or debit card is needed'),
      commercialUse: z.boolean().optional().describe('Leave out offers that forbid or restrict commercial use'),
      limit: z.number().int().min(1).max(25).optional().describe('Default 6'),
    }),
    annotations,
  }, (args) => answer(service.find(args)));

  server.registerTool('get_offer', {
    title: 'Get one free offer',
    description: 'Every limit of one offer with the official source and the exact words behind it, plus card, commercial use, data training, what happens at the limit, and how an agent connects. Call before you use or quote a free tier.',
    inputSchema: z.object({ id: z.string().min(1).max(120).describe('Offer id or name, such as "cloudflare-r2" or "Neon Free"') }),
    annotations,
  }, (args) => answer(service.get(args.id)));

  server.registerTool('compare_offers', {
    title: 'Compare free offers',
    description: 'Put 2 to 6 offers side by side: limits, card, commercial use, training and what happens at the limit.',
    inputSchema: z.object({ ids: z.array(z.string().min(1).max(120)).min(2).max(6).describe('Offer ids or names') }),
    annotations,
  }, (args) => answer(service.compare(args.ids)));

  return server;
}

serveStdio(createServer);
