import { globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import project from './freesources.config.json';
import { headersFile } from './src/site/headers.ts';

/** The website: static pages in site-dist/. React only draws them at build time, so no page downloads it. */
export default defineConfig({
  site: project.siteUrl,
  srcDir: './src/site',
  publicDir: './src/site/public',
  outDir: './site-dist',
  trailingSlash: 'always',
  // The content security policy allows only our own files, so nothing may be written into the page itself.
  build: { assets: 'assets', inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
  integrations: [
    react(),
    {
      name: 'finish',
      hooks: {
        'astro:build:done': ({ dir }) => {
          writeFileSync(new URL('_headers', dir), headersFile());
          const files = (pattern: string) => globSync(pattern, { cwd: fileURLToPath(dir) });
          // The React integration always writes its browser runtime, which no page loads. The browser would refuse inline code.
          for (const file of files('assets/client.*.js')) rmSync(new URL(file, dir));
          for (const file of files('**/*.html')) {
            const found = readFileSync(new URL(file, dir), 'utf8').match(/<astro-island|<style|<[a-z][^>]* style=|<script(?![^>]*(?: src=| type="application\/json"))[^>]*>|assets\/client\./);
            if (found) throw new Error(`${file} has ${found[0].slice(0, 80)}, which the content security policy blocks or which loads React.`);
          }
        },
      },
    },
  ],
});
