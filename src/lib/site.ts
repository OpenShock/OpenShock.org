/** Public origin of the site. Link previews and the sitemap need absolute URLs. */
export const SITE_URL = 'https://openshock.org';

export const SITE_NAME = 'OpenShock';

export const SITE_DESCRIPTION =
  'OpenShock is an open-source platform designed to control various shocking devices over the internet, catering to all your masochistic needs!';

/** Square brand image used for Discord, X and other link previews. */
export const SITE_IMAGE = '/branding/Icon/Icon512.png';

/** Brand pink (--primary in app.css), also used as the browser and embed accent colour. */
export const THEME_COLOR = '#e14a6d';

/** Pages listed in the sitemap. Hidden or redirecting routes stay out. */
export const SITEMAP_PATHS = ['/', '/desktop'] as const;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}
