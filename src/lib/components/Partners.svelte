<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import { ArrowRight } from '@lucide/svelte';
  import { asset } from '$app/paths';
  import { Card } from '@openshock/svelte-core/components/ui/card';
  import { fade } from 'svelte/transition';
  import CloudflareLogo from './CloudflareLogo.svelte';
  import Container from './Container.svelte';
  import UsersGroupIcon from './icons/UsersGroupIcon.svelte';

  interface Partner {
    id: string;
    name: string;
    tag: string;
    description: string;
    link: string;
    banner?: string;
  }

  const partners: Partner[] = [
    {
      id: 'cloudflare',
      name: 'Cloudflare',
      tag: m.partners_cloudflare_tag(),
      description: m.partners_cloudflare_description(),
      link: 'https://cloudflare.com',
    },
    {
      id: 'club69',
      name: 'CLUB69',
      tag: m.partners_club69_tag(),
      description: m.partners_club69_description(),
      link: 'https://linktree.club69.club/',
      banner: asset('partner/club69_banner.png'),
    },
    {
      id: 'tiplink',
      name: 'TipLink',
      tag: m.partners_tiplink_tag(),
      description: m.partners_tiplink_description(),
      link: 'https://tiplink.dev/p/openshock',
      banner: asset('partner/tiplink_banner.png'),
    },
  ];

  let currentIndex = $state(0);
  let timerDuration = $state(5000);
  let timer: ReturnType<typeof setTimeout> | null = null;

  function goTo(index: number) {
    currentIndex = ((index % partners.length) + partners.length) % partners.length;
    resetTimer(10000);
  }

  function resetTimer(delay = 5000) {
    timerDuration = delay;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      currentIndex = (currentIndex + 1) % partners.length;
      resetTimer();
    }, delay);
  }

  $effect(() => {
    resetTimer();
    return () => {
      if (timer) clearTimeout(timer);
    };
  });

  const currentPartner = $derived(partners[currentIndex]);
</script>

<div id="partners">
  <Container>
    <div class="flex flex-col gap-10 lg:flex-row lg:gap-12">
      <!-- Left: intro -->
      <div class="flex flex-col gap-8 lg:w-5/12">
        <div>
          <UsersGroupIcon class="text-primary h-6 w-6" />
          <h2 class="mt-6 text-2xl font-bold text-gray-800 md:text-3xl dark:text-white">
            {m.partners_title()}
          </h2>
          <p class="mt-4 text-gray-600 dark:text-gray-300">
            {m.partners_description()}
          </p>
        </div>

        <a
          href="mailto:admin@openshock.org"
          class="text-primary inline-flex items-center gap-2 text-sm font-semibold hover:underline"
        >
          {m.partners_become()}
          <ArrowRight class="h-4" />
        </a>
      </div>

      <!-- Right: partner card -->
      <div class="w-full lg:w-7/12">
        <Card class="gap-0 py-0">
          {#key currentIndex}
            <div in:fade={{ duration: 220 }}>
              {#if partners[currentIndex].banner}
                <!-- Banner-first layout -->
                <img
                  src={currentPartner.banner}
                  alt={m.partners_banner_alt({ name: currentPartner.name })}
                  class="h-52 w-full object-cover"
                />
                <div class="p-6">
                  <div class="flex items-center justify-between">
                    <span class="text-lg font-bold text-gray-800 dark:text-white">
                      {currentPartner.name}
                    </span>
                    <span
                      class="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium"
                    >
                      {currentPartner.tag}
                    </span>
                  </div>
                  <p class="mt-3 line-clamp-3 min-h-15 text-sm text-gray-600 dark:text-gray-300">
                    {currentPartner.description}
                  </p>
                  <a
                    href={currentPartner.link}
                    target="_blank"
                    rel="external noopener"
                    class="text-primary mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  >
                    {m.partners_visit({ name: currentPartner.name })}
                    <ArrowRight class="h-4" />
                  </a>
                </div>
              {:else}
                <!-- Logo-first layout -->
                <div
                  class="flex h-52 w-full items-center justify-center bg-gray-100 dark:bg-gray-800/50"
                  class:cloudflare-bg={currentPartner.id === 'cloudflare'}
                >
                  {#if currentPartner.id === 'cloudflare'}
                    <CloudflareLogo class="h-10 w-auto text-gray-800 dark:text-white" />
                  {:else}
                    <span class="text-2xl font-bold text-gray-800 dark:text-white">
                      {currentPartner.name}
                    </span>
                  {/if}
                </div>
                <div class="p-6">
                  <div class="flex items-center justify-between">
                    <span class="text-lg font-bold text-gray-800 dark:text-white">
                      {currentPartner.name}
                    </span>
                    <span
                      class="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium"
                    >
                      {currentPartner.tag}
                    </span>
                  </div>
                  <p class="mt-3 line-clamp-3 min-h-15 text-sm text-gray-600 dark:text-gray-300">
                    {currentPartner.description}
                  </p>
                  <a
                    href={currentPartner.link}
                    target="_blank"
                    rel="external noopener"
                    class="text-primary mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  >
                    {m.partners_visit({ name: currentPartner.name })}
                    <ArrowRight class="h-4" />
                  </a>
                </div>
              {/if}
            </div>
          {/key}

          <!-- Dots -->
          <div class="flex justify-center gap-2 py-3">
            {#each partners as partner, i (partner.id)}
              <button
                aria-label={m.partners_show({ index: String(i + 1) })}
                type="button"
                onclick={() => goTo(i)}
                class="h-2 rounded-full transition-all duration-300 {i === currentIndex
                  ? 'bg-primary w-4'
                  : 'w-2 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'}"
              ></button>
            {/each}
          </div>

          <!-- Progress bar -->
          {#key currentIndex}
            <div
              class="progress-bar bg-primary/60 h-0.5"
              style="--duration: {timerDuration}ms"
            ></div>
          {/key}
        </Card>
      </div>
    </div>
  </Container>
</div>

<style>
  @keyframes grow {
    from {
      width: 0;
    }
    to {
      width: 100%;
    }
  }

  .cloudflare-bg {
    background-color: #0f0f11;
    background-image:
      radial-gradient(circle at 50% 50%, rgb(246 130 31 / 0.28), transparent 55%),
      radial-gradient(circle at 15% 0%, rgb(251 173 65 / 0.18), transparent 45%),
      radial-gradient(circle at 85% 100%, rgb(246 130 31 / 0.18), transparent 45%),
      radial-gradient(rgb(255 255 255 / 0.08) 1px, transparent 1px);
    background-size:
      100% 100%,
      100% 100%,
      100% 100%,
      16px 16px;
  }

  .progress-bar {
    animation: grow var(--duration, 5s) linear forwards;
  }
</style>
