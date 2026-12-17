<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import AppFooter from '#lib/components/AppFooter.svelte';
  import AppHeader from '#lib/components/AppHeader.svelte';
  import { baseLocale, localizeHref, locales, type Locale } from '#lib/paraglide/runtime.js';
  import { ModeWatcher } from 'mode-watcher';
  import type { Snippet } from 'svelte';

  interface Props {
    children?: Snippet;
  }

  let { children }: Props = $props();

  // Absolute, as search engines require. These links are also what makes the prerenderer visit
  // every locale's copy of each page (see `prerender.origin` in vite.config.ts).
  const alternate = (locale: Locale) =>
    new URL(localizeHref(page.url.pathname, { locale }), page.url.origin).href;

  // Cloudflare's error page templates (routes/cf-errors) stand alone: no site chrome, and no
  // alternates, so no locale copies of them are prerendered either.
  const bare = $derived(page.route.id?.startsWith('/cf-errors/') ?? false);
</script>

<svelte:head>
  {#if !bare}
    {#each locales as locale (locale)}
      <link rel="alternate" hreflang={locale} href={alternate(locale)} />
    {/each}
    <link rel="alternate" hreflang="x-default" href={alternate(baseLocale)} />
  {/if}
</svelte:head>

{#if bare}
  {@render children?.()}
{:else}
  <!-- Its inline head script is replaced by static/theme-init.js, which the CSP allows. -->
  <ModeWatcher defaultMode="dark" track={false} disableHeadScriptInjection />
  <AppHeader />
  {@render children?.()}
  <AppFooter />
{/if}

<style>
  :global(html) {
    scroll-behavior: smooth;
  }
  :global(body) {
    margin: 0;
  }
</style>
