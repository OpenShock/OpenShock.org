<script lang="ts">
  import { House } from '@lucide/svelte';
  import Container from '#lib/components/Container.svelte';
  import ElectricBackground from '#lib/components/ElectricBackground.svelte';
  import DiscordIcon from '#lib/components/icons/DiscordIcon.svelte';
  import { localizedHref } from '#lib/i18n/links.js';
  import { m } from '#lib/paraglide/messages.js';
  import { Button } from '@openshock/svelte-core/components/ui/button';

  interface Props {
    status: number;
  }

  let { status }: Props = $props();

  const notFound = $derived(status === 404);
</script>

<svelte:head>
  <title>{notFound ? m.error_title_not_found() : m.error_title_generic()} | OpenShock</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main class="relative overflow-hidden pt-40 pb-40 md:pt-48">
  <ElectricBackground />
  <Container>
    <div class="mx-auto max-w-xl text-center">
      <p
        class="from-primary bg-linear-to-br to-purple-400 bg-clip-text text-8xl font-black tracking-tight text-transparent md:text-9xl"
      >
        {status}
      </p>
      <h1 class="mt-6 text-2xl font-bold text-gray-900 md:text-4xl dark:text-white">
        {notFound ? m.error_heading_not_found() : m.error_heading_generic()}
      </h1>
      <p class="mt-4 text-gray-600 dark:text-gray-300">
        {notFound ? m.error_text_not_found() : m.error_text_generic()}
      </p>
      <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button href={localizedHref('/')} size="lg" class="h-11 px-5">
          <House class="size-4" />
          {m.error_back_home()}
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
          {m.error_ask_discord()}
        </Button>
      </div>
    </div>
  </Container>
</main>
