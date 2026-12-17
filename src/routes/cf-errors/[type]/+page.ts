import { CF_ERROR_PAGES, isCfErrorPageType } from '#lib/cf-errors.js';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

// Cloudflare inlines these pages and injects its own scripts (challenge widgets), so they ship
// without the app's JavaScript. hooks.server.ts also drops their CSP for the same reason.
export const csr = false;

export const entries: EntryGenerator = () => Object.keys(CF_ERROR_PAGES).map((type) => ({ type }));

export const load: PageLoad = ({ params }) => {
  if (!isCfErrorPageType(params.type)) error(404);
  return { type: params.type };
};
