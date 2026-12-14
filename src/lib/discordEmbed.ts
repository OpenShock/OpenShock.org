/**
 * Discord component embeds: link previews built from Components V2 instead of Open Graph.
 * https://docs.discord.com/developers/link-previews/component-embeds
 *
 * Discord reads `<script id="discord:component-embed" type="application/json">` from the
 * server-rendered <head> (it runs no JavaScript) and falls back to the Open Graph tags when
 * the payload is missing or invalid. Some validation failures drop the preview entirely, so
 * only the fields Discord documents for embeds are modelled here.
 */

import { m } from '#lib/paraglide/messages.js';
import type { Locale } from '#lib/paraglide/runtime.js';
import { SITE_IMAGE, THEME_COLOR, absoluteUrl } from '#lib/site.js';

/** Discord rejects payloads over 3,000 bytes. Escape sequences count at full length. */
export const DISCORD_EMBED_MAX_BYTES = 3000;

/** At most 40 components, the top-level Container included. */
export const DISCORD_EMBED_MAX_COMPONENTS = 40;

interface MediaItem {
  url: string;
}

/** Only link buttons (style 5) are allowed; any other key invalidates the whole payload. */
export interface LinkButton {
  type: 2;
  style: 5;
  label: string;
  url: string;
}

export interface ActionRow {
  type: 1;
  components: LinkButton[];
}

export interface TextDisplay {
  type: 10;
  content: string;
}

export interface Thumbnail {
  type: 11;
  media: MediaItem;
  description?: string;
}

export interface Section {
  type: 9;
  components: TextDisplay[];
  accessory: Thumbnail | LinkButton;
}

export interface MediaGallery {
  type: 12;
  items: { media: MediaItem; description?: string }[];
}

export interface Separator {
  type: 14;
  divider?: boolean;
  spacing?: 1 | 2;
}

export type ContainerChild = ActionRow | TextDisplay | Section | MediaGallery | Separator;

export interface DiscordEmbed {
  component: {
    type: 17;
    accent_color?: number;
    components: ContainerChild[];
  };
}

export const linkButton = (label: string, url: string): LinkButton => ({
  type: 2,
  style: 5,
  label,
  url,
});

/** Counts every component in the payload, the Container included. */
export function countComponents(embed: DiscordEmbed): number {
  let count = 1;
  for (const child of embed.component.components) {
    count += 1;
    if (child.type === 1) count += child.components.length;
    if (child.type === 9) count += child.components.length + 1;
  }
  return count;
}

/**
 * Serializes an embed for an inline <script> data block. `<`, `>` and `&` are escaped so the
 * JSON can never close the tag or start an HTML comment.
 */
export function serializeDiscordEmbed(embed: DiscordEmbed): string {
  return JSON.stringify(embed).replace(
    /[<>&]/g,
    (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`
  );
}

interface EmbedContent {
  title: string;
  description: string;
  /** Large image under the text, path relative to the site root. */
  image: string;
  imageAlt: string;
  buttons: LinkButton[];
}

function buildEmbed({ title, description, image, imageAlt, buttons }: EmbedContent): DiscordEmbed {
  return {
    component: {
      type: 17,
      accent_color: parseInt(THEME_COLOR.slice(1), 16),
      components: [
        {
          type: 9,
          components: [{ type: 10, content: `## ${title}\n${description}` }],
          accessory: { type: 11, media: { url: absoluteUrl(SITE_IMAGE) } },
        },
        {
          type: 12,
          items: [{ media: { url: absoluteUrl(image) }, description: imageAlt }],
        },
        { type: 1, components: buttons },
      ],
    },
  };
}

type LocaleOption = { locale?: Locale };

export function homeEmbed(options: LocaleOption = {}): DiscordEmbed {
  return buildEmbed({
    title: m.meta_title({}, options),
    description: m.meta_description({}, options),
    image: '/images/frontend/dark/shockers-page.webp',
    imageAlt: 'OpenShock web app',
    buttons: [
      linkButton('OpenShock.app', 'https://openshock.app'),
      linkButton(m.nav_wiki({}, options), 'https://wiki.openshock.org'),
      linkButton('GitHub', 'https://github.com/OpenShock'),
      linkButton('Discord', 'https://discord.gg/OpenShock'),
    ],
  });
}

export function desktopEmbed(options: LocaleOption = {}): DiscordEmbed {
  return buildEmbed({
    title: 'OpenShock Desktop',
    description: m.desktop_meta_description({}, options),
    image: '/images/desktop/screenshot.webp',
    imageAlt: m.desktop_screenshot_alt({}, options),
    buttons: [
      linkButton(
        `${m.desktop_download_for({}, options)} ${m.desktop_download_platforms({}, options)}`,
        'https://github.com/OpenShock/Desktop/releases/latest'
      ),
      linkButton(m.desktop_view_on_github({}, options), 'https://github.com/OpenShock/Desktop'),
    ],
  });
}
