import { PROJECT } from '../../core/config.ts';
import { SITE } from './site.ts';

export const NPX = `npx -y ${PROJECT.npm}`;
export const SETUPS: { id: string; label: string; steps: { title: string; code: string }[] }[] = [
  { id: 'claude', label: 'Claude Code', steps: [{ title: 'Skill', code: `npx skills add ${PROJECT.repo} -a claude-code` }, { title: 'Or MCP server', code: `claude mcp add --scope user ${PROJECT.name} -- ${NPX}` }] },
  { id: 'codex', label: 'Codex', steps: [{ title: 'Skill', code: `npx skills add ${PROJECT.repo} -a codex` }, { title: 'Or MCP server', code: `codex mcp add ${PROJECT.name} -- ${NPX}` }] },
  { id: 'cursor', label: 'Cursor', steps: [{ title: 'Add to ~/.cursor/mcp.json', code: JSON.stringify({ mcpServers: { [PROJECT.name]: { command: 'npx', args: ['-y', PROJECT.npm] } } }, null, 2) }] },
  { id: 'other', label: 'Other', steps: [{ title: 'Command for any MCP client', code: NPX }, { title: 'Or read the data', code: `curl ${SITE}/data/offers.json` }] },
];
