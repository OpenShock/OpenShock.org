/**
 * Cloudflare's custom error pages (dashboard: Error Pages), one per page type there, for each
 * OpenShock zone. They are prerendered to /cf-errors/<type> for openshock.org and to
 * /cf-errors/<site>/<type> for the other zones, which differ only in where "Back to home" goes.
 * Cloudflare fetches a page's URL once, inlines its CSS and serves its saved copy, so re-fetch the
 * pages in the dashboard after changing anything they use.
 *
 * Cloudflare replaces the `::TOKEN::` placeholders when it serves a page. A page type that has a
 * required token (the challenge widget or Cloudflare's error details) is rejected without it.
 * https://developers.cloudflare.com/rules/custom-errors/reference/error-tokens/
 *
 * Challenge pages use `::CF_WIDGET_BOX::`, which Cloudflare replaces for every challenge type.
 * The older `::CAPTCHA_BOX::` / `::IM_UNDER_ATTACK_BOX::` were left unreplaced on managed
 * challenges. It must appear exactly once, and the page must not block /cdn-cgi/challenge-platform/.
 * https://developers.cloudflare.com/cloudflare-challenges/challenge-types/challenge-pages/additional-configuration/
 *
 * English only: Cloudflare serves one page per type, whatever the visitor's language.
 */
/** Zones other than openshock.org that use these pages, by URL segment, with their home page. */
export const CF_ERROR_SITES = {
  app: 'https://openshock.app/',
  dev: 'https://openshock.dev/',
} as const;

export type CfErrorSite = keyof typeof CF_ERROR_SITES;

export const isCfErrorSite = (site: string): site is CfErrorSite =>
  Object.hasOwn(CF_ERROR_SITES, site);

export const cfErrorHome = (site?: CfErrorSite) =>
  site ? CF_ERROR_SITES[site] : 'https://openshock.org/';

export interface CfErrorPage {
  title: string;
  text: string;
  /** Status code shown large, for page types that always return the same one. */
  code?: string;
  /** Page-specific token, rendered where Cloudflare should put its widget or error details. */
  token?: string;
  /** Which links to offer; challenge pages have none, as the visitor should finish the check. */
  actions?: 'home' | 'status';
}

const challenge = {
  title: 'Quick check',
  text: 'Before you continue, please confirm you are human. This only takes a moment.',
  token: '::CF_WIDGET_BOX::',
} satisfies CfErrorPage;

const reportHint =
  'If you think this is a mistake, let us know on Discord and include the details below.';

export const CF_ERROR_PAGES = {
  'waf-block': {
    title: 'Request blocked',
    text: `This request looked automated, so it was stopped before it reached the site. ${reportHint}`,
    code: '403',
    actions: 'home',
  },
  'ip-block': {
    title: 'Access denied',
    text: `Requests from your network or region are blocked. ${reportHint}`,
    code: '403',
    actions: 'home',
  },
  'ip-challenge': challenge,
  '500': {
    title: 'Something went wrong',
    text: "Our server couldn't handle this request. This is usually temporary, so please try again in a few minutes, or check the service status for ongoing issues.",
    token: '::CLOUDFLARE_ERROR_500S_BOX::',
    actions: 'status',
  },
  '1000': {
    title: 'Something went wrong',
    text: "This request couldn't be completed because of a configuration problem on our side. If it keeps happening, let us know on Discord and include the details below.",
    token: '::CLOUDFLARE_ERROR_1000S_BOX::',
    actions: 'home',
  },
  'interactive-challenge': challenge,
  'managed-challenge': {
    ...challenge,
    text: "We're making sure your connection is secure. You may be asked to confirm you are human.",
  },
  'non-interactive-challenge': {
    title: 'Checking your browser',
    text: "This only takes a few seconds. You'll be sent on to the page automatically.",
    token: '::CF_WIDGET_BOX::',
  },
  'rate-limit': {
    title: 'Too many requests',
    text: "You've sent too many requests in a short time. Please wait a moment and try again.",
    code: '429',
    actions: 'home',
  },
} satisfies Record<string, CfErrorPage>;

export type CfErrorPageType = keyof typeof CF_ERROR_PAGES;

export const isCfErrorPageType = (type: string): type is CfErrorPageType =>
  Object.hasOwn(CF_ERROR_PAGES, type);
