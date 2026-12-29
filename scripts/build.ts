import { build, type BuildOptions } from 'esbuild';
import { buildDataset } from '../src/core/data.ts';

// Both files are committed and hold a copy of the data, so the skill and the MCP server work
// without an install step, and still answer when the website cannot be reached.
const shared: BuildOptions = {
  bundle: true, platform: 'node', format: 'esm', target: 'node20', legalComments: 'inline', logLevel: 'info', minifySyntax: true, external: ['./data.ts'],
  define: { 'process.env.FREESOURCES_BUNDLED': '"1"', FREESOURCES_DATASET: JSON.stringify(buildDataset()) },
};
await Promise.all([
  build({ ...shared, entryPoints: ['src/cli/main.ts'], outfile: 'skills/freesources/scripts/freesources.mjs', banner: { js: '// Generated from src/cli/main.ts by `npm run bundle`. Do not edit.' } }),
  build({
    ...shared, entryPoints: ['src/mcp/server.ts'], outfile: 'dist/freesources-mcp.mjs',
    banner: { js: "#!/usr/bin/env node\n// Generated from src/mcp/server.ts by `npm run bundle`. Do not edit.\nimport { createRequire } from 'node:module';\nconst require = createRequire(import.meta.url);" },
  }),
]);
