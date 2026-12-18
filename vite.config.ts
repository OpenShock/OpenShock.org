/// <reference types="vitest/config" />
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import adapterCloudflare from '@sveltejs/adapter-cloudflare';
import adapterNode from '@sveltejs/adapter-node';
import { type Config as KitConfig, sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import * as child_process from 'node:child_process';
import { env } from 'node:process';
import license from 'rollup-plugin-license';
import { type Plugin, type PluginOption, type UserConfig, defineConfig } from 'vite';
import devtoolsJson from 'vite-plugin-devtools-json';

type KitConfigParam = Parameters<typeof sveltekit>[0];

// CspDirectives itself isn't exported by @sveltejs/kit — derive it from the
// (exported) KitConfig type instead of duplicating its shape here.
type CspDirectives = NonNullable<NonNullable<KitConfig['csp']>['directives']>;

function jsBannerPlugin(banner: string): Plugin {
  // Matches preserved/legal comment markers that OXC's minifier strips when
  // `output.comments.legal === false`: `/*!` starts, plus `@license`,
  // `@preserve`, and `@cc_on` JSDoc annotations.
  const LEGAL_COMMENT_RE = /\/\*!|@(?:license|preserve|cc_on)\b/;
  const modulesWithLegal = new Set<string>();

  return {
    name: 'js-banner',
    enforce: 'post',
    buildStart() {
      modulesWithLegal.clear();
    },
    transform(code, id) {
      if (LEGAL_COMMENT_RE.test(code)) {
        modulesWithLegal.add(id);
      }
      return null;
    },
    generateBundle(_, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const hasLegal = Object.keys(chunk.modules).some((id) => modulesWithLegal.has(id));
        if (hasLegal) {
          chunk.code = banner + '\n' + chunk.code;
          // The banner adds one generated line — shift the sourcemap mappings down
          // by one to match (a leading ';' is an empty line in the VLQ encoding).
          if (chunk.map) {
            chunk.map.mappings = ';' + chunk.map.mappings;
          }
        }
      }
    },
  };
}

const isTruthy = (value?: string) => value === 'true' || value === '1';

// ---------------------------------------------------------------------------
// SvelteKit configuration. SvelteKit 3 no longer reads svelte.config.js; the
// config is passed to the sveltekit() plugin instead.
// ---------------------------------------------------------------------------

// Determine if we are running on Cloudflare (Pages or Workers Builds)
const isGithubActions = isTruthy(env.GITHUB_ACTIONS);
const isCloudflarePages = isTruthy(env.CF_PAGES);
const isCloudflareWorkers = isTruthy(env.WORKERS_CI);
const isCloudflare = isCloudflarePages || isCloudflareWorkers;
const isDocker = isTruthy(env.DOCKER);

function getGitHash(): string | undefined {
  if (isGithubActions) return env.GITHUB_SHA;
  if (isCloudflarePages) return env.CF_PAGES_COMMIT_SHA;
  if (isCloudflareWorkers) return env.WORKERS_CI_COMMIT_SHA;
  if (isDocker) return env.GIT_COMMIT_SHA;

  return child_process.execSync('git rev-parse HEAD').toString().trim();
}

const commitHash = getGitHash();

