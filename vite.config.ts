import adapterCloudflare from '@sveltejs/adapter-cloudflare';
import adapterNode from '@sveltejs/adapter-node';
/// <reference types="vitest/config" />
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { playwright } from '@vitest/browser-playwright';
import * as child_process from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import license from 'rollup-plugin-license';
import { type PluginOption, defineConfig } from 'vite';

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const isCloudflare = process.env.CF_PAGES === '1';
const isDocker = process.env.DOCKER === 'true';

// Use the appropriate adapter
const adapter = isCloudflare ? adapterCloudflare : adapterNode;

function getGitHash() {
  if (isGithubActions) return process.env.GITHUB_SHA;
  if (isCloudflare) return process.env.CF_COMMIT_SHA;
  if (isDocker) return process.env.GIT_COMMIT_SHA;

  return child_process.execSync('git rev-parse HEAD').toString().trim();
}

const commitHash = getGitHash();

// SvelteKit's CSP only hashes the scripts it injects itself, so allow-list app.html's inline
// scripts (the pre-paint theme script) by hashing them here. Browsers normalize CRLF and lone CR
// to LF before hashing, so do the same, or a Windows checkout (core.autocrlf) blocks the script.
const appHtmlScriptHashes = [
  ...readFileSync('src/app.html', 'utf8')
    .replace(/\r\n?/g, '\n')
    .matchAll(/<script>([\s\S]*?)<\/script>/g),
].map(([, code]) => `sha256-${createHash('sha256').update(code!).digest('base64')}` as const);

export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';

  return {
    build: {
      target: 'es2022',
    },
    plugins: [
      enhancedImages(),
      tailwindcss(),
      sveltekit({
        preprocess: vitePreprocess(),
        inspector: mode === 'development',
        compilerOptions: { runes: true, modernAst: true },
        version: { name: commitHash },
        adapter: adapter(),
        csp: {
          mode: 'hash',
          // Only origins the site actually talks to. The meta-tag CSP cannot carry
          // frame-ancestors, so clickjacking protection lives in static/_headers.
          directives: {
            'default-src': ['self'],
            'connect-src': [
              'self',
              'https://repo.openshock.org' /* desktop module list */,
              'https://cloudflareinsights.com' /* Web Analytics beacon */,
            ],
            'img-src': [
              'self',
              'data:',
              'https://openshock.org',
              'https://*.openshock.org' /* module icons from the desktop repo */,
            ],
            'script-src': ['self', 'https://static.cloudflareinsights.com', ...appHtmlScriptHashes],
            'style-src': [
              'self',
              'unsafe-inline' /* inline style attributes (e.g. data-sveltekit wrapper) */,
            ],
            'font-src': ['self'],
            // Not covered by default-src: without these, injected markup could rebase
            // relative URLs or post forms to another origin.
            'base-uri': ['self'],
            'form-action': ['self'],
            'object-src': ['none'],
          },
        },
      }),

      license({
        thirdParty: {
          includePrivate: true,
          includeSelf: true,
          multipleVersions: true,
          output: {
            file: './.svelte-kit/output/client/LICENSES.txt' /* TODO: This seems like a hack, check if theres a better way... */,
          },
        },
      }) as PluginOption,
    ],
    test: {
      expect: { requireAssertions: true },
      projects: [
        {
          extends: './vite.config.ts',
          test: {
            name: 'client',
            browser: {
              enabled: true,
              provider: playwright(),
              instances: [{ browser: 'chromium', headless: true }],
            },
            include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
            exclude: ['src/lib/server/**'],
          },
        },
        {
          extends: './vite.config.ts',
          test: {
            name: 'server',
            environment: 'node',
            include: ['src/**/*.{test,spec}.{js,ts}'],
            exclude: ['src/**/*.svelte.{test,spec}.{js,ts}'],
          },
        },
      ],
    },
    esbuild: {
      legalComments: 'none',
      banner: '/*! For licenses information, see LICENSES.txt */',
      drop: isProduction ? ['debugger'] : [],
      pure: isProduction ? ['console.log', 'console.debug', 'console.trace'] : [],
    },
  };
});
