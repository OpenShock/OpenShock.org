<script lang="ts">
  import { localizedHref } from '#lib/i18n/links.js';
  import { m } from '#lib/paraglide/messages.js';
  import { ArrowUpRight, Cpu, ShoppingBag, Wrench } from '@lucide/svelte';
  import Container from './Container.svelte';
  import HubViewer from './hub/HubViewer.svelte';

  const links = [
    {
      title: m.hardware_diy_title(),
      description: m.hardware_diy_description(),
      href: 'https://wiki.openshock.org/guides/diy/',
      icon: Wrench,
    },
    {
      title: m.hardware_prebuilt_title(),
      description: m.hardware_prebuilt_description(),
      href: localizedHref('/buy'),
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
        <p class="text-primary flex items-center gap-2 text-sm font-medium">
          <Cpu class="size-4" aria-hidden="true" />
          {m.nav_hardware()}
        </p>
        <h2 class="text-foreground mt-4 text-3xl font-bold md:text-4xl">{m.hardware_title()}</h2>
        <p class="text-muted-foreground mt-4 text-lg text-balance">
          {m.hardware_description()}
        </p>

        <div class="mt-8 grid gap-3">
          {#each links as link (link.href)}
            <a
              href={link.href}
              target={link.href.startsWith('https:') ? '_blank' : undefined}
              rel={link.href.startsWith('https:') ? 'external noopener' : undefined}
              class="group border-foreground/10 bg-card hover:border-primary/35 hover:shadow-primary/40 focus-visible:border-primary/50 focus-visible:ring-primary/40 flex items-center gap-4 rounded-xl border p-4 transition duration-300 hover:shadow-[0_8px_30px_-10px] focus-visible:ring-2 focus-visible:outline-none"
            >
              <div
                class="bg-primary/10 text-primary ring-primary/20 flex size-10 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset"
              >
                <link.icon class="size-5" aria-hidden="true" />
              </div>
              <div class="min-w-0 flex-1">
                <h3 class="text-foreground font-semibold">{link.title}</h3>
                <p class="text-muted-foreground mt-0.5 text-sm">{link.description}</p>
              </div>
              <ArrowUpRight
                class="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          {/each}
        </div>
      </div>
    </div>
  </Container>
</section>