// kit options sit at the top level here — the only layout difference to svelte.config.js.
const sveltekitConfig: KitConfigParam = {
  preprocess: vitePreprocess(),
  compilerOptions: {
    runes: true,
  },
  // Use the appropriate adapter
  adapter: isCloudflare ? adapterCloudflare() : adapterNode(),
  csp: {
    // Every page is prerendered (see src/routes/+layout.ts), so the CSP ships as a
    // <meta> tag and has to use hashes — a nonce can't be fixed at build time.
    mode: 'hash',
    directives: {
      'default-src': ['self'],
      // Only origins the site actually talks to. The meta-tag CSP cannot carry
      // frame-ancestors, so clickjacking protection lives in the root _headers file.
      'connect-src': [
        'self',
        'https://repo.openshock.org', // desktop module list
        'https://cloudflareinsights.com', // Web Analytics beacon
      ],
      'img-src': [
        'self',
        'data:',
        'https://openshock.org',
        'https://*.openshock.org', // module icons from the desktop repo
      ],
      'script-src': ['self', 'https://static.cloudflareinsights.com'],
      // inline style attributes (e.g. the data-sveltekit wrapper)
      'style-src': ['self', 'unsafe-inline'],
      'font-src': ['self'],
      // Not covered by default-src: without these, injected markup could rebase
      // relative URLs or post forms to another origin.
      'base-uri': ['self'],
      'form-action': ['self'],
      'object-src': ['none'],
    } as CspDirectives,
  },
  paths: {
    // Link assets as `/_app/...` instead of relative to the page (`../_app/...`). Cloudflare serves
    // 404.html at whatever URL was requested, so on e.g. /de/a/b relative links would resolve to
    // /de/a/_app/... and the 404 page would load without its CSS and JS.
    relative: false,
    // `url.origin` while prerendering. Absolute links to it (the hreflang alternates in
    // +layout.svelte) are crawled too, which is how every locale's copy of each page is built.
    origin: 'https://openshock.org',
  },
  version: {
    name: commitHash,
  },
};

export default defineConfig(({ mode }) => {
  return {
    build: {
      rolldownOptions: {
        output: {
          comments: { legal: false },
        },
        optimization: {
          inlineConst: { pass: 2 },
        },
        treeshake:
          mode === 'production'
            ? { manualPureFunctions: ['console.log', 'console.debug', 'console.trace'] }
            : undefined,
      },
    },
    plugins: [
      jsBannerPlugin('/*! For licenses information, see LICENSES.txt */'),
      tailwindcss(),
      sveltekit(sveltekitConfig),
      // Options live in project.inlang/paraglide.config.ts, shared with the `paraglide-js` CLI.
      paraglideVitePlugin({ project: './project.inlang' }),
      // svelte-core's own catalog, so its messages recompile in dev and build too. `outdir` is
      // explicit because the plugin resolves the config file's relative outdir against this root.
      paraglideVitePlugin({
        project: './packages/svelte-core/project.inlang',
        outdir: './packages/svelte-core/src/lib/paraglide',
      }),
      devtoolsJson(),
      license({
        thirdParty: {
          includePrivate: true,
          includeSelf: true,
          multipleVersions: true,
          output: {
            file: './.svelte-kit/output/client/LICENSES.txt', // TODO: This seems like a hack, check if theres a better way...
          },
        },
      }) as PluginOption, // TODO: Figure out why typescript thinks this is incompatible ("as PluginOption" is mandatory for svelte check to succeed)
    ],
    server: {
      forwardConsole: true,
      // `@openshock/svelte-core` is a workspace package consumed from source. pnpm
      // symlinks it into node_modules, but Vite resolves symlinks to their real path
      // (packages/svelte-core/src/...), which falls outside SvelteKit's default
      // fs.allow list. Allow the package dir so its source modules can be served.
      fs: { allow: ['./packages/svelte-core'] },
    },
    test: {
      // A test that runs no assertions fails instead of silently passing.
      expect: { requireAssertions: true },
      projects: [
        {
          extends: true,
          test: {
            name: 'unit',
            environment: 'node',
            include: ['src/**/*.{test,spec}.{js,ts}'],
            exclude: ['src/**/*.{test,spec}.{component,svelte}.{js,ts}'],
          },
        },
        {
          extends: true,
          // Resolve Svelte to its browser (client) build so that `mount` and
          // other client-only APIs are available in the jsdom test environment.
          resolve: { conditions: ['browser', 'module', 'svelte', 'development', 'production'] },
          test: {
            name: 'components',
            environment: 'jsdom',
            include: ['src/**/*.{test,spec}.{component,svelte}.{js,ts}'],
            setupFiles: ['./vitest.setup.ts'],
          },
        },
      ],
    },
  } satisfies UserConfig;
});
