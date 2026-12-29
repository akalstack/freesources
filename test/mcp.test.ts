import { execFile } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildDataset } from '../src/core/data.ts';

const folder = mkdtempSync(join(tmpdir(), 'freesources-'));
writeFileSync(join(folder, 'offers.json'), JSON.stringify(buildDataset()));
const env = { ...process.env, FREESOURCES_DATA: folder } as Record<string, string>;
const client = new Client({ name: 'test', version: '1.0.0' });

beforeAll(() => client.connect(new StdioClientTransport({ command: process.execPath, args: ['node_modules/tsx/dist/cli.mjs', 'src/mcp/server.ts'], env })), 30_000);
afterAll(() => client.close());

const call = async (name: string, args: Record<string, unknown>) => {
  const result = await client.callTool({ name, arguments: args });
  return JSON.parse((result.content as { text: string }[])[0]!.text);
};

describe('MCP server', () => {
  it('lists three read-only tools', async () => {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(['compare_offers', 'find_free_offer', 'get_offer']);
    expect(tools.every((t) => t.annotations?.readOnlyHint)).toBe(true);
  });
  it('answers with sources and dates', async () => {
    const found = await call('find_free_offer', { need: 'free text to speech API, no card' });
    expect(found.offers[0]).toMatchObject({ card: 'Not needed', checkedAt: expect.stringMatching(/^\d{4}-/) });
    const { offer } = await call('get_offer', { id: 'cloudflare-r2' });
    expect(offer.card.answer).toBe('Required');
    expect(offer.limits[0].source).toMatch(/^https:\/\/developers\.cloudflare\.com/);
    expect((await call('compare_offers', { ids: ['neon-free', 'turso-free'] })).offers).toHaveLength(2);
  });
});

it('the command line answers too, and still works offline', async () => {
  const run = promisify(execFile);
  const cli = ['node_modules/tsx/dist/cli.mjs', 'src/cli/main.ts'];
  const { stdout } = await run(process.execPath, [...cli, 'get', 'neon-free'], { env });
  expect(JSON.parse(stdout).offer.id).toBe('neon-free');
  const offline = await run(process.execPath, [...cli, 'get', 'neon-free'], { env: { ...env, FREESOURCES_DATA: 'https://127.0.0.1:9/data', XDG_CACHE_HOME: folder } });
  expect(JSON.parse(offline.stdout)).toMatchObject({ found: true, problem: expect.stringContaining('saved copy') });
}, 30_000);
