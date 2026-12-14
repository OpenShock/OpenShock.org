<script lang="ts">
  import { SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME, absoluteUrl } from '#lib/site.js';
  import { page } from '$app/state';
  import { type DiscordEmbed, serializeDiscordEmbed } from '#lib/discordEmbed.js';

  interface Props {
    /** Page title; " | OpenShock" is appended unless the title already names the site. */
    title?: string;
    description?: string;
    /** Discord component embed (link buttons etc.); the Open Graph tags stay as the fallback. */
    discordEmbed?: DiscordEmbed;
  }

  let { title, description = SITE_DESCRIPTION, discordEmbed }: Props = $props();

  const fullTitle = $derived(
    !title ? SITE_NAME : title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
  );
  const canonical = $derived(absoluteUrl(page.url.pathname));
  const image = absoluteUrl(SITE_IMAGE);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />

  <!-- Link previews (Discord, Telegram, X, ...) -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta property="og:image:alt" content="OpenShock logo" />
  <meta name="twitter:card" content="summary" />

  {#if discordEmbed}
    <!-- JSON data block, not executed, so CSP doesn't apply. Escaped by serializeDiscordEmbed. -->
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html `<script id="discord:component-embed" type="application/json">${serializeDiscordEmbed(discordEmbed)}</` +
      `script>`}
  {/if}
</svelte:head>
