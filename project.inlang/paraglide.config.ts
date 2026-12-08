import { defineConfig } from '@inlang/paraglide-js';

export default defineConfig({
  outdir: './src/lib/paraglide',
  emitTsDeclarations: true,
  // Pinned so the CLI (used by `check`) and the Vite plugin emit the same layout.
  outputStructure: 'message-modules',
  // Every page is prerendered, so the locale has to live in the URL: a cookie or the
  // Accept-Language header can't pick between static files. The base locale keeps
  // unprefixed paths; other locales are served under `/{locale}/...` (see src/hooks.ts).
  strategy: ['url', 'baseLocale'],
});
