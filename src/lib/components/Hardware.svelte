<script lang="ts">
  import { ArrowUpRight, Cpu, ShoppingBag, Wrench } from '@lucide/svelte';
  import Container from './Container.svelte';
  import HubViewer from './hub/HubViewer.svelte';

  const links = [
    {
      title: 'Do-It-Yourself guides',
      description: 'Flash our firmware onto an ESP32 and wire up a 433 MHz transmitter.',
      href: 'https://wiki.openshock.org/guides/diy/',
      icon: Wrench,
    },
    {
      title: 'Prebuilt hubs',
      description: 'Get a ready-to-use hub from one of our community vendors.',
      href: 'https://wiki.openshock.org/vendors/hardware/',
      icon: ShoppingBag,
    },
  ];
</script>

<section id="hardware">
  <Container>
    <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div class="lg:order-2">
        <HubViewer />
      </div>

      <div>
        <p class="flex items-center gap-2 text-sm font-medium text-primary">
          <Cpu class="size-4" aria-hidden="true" />
          Hardware
        </p>
        <h2 class="mt-4 text-3xl font-bold text-foreground md:text-4xl">The OpenShock Hub</h2>
        <p class="mt-4 text-lg text-balance text-muted-foreground">
          A low-cost ESP32 paired with a 433 MHz transmitter is all it takes to control your
          shockers. Build your own with our open firmware, or grab a prebuilt one.
        </p>

        <div class="mt-8 grid gap-3">
          {#each links as link (link.href)}
            <a
              href={link.href}
              target="_blank"
              rel="noopener"
              class="group flex items-center gap-4 rounded-xl border border-foreground/10 bg-card p-4 transition duration-300 hover:border-primary/35 hover:shadow-[0_8px_30px_-10px] hover:shadow-primary/40 focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
            >
              <div
                class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20 ring-inset"
              >
                <link.icon class="size-5" aria-hidden="true" />
              </div>
              <div class="min-w-0 flex-1">
                <h3 class="font-semibold text-foreground">{link.title}</h3>
                <p class="mt-0.5 text-sm text-muted-foreground">{link.description}</p>
              </div>
              <ArrowUpRight
                class="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </a>
          {/each}
        </div>
      </div>
    </div>
  </Container>
</section>
