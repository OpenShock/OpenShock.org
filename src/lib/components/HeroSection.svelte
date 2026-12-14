<script lang="ts">
  import { splitAround } from '#lib/i18n/rich.js';
  import { m } from '#lib/paraglide/messages.js';
  import { Button } from '@openshock/svelte-core/components/ui/button';
  import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CircuitBoard,
    ShoppingBag,
    SlidersHorizontal,
    Terminal,
  } from '@lucide/svelte';
  import Container from './Container.svelte';
  import ElectricBackground from './ElectricBackground.svelte';

  const highlights = [
    {
      title: m.hero_easy_title(),
      description: m.hero_easy_description(),
      href: 'https://openshock.app',
      linkLabel: 'openshock.app',
      icon: SlidersHorizontal,
    },
    {
      title: m.hero_diy_title(),
      description: m.hero_diy_description(),
      href: 'https://wiki.openshock.org/guides/diy/',
      linkLabel: m.hero_diy_link(),
      icon: CircuitBoard,
    },
    {
      title: m.hero_api_title(),
      description: m.hero_api_description(),
      href: 'https://api.openshock.app/scalar/viewer',
      linkLabel: m.hero_api_link(),
      icon: Terminal,
    },
  ];

  const [titleBefore, titleAfter] = splitAround((highlight) => m.hero_title({ highlight }));
  const [subtitleBefore, subtitleAfter] = splitAround((highlight) =>
    m.hero_subtitle({ highlight })
  );
</script>

<div id="home" class="relative overflow-hidden">
  <ElectricBackground />
  <div
    aria-hidden="true"
    class="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
  >
    <div
      class="from-primary h-56 bg-linear-to-br to-purple-400 blur-[106px] dark:from-blue-700"
    ></div>
    <div class="h-32 bg-linear-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
  </div>
  <Container>
    <div class="relative pt-40">
      <div class="mx-auto text-center lg:w-2/3">
        <div class="relative">
          <div
            aria-hidden="true"
            class="bg-primary/40 pointer-events-none absolute top-1/2 left-1/2 -z-10 h-48 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
          ></div>
          <h1 class="text-5xl font-bold text-gray-900 md:text-6xl xl:text-7xl dark:text-white">
            {titleBefore}<span class="text-primary">{m.hero_title_highlight()}</span>{titleAfter}
          </h1>
        </div>
        <p class="text-muted-foreground mx-auto mt-6 max-w-xl text-lg text-balance">
          {subtitleBefore}<span class="text-foreground font-medium">
            {m.hero_subtitle_highlight()}
          </span>{subtitleAfter}
        </p>

        <div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            href="https://wiki.openshock.org/vendors/hardware/"
            target="_blank"
            rel="external noopener"
            size="lg"
            class="group shadow-primary/60 hover:shadow-primary/80 h-11 gap-2 px-6 text-base shadow-[0_8px_24px_-8px] sm:min-w-44"
          >
            <ShoppingBag class="size-4" />
            {m.hero_buy_hardware()}
            <ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button
            href="https://wiki.openshock.org"
            target="_blank"
            rel="external noopener"
            variant="outline"
            size="lg"
            class="border-foreground/15 bg-foreground/5 hover:bg-foreground/10 h-11 gap-2 px-6 text-base backdrop-blur-sm sm:min-w-44"
          >
            <BookOpen class="size-4" />
            {m.hero_read_wiki()}
          </Button>
        </div>

        <div class="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {#each highlights as item (item.href)}
            <a
              href={item.href}
              target="_blank"
              rel="external noopener"
              class="group border-foreground/10 bg-card hover:border-primary/35 hover:shadow-primary/40 focus-visible:border-primary/50 focus-visible:ring-primary/40 flex flex-col gap-4 rounded-xl border p-4 text-left transition duration-300 hover:shadow-[0_8px_30px_-10px] focus-visible:ring-2 focus-visible:outline-none"
            >
              <div>
                <div class="flex items-center gap-3">
                  <div
                    class="bg-primary/10 text-primary ring-primary/20 flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset"
                  >
                    <item.icon class="size-[18px]" aria-hidden="true" />
                  </div>
                  <h3 class="text-foreground font-semibold">{item.title}</h3>
                </div>
                <p class="text-muted-foreground mt-3 text-sm">{item.description}</p>
              </div>
              <div
                class="border-foreground/5 text-muted-foreground group-hover:text-foreground mt-auto flex items-center justify-between border-t pt-3 text-xs transition-colors"
              >
                <span class="text-primary font-medium">{item.linkLabel}</span>
                <ArrowUpRight
                  class="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>
          {/each}
        </div>
      </div>
    </div>
  </Container>
</div>
