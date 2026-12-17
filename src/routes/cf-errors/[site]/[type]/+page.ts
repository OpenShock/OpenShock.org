import {
  CF_ERROR_PAGES,
  CF_ERROR_SITES,
  isCfErrorPageType,
  isCfErrorSite,
} from '#lib/cf-errors.js';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

// The same pages for the other OpenShock zones; see ../../[type]/+page.ts.
export const csr = false;

export const entries: EntryGenerator = () =>
  Object.keys(CF_ERROR_SITES).flatMap((site) =>
    Object.keys(CF_ERROR_PAGES).map((type) => ({ site, type }))
  );

export const load: PageLoad = ({ params }) => {
  if (!isCfErrorSite(params.site) || !isCfErrorPageType(params.type)) error(404);
  return { site: params.site, type: params.type };
};
