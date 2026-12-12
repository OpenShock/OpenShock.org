<script>
  import { Button } from '#lib/components/ui/button/index.ts';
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
      title: 'Easy to Use',
      description: 'Simple web UI to control your devices',
      href: 'https://openshock.app',
      linkLabel: 'openshock.app',
      icon: SlidersHorizontal,
    },
    {
      title: 'Do-It-Yourself',
      description: 'Build your own hub from cheap ESP32 parts',
      href: 'https://wiki.openshock.org/guides/diy/',
      linkLabel: 'DIY guide',
      icon: CircuitBoard,
    },
    {
      title: 'Developer API',
      description: 'Open HTTP API for custom integrations',
      href: 'https://api.openshock.app/scalar/viewer',
      linkLabel: 'API reference',
      icon: Terminal,
    },
  ];
</script>

<div id="home" class="relative overflow-hidden">
  <ElectricBackground />
  <div
    aria-hidden="true"
    class="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
  >
    <div
      class="h-56 bg-linear-to-br from-primary to-purple-400 blur-[106px] dark:from-blue-700"
    ></div>
    <div class="h-32 bg-linear-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
  </div>
  <Container>
    <div class="relative pt-40">
      <div class="mx-auto text-center lg:w-2/3">
        <div class="relative">
          <div
            aria-hidden="true"
            class="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-48 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/40 blur-[100px]"
          ></div>
          <h1 class="text-5xl font-bold text-gray-900 md:text-6xl xl:text-7xl dark:text-white">
            The <span class="text-primary">Shocking</span> experience.
          </h1>
        </div>
        <p class="mx-auto mt-6 max-w-xl text-lg text-balance text-muted-foreground">
          An <span class="font-medium text-foreground">open-source</span> platform to control your shocking
          devices over the internet, catering to all your masochistic needs.
        </p>

        <div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            href="https://wiki.openshock.org/vendors/hardware/"
            target="_blank"
            rel="noopener"
            size="lg"
            class="group h-11 gap-2 px-6 text-base shadow-[0_8px_24px_-8px] shadow-primary/60 hover:shadow-primary/80 sm:min-w-44"
          >
            <ShoppingBag class="size-4" />
            Buy Hardware
            <ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button
            href="https://wiki.openshock.org"
            target="_blank"
            rel="noopener"
            variant="outline"
            size="lg"
            class="h-11 gap-2 border-foreground/15 bg-foreground/5 px-6 text-base backdrop-blur-sm hover:bg-foreground/10 sm:min-w-44"
          >
            <BookOpen class="size-4" />
            Read the Wiki
          </Button>
        </div>

        <div class="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {#each highlights as item (item.href)}
            <a
              href={item.href}
              target="_blank"
              rel="noopener"
              class="group flex flex-col gap-4 rounded-xl border border-foreground/10 bg-card p-4 text-left transition duration-300 hover:border-primary/35 hover:shadow-[0_8px_30px_-10px] hover:shadow-primary/40 focus-visible:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <div>
                <div class="flex items-center gap-3">
                  <div
                    class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20 ring-inset"
                  >
                    <item.icon class="size-[18px]" aria-hidden="true" />
                  </div>
                  <h3 class="font-semibold text-foreground">{item.title}</h3>
                </div>
                <p class="mt-3 text-sm text-muted-foreground">{item.description}</p>
              </div>
              <div
                class="mt-auto flex items-center justify-between border-t border-foreground/5 pt-3 text-xs text-muted-foreground transition-colors group-hover:text-foreground"
              >
                <span class="font-medium text-primary">{item.linkLabel}</span>
                <ArrowUpRight
                  class="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
