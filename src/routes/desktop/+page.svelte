<script lang="ts">
  import {
    Boxes,
    ExternalLink,
    LoaderCircle,
    Puzzle,
    RefreshCw,
    Search,
    Zap,
  } from '@lucide/svelte';
  import { asset } from '$app/paths';
  import Container from '#lib/components/Container.svelte';
  import DesktopDownloadButton from '#lib/components/DesktopDownloadButton.svelte';
  import ElectricBackground from '#lib/components/ElectricBackground.svelte';
  import GithubIcon from '#lib/components/icons/GithubIcon.svelte';
  import PageMeta from '#lib/components/PageMeta.svelte';
  import { Button } from '@openshock/svelte-core/components/ui/button';
  import { type RepoModule, fetchDesktopModules } from '#lib/data/desktopRepo.js';
  import { onMount } from 'svelte';
  import { desktopEmbed } from '#lib/discordEmbed.js';
  import { m } from '#lib/paraglide/messages.js';

  let modules = $state<RepoModule[]>([]);
  let loading = $state(true);
  let error = $state(false);
  let query = $state('');

  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return modules;
    return modules.filter(
      (m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)
    );
  });

  async function loadModules() {
    loading = true;
    error = false;
    try {
      modules = await fetchDesktopModules();
    } catch {
      error = true;
    } finally {
      loading = false;
    }
  }

  onMount(loadModules);

  const features = [
    {
      icon: Puzzle,
      title: m.desktop_feature_modules_title(),
      description: m.desktop_feature_modules_description(),
    },
    {
      icon: Boxes,
      title: m.desktop_feature_one_place_title(),
      description: m.desktop_feature_one_place_description(),
    },
    {
      icon: RefreshCw,
      title: m.desktop_feature_updates_title(),
      description: m.desktop_feature_updates_description(),
    },
    {
      icon: Zap,
      title: m.desktop_feature_open_source_title(),
      description: m.desktop_feature_open_source_description(),
    },
  ];

  // Add more screenshots to this list as they become available.
  const screenshots = [
    { src: asset('images/desktop/screenshot.webp'), alt: m.desktop_screenshot_alt() },
  ];
</script>

<!-- Module cards link to external repository URLs, so resolve() does not apply. -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->

<PageMeta
  title={m.desktop_meta_title()}
  description={m.desktop_meta_description()}
  discordEmbed={desktopEmbed()}
/>

