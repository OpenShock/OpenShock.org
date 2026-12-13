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
</script>

<svelte:head>
  {#each locales as locale (locale)}
    <link rel="alternate" hreflang={locale} href={alternate(locale)} />
  {/each}
  <link rel="alternate" hreflang="x-default" href={alternate(baseLocale)} />
</svelte:head>

<!-- Its inline head script is replaced by static/theme-init.js, which the CSP allows. -->
<ModeWatcher defaultMode="dark" track={false} disableHeadScriptInjection />
<AppHeader />
{@render children?.()}
<AppFooter />

<style>
  :global(html) {
    scroll-behavior: smooth;
  }
  :global(body) {
    margin: 0;
  }
</style>
