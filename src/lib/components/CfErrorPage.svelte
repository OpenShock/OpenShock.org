<script lang="ts">
  import { Activity, House } from '@lucide/svelte';
  import DiscordIcon from '#lib/components/icons/DiscordIcon.svelte';
  import { Button } from '@openshock/svelte-core/components/ui/button';
  import {
    CF_ERROR_PAGES,
    cfErrorHome,
    type CfErrorPage,
    type CfErrorPageType,
    type CfErrorSite,
  } from '#lib/cf-errors.js';

  interface Props {
    type: CfErrorPageType;
    /** The zone the page is for; omitted for openshock.org. */
    site?: CfErrorSite;
  }

  let { type, site }: Props = $props();

  const cfPage: CfErrorPage = $derived(CF_ERROR_PAGES[type]);
</script>

<svelte:head>
  <title>{cfPage.title} | OpenShock</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main class="flex min-h-screen items-center justify-center px-6 py-16">
  <div class="w-full max-w-xl text-center">
    <img
      src="/branding/Logo/Logo.svg"
      alt="OpenShock"
      width="200"
      height="24"
      class="mx-auto h-auto w-50"
    />

    {#if cfPage.code}
      <p
        class="from-primary mt-10 bg-linear-to-br to-purple-400 bg-clip-text text-8xl font-black tracking-tight text-transparent md:text-9xl"
      >
        {cfPage.code}
      </p>
    {/if}

    <h1 class="mt-8 text-2xl font-bold text-gray-900 md:text-4xl dark:text-white">
      {cfPage.title}
    </h1>
    <p class="mt-4 text-gray-600 dark:text-gray-300">{cfPage.text}</p>

    {#if cfPage.token}
      <div class="mt-8">{cfPage.token}</div>
    {/if}

    <dl
      class="bg-card mt-8 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-lg border px-5 py-4 text-left text-sm"
    >
      <dt class="text-muted-foreground">Ray ID</dt>
      <dd class="font-mono break-all">::RAY_ID::</dd>
      <dt class="text-muted-foreground">Your IP</dt>
      <dd class="font-mono break-all">::CLIENT_IP::</dd>
      <dt class="text-muted-foreground">Location</dt>
      <dd class="font-mono break-all">::GEO::</dd>
    </dl>

    {#if cfPage.actions}
      <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
        {#if cfPage.actions === 'status'}
          <Button href="https://status.openshock.org/" size="lg" class="h-11 px-5">
            <Activity class="size-4" />
            Service status
          </Button>
        {:else}
          <Button href={cfErrorHome(site)} size="lg" class="h-11 px-5">
            <House class="size-4" />
            Back to home
          </Button>
        {/if}
        <Button
          href="https://discord.gg/OpenShock"
          rel="external noopener"
          variant="outline"
          size="lg"
          class="h-11 px-5"
        >
          <DiscordIcon class="size-4" />
          Join Discord
        </Button>
      </div>
    {/if}
  </div>
</main>
