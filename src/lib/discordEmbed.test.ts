import { describe, expect, it } from 'vitest';
import {
  DISCORD_EMBED_MAX_BYTES,
  DISCORD_EMBED_MAX_COMPONENTS,
  type DiscordEmbed,
  countComponents,
  desktopEmbed,
  homeEmbed,
  serializeDiscordEmbed,
} from './discordEmbed.js';
import { locales } from './paraglide/runtime.js';

const byteLength = (s: string) => new TextEncoder().encode(s).length;

function buttons(embed: DiscordEmbed) {
  return embed.component.components.flatMap((c) => (c.type === 1 ? c.components : []));
}

describe('serializeDiscordEmbed', () => {
  it('escapes characters that could break out of the script tag', () => {
    const json = serializeDiscordEmbed({
      component: { type: 17, components: [{ type: 10, content: '</script><!-- &' }] },
    });
    expect(json).not.toMatch(/[<>&]/);
    expect(JSON.parse(json).component.components[0].content).toBe('</script><!-- &');
  });
});

describe.each([
  ['home', homeEmbed],
  ['desktop', desktopEmbed],
])('%s embed', (_, build) => {
  it.each(locales)('fits Discord limits in %s', (locale) => {
    const embed = build({ locale });
    expect(byteLength(serializeDiscordEmbed(embed))).toBeLessThanOrEqual(DISCORD_EMBED_MAX_BYTES);
    expect(countComponents(embed)).toBeLessThanOrEqual(DISCORD_EMBED_MAX_COMPONENTS);
    for (const button of buttons(embed)) {
      expect(button.label.length).toBeGreaterThan(0);
      expect(button.label.length).toBeLessThanOrEqual(80);
      expect(button.url).toMatch(/^https:\/\//);
    }
  });
});
