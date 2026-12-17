import { getLocale, getTextDirection, setLocale } from '#lib/paraglide/runtime.js';
import { paraglideMiddleware } from '#lib/paraglide/server.js';
import { initCoreI18n } from '@openshock/svelte-core/i18n';
import type { Handle } from '@sveltejs/kit/hooks';

// svelte-core renders strings of its own from its own catalog. Point its runtime at ours so
// they follow the page's locale while rendering and prerendering.
initCoreI18n({ getLocale, setLocale });

// SvelteKit's hash-based CSP <meta> would block the scripts Cloudflare injects into its error
// pages (challenge widgets), so the templates in routes/cf-errors ship without one.
const CSP_META = /<meta http-equiv="content-security-policy"[^>]*>/i;

/**
 * Resolves the request's locale and scopes it to this request, so `getLocale()` and message
 * functions return it while rendering.
 * Also fills the `%lang%` and `%dir%` placeholders in app.html.
 */
export const handle: Handle = ({ event, resolve }) =>
  paraglideMiddleware(event.request, ({ request, locale }) =>
    resolve(
      { ...event, request },
      {
        transformPageChunk: ({ html }) => {
          html = html.replace('%lang%', locale).replace('%dir%', getTextDirection(locale));
          return event.route.id?.startsWith('/cf-errors/') ? html.replace(CSP_META, '') : html;
        },
      }
    )
  );
