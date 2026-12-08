import { localizeHref } from '#lib/paraglide/runtime.js';
import type { RouteId } from '$app/types';

/** A route ID, optionally with a fragment: `/desktop`, `/#features`. */
type RouteHref = RouteId | `${RouteId}#${string}`;

/**
 * A link to one of this site's routes in the current locale (`/de/desktop` on a German page).
 *
 * Use this rather than `resolve()`: kit's resolve() returns page-relative paths while rendering,
 * and Paraglide turns any href that doesn't start with `/` into an absolute URL on the build-time
 * origin, which would send preview deploys to production. The site is served from the root (no
 * `paths.base`), so a root-relative path works on any host.
 */
export function localizedHref(href: RouteHref): string {
  return localizeHref(href);
}
