import { deLocalizeUrl } from '#lib/paraglide/runtime.js';
import type { Reroute } from '@sveltejs/kit/hooks';

// Localized paths (`/de/desktop`) map onto the same route as the base locale (`/desktop`).
export const reroute: Reroute = ({ url }) => deLocalizeUrl(url).pathname;
