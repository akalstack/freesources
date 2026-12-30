import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// The same "@" as in tsconfig.json, which shadcn components import from.
export default defineConfig({ resolve: { alias: { '@': fileURLToPath(new URL('./src/site', import.meta.url)) } } });