<main class="mb-40">
  <!-- Hero -->
  <section class="relative overflow-hidden pt-32 md:pt-40">
    <ElectricBackground />
    <div
      aria-hidden="true"
      class="absolute inset-x-0 top-0 -z-10 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
    >
      <div
        class="from-primary h-56 bg-linear-to-br to-purple-400 blur-[106px] dark:from-blue-700"
      ></div>
      <div
        class="h-32 bg-linear-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"
      ></div>
    </div>

    <Container>
      <div class="mx-auto flex max-w-3xl flex-col items-center text-center">
        <img src={asset('branding/Icon/Icon.svg')} alt="OpenShock Desktop" class="h-16 w-16" />
        <h1 class="mt-6 text-4xl font-bold text-gray-900 md:text-6xl dark:text-white">
          OpenShock <span class="text-primary">Desktop</span>
        </h1>
        <p class="mt-6 text-lg text-gray-700 dark:text-gray-300">
          {m.desktop_hero_description()}
        </p>
        <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
          <DesktopDownloadButton />
          <Button
            href="https://github.com/OpenShock/Desktop"
            target="_blank"
            rel="external noopener"
            variant="outline"
            size="lg"
            class="h-14 px-5"
          >
            <GithubIcon class="size-5" />
            {m.desktop_view_on_github()}
          </Button>
        </div>
        <p class="text-muted-foreground mt-4 text-sm">{m.desktop_free_open_source()}</p>
      </div>

      <!-- Screenshot -->
      <div class="relative mx-auto mt-16 max-w-4xl">
        <div
          aria-hidden="true"
          class="from-primary/40 absolute inset-0 -z-10 scale-90 bg-linear-to-br to-purple-500/30 opacity-50 blur-[80px] dark:opacity-40"
        ></div>
        <img
          src={asset('images/desktop/screenshot.webp')}
          alt={m.desktop_screenshot_alt()}
          class="ring-foreground/10 w-full rounded-xl shadow-2xl ring-1"
        />
      </div>
    </Container>
  </section>

  <!-- Features -->
  <section class="mt-28">
    <Container>
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-2xl font-bold text-gray-800 md:text-3xl dark:text-white">
          {m.desktop_features_title()}
        </h2>
        <p class="mt-4 text-gray-600 dark:text-gray-300">
          {m.desktop_features_description()}
        </p>
      </div>
      <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {#each features as feature (feature.title)}
          <div class="bg-card ring-foreground/10 flex flex-col gap-4 rounded-xl p-6 ring-1">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/30"
            >
              <feature.icon class="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
            </div>
            <div>
              <h3 class="font-semibold text-gray-800 dark:text-white">{feature.title}</h3>
              <p class="text-muted-foreground mt-1 text-sm">{feature.description}</p>
            </div>
          </div>
        {/each}
      </div>
    </Container>
  </section>

  <!-- Modules preview -->
  <section class="mt-28">
    <Container>
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-2xl font-bold text-gray-800 md:text-3xl dark:text-white">
          {m.desktop_modules_title()}
        </h2>
        <p class="mt-4 text-gray-600 dark:text-gray-300">
          {m.desktop_modules_description()}
        </p>
      </div>

      <!-- Search -->
      <div class="relative mx-auto mt-10 max-w-md">
        <Search
          class="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
        />
        <input
          type="search"
          bind:value={query}
          placeholder={m.desktop_modules_search()}
          aria-label={m.desktop_modules_search_label()}
          class="bg-card text-foreground ring-foreground/10 placeholder:text-muted-foreground focus-visible:ring-primary w-full rounded-lg py-2.5 pr-4 pl-9 text-sm ring-1 outline-none focus-visible:ring-2"
        />
      </div>

      {#if loading}
        <div class="text-muted-foreground mt-10 flex items-center justify-center gap-2">
          <LoaderCircle class="size-5 animate-spin" />
          {m.desktop_modules_loading()}
        </div>
      {:else if error}
        <div class="mt-10 flex flex-col items-center gap-4 text-center">
          <p class="text-muted-foreground">{m.desktop_modules_error()}</p>
          <Button variant="outline" onclick={loadModules}>
            <RefreshCw class="size-4" />
            {m.desktop_modules_retry()}
          </Button>
        </div>
      {:else if filtered.length === 0}
        <p class="text-muted-foreground mt-10 text-center">
          {m.desktop_modules_no_match({ query })}
        </p>
      {:else}
        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {#each filtered as mod (mod.id)}
            <a
              href={mod.sourceUrl}
              target="_blank"
              rel="external noopener"
              class="group bg-card ring-foreground/10 hover:ring-foreground/20 flex flex-col gap-4 rounded-xl p-5 ring-1 transition"
            >
              <div class="flex items-start gap-4">
                <div
                  class="bg-accent/50 ring-foreground/10 flex size-11 shrink-0 items-center justify-center rounded-lg ring-1"
                >
                  {#if mod.iconUrl}
                    <img src={mod.iconUrl} alt={mod.name} loading="lazy" class="size-6" />
                  {:else}
                    <Puzzle class="text-muted-foreground size-6" aria-hidden="true" />
                  {/if}
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <h3 class="truncate font-semibold text-gray-800 dark:text-white">{mod.name}</h3>
                    {#if mod.latestVersion}
                      <span
                        class="bg-primary/10 text-primary shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium"
                      >
                        v{mod.latestVersion}
                      </span>
                    {/if}
                  </div>
                  <p class="text-muted-foreground mt-1 text-sm">{mod.description}</p>
                </div>
              </div>
              <span
                class="text-muted-foreground group-hover:text-primary mt-auto inline-flex items-center gap-1 text-xs font-medium transition"
              >
                {m.desktop_modules_view_source()}
                <ExternalLink class="size-3" />
              </span>
            </a>
          {/each}
        </div>
      {/if}
    </Container>
  </section>

  <!-- Screenshots -->
  <section class="mt-28">
    <Container>
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-2xl font-bold text-gray-800 md:text-3xl dark:text-white">
          {m.desktop_screenshots_title()}
        </h2>
        <p class="mt-4 text-gray-600 dark:text-gray-300">
          {m.desktop_screenshots_description()}
        </p>
      </div>
      <div class="mx-auto mt-12 flex max-w-5xl flex-col gap-6">
        {#each screenshots as shot (shot.src)}
          <img
            src={shot.src}
            alt={shot.alt}
            loading="lazy"
            class="ring-foreground/10 w-full rounded-xl shadow-2xl ring-1"
          />
        {/each}
      </div>
    </Container>
  </section>

  <!-- Final CTA -->
  <section class="mt-28">
    <Container>
      <div
        class="bg-card ring-foreground/10 relative mx-auto max-w-4xl overflow-hidden rounded-2xl px-6 py-16 text-center ring-1"
      >
        <div
          aria-hidden="true"
          class="from-primary/15 absolute inset-0 -z-10 bg-linear-to-br to-purple-500/10"
        ></div>
        <h2 class="text-2xl font-bold text-gray-900 md:text-4xl dark:text-white">
          {m.desktop_cta_title()}
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-300">
          {m.desktop_cta_description()}
        </p>
        <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
          <DesktopDownloadButton />
          <Button
            href="https://github.com/OpenShock/Desktop"
            target="_blank"
            rel="external noopener"
            variant="outline"
            size="lg"
            class="h-14 px-5"
          >
            <GithubIcon class="size-5" />
            {m.desktop_view_on_github()}
          </Button>
        </div>
      </div>
    </Container>
  </section>
</main>
