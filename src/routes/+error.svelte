<script lang="ts">
  import Container from '#lib/components/Container.svelte';
  import ElectricBackground from '#lib/components/ElectricBackground.svelte';
  import DiscordIcon from '#lib/components/icons/DiscordIcon.svelte';
  import { Button } from '#lib/components/ui/button/index.ts';
  import { House } from '@lucide/svelte';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';

  const notFound = $derived(page.status === 404);
</script>

<svelte:head>
  <title>{notFound ? 'Page not found' : 'Something went wrong'} | OpenShock</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main class="relative overflow-hidden pt-40 pb-40 md:pt-48">
  <ElectricBackground />
  <Container>
    <div class="mx-auto max-w-xl text-center">
      <p
        class="bg-linear-to-br from-primary to-purple-400 bg-clip-text text-8xl font-black tracking-tight text-transparent md:text-9xl"
      >
        {page.status}
      </p>
      <h1 class="mt-6 text-2xl font-bold text-gray-900 md:text-4xl dark:text-white">
        {notFound ? 'No signal on this channel' : 'Something short-circuited'}
      </h1>
      <p class="mt-4 text-gray-600 dark:text-gray-300">
        {notFound
          ? "The page you're looking for doesn't exist or has moved."
          : 'An unexpected error happened. Please try again in a moment.'}
      </p>
      <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button href={resolve('/')} size="lg" class="h-11 px-5">
          <House class="size-4" />
          Back to home
        </Button>
        <Button
          href="https://discord.gg/OpenShock"
          target="_blank"
          rel="external noopener"
          variant="outline"
          size="lg"
          class="h-11 px-5"
        >
          <DiscordIcon class="size-4" />
          Ask on Discord
        </Button>
      </div>
    </div>
  </Container>
</main>
