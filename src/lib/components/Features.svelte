<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import {
    ArrowUpRight,
    Ban,
    Ellipsis,
    History,
    KeyRound,
    Link2,
    Lock,
    OctagonX,
    Pause,
    Play,
    Radio,
    ShieldCheck,
    SlidersHorizontal,
    ToggleRight,
    Volume1,
    Waves,
    Zap,
  } from '@lucide/svelte';
  import Container from './Container.svelte';

  const tile =
    'group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-foreground/10 bg-card p-6 transition duration-300 hover:border-primary/30';
  const iconBox =
    'flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20 ring-inset';
  const mock = 'rounded-xl border border-foreground/10 bg-background/60 p-4 text-xs';

  const permissions = [
    { label: m.features_mock_shock(), icon: Zap, on: true },
    { label: m.features_mock_vibrate(), icon: Waves, on: true },
    { label: m.features_mock_sound(), icon: Volume1, on: false },
    { label: m.features_mock_live_control(), icon: Radio, on: true },
  ];

  const limits = [
    { label: m.features_mock_max_intensity(), value: '40%', pct: 40 },
    { label: m.features_mock_max_duration(), value: '2.5s', pct: 25 },
  ];

  const logs = [
    { who: 'Alex', type: m.features_mock_vibrate(), value: '35% · 1.0s' },
    { who: m.features_mock_public_link(), type: m.features_mock_shock(), value: '20% · 0.5s' },
    { who: m.features_mock_you(), type: m.features_mock_sound(), value: '1.5s' },
  ];
</script>

{#snippet toggle(on: boolean)}
  <span
    class="flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition-colors {on
      ? 'bg-foreground/85 justify-end'
      : 'bg-foreground/20 justify-start'}"
  >
    <span class="size-3 rounded-full {on ? 'bg-background' : 'bg-foreground'}"></span>
  </span>
{/snippet}

<section id="features">
  <Container>
    <div class="max-w-2xl">
      <p class="text-primary flex items-center gap-2 text-sm font-medium">
        <ShieldCheck class="size-4" aria-hidden="true" />
        {m.features_eyebrow()}
      </p>
      <h2 class="text-foreground mt-4 text-3xl font-bold md:text-4xl">{m.features_title()}</h2>
      <p class="text-muted-foreground mt-4 text-lg text-balance">
        {m.features_description()}
      </p>
    </div>

    <div class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <!-- Limits -->
      <div class="{tile} lg:col-span-2">
        <div class="flex items-center gap-3">
          <div class={iconBox}><SlidersHorizontal class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="text-foreground font-semibold">{m.features_limits_title()}</h3>
        </div>
        <p class="text-muted-foreground -mt-1 text-sm">
          {m.features_limits_description()}
        </p>
        <div class="{mock} mt-auto grid gap-x-8 gap-y-4 sm:grid-cols-2" aria-hidden="true">
          {#each limits as limit (limit.label)}
            <div>
              <div class="flex items-center justify-between">
                <span class="text-foreground text-sm font-medium">{limit.label}</span>
                <span class="text-muted-foreground flex items-center gap-2">
                  {m.features_mock_limit()}
                  {@render toggle(true)}
                </span>
              </div>
              <div class="mt-3 flex items-center gap-3">
                <div class="bg-foreground/15 relative h-1 flex-1 rounded-full">
                  <div
                    class="bg-foreground/70 h-full rounded-full"
                    style="width: {limit.pct}%"
                  ></div>
                  <span
                    class="bg-foreground absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow"
                    style="left: {limit.pct}%"
                  ></span>
                </div>
                <span class="text-foreground w-10 text-right font-mono">{limit.value}</span>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Emergency stop -->
      <div class={tile}>
        <div class="flex items-center gap-3">
          <div class={iconBox}><OctagonX class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="text-foreground font-semibold">{m.features_estop_title()}</h3>
        </div>
        <p class="text-muted-foreground -mt-1 text-sm">
          {m.features_estop_description()}
        </p>
        <div
          class="border-foreground/10 bg-background/60 mt-auto overflow-hidden rounded-xl border text-xs"
          aria-hidden="true"
        >
          <div class="flex items-center justify-between px-3 py-2">
            <span class="text-foreground font-semibold">{m.features_mock_shocker_name()}</span>
            <span class="text-muted-foreground flex items-center gap-2.5">
              <span
                class="border-foreground/10 text-muted-foreground/60 rounded border px-1 text-[9px] font-semibold tracking-wider uppercase"
              >
                {m.features_mock_live()}
              </span>
              <Play class="size-3.5" />
              <Ellipsis class="size-3.5" />
            </span>
          </div>
          <div
            class="border-foreground/10 relative mx-2 mb-2 h-24 overflow-hidden rounded-lg border"
          >
            <div class="absolute inset-0 flex items-center justify-around blur-[6px]">
              <span class="border-foreground/10 size-14 rounded-full border-4"></span>
              <span class="border-foreground/10 size-14 rounded-full border-4"></span>
            </div>
            <div
              class="absolute top-6 left-4 h-10 w-3 rotate-12 rounded-full bg-sky-500/40 blur-sm"
            ></div>
            <div
              class="text-foreground absolute inset-0 flex flex-col items-center justify-center gap-1"
            >
              <Pause class="size-6 opacity-70" strokeWidth={1.5} />
              <span class="font-semibold">{m.features_mock_paused()}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Permissions -->
      <div class={tile}>
        <div class="flex items-center gap-3">
          <div class={iconBox}><ToggleRight class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="text-foreground font-semibold">{m.features_permissions_title()}</h3>
        </div>
        <p class="text-muted-foreground -mt-1 text-sm">
          {m.features_permissions_description()}
        </p>
        <div class="mt-auto grid grid-cols-2 gap-2 text-xs" aria-hidden="true">
          {#each permissions as perm (perm.label)}
            <div
              class="border-foreground/10 bg-background/60 flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 {perm.on
                ? 'text-foreground'
                : 'text-muted-foreground'}"
            >
              <span class="flex min-w-0 items-center gap-2">
                <perm.icon class="size-3.5 shrink-0" />
                <span class="truncate font-medium">{perm.label}</span>
              </span>
              {@render toggle(perm.on)}
            </div>
          {/each}
        </div>
      </div>

      <!-- Share links -->
      <div class={tile}>
        <div class="flex items-center gap-3">
          <div class={iconBox}><Link2 class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="text-foreground font-semibold">{m.features_shares_title()}</h3>
        </div>
        <p class="text-muted-foreground -mt-1 text-sm">
          {m.features_shares_description()}
        </p>
        <div class="{mock} mt-auto space-y-2" aria-hidden="true">
          <div class="text-foreground flex items-center gap-2 truncate font-mono">
            <Lock class="text-primary size-3 shrink-0" />
            openshock.app/u/you/session
          </div>
          <div class="text-muted-foreground flex justify-between">
            <span>{m.features_mock_password_protected()}</span>
            <span>{m.features_mock_expires()}</span>
          </div>
        </div>
      </div>

      <!-- Activity log -->
      <div class={tile}>
        <div class="flex items-center gap-3">
          <div class={iconBox}><History class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="text-foreground font-semibold">{m.features_log_title()}</h3>
        </div>
        <p class="text-muted-foreground -mt-1 text-sm">
          {m.features_log_description()}
        </p>
        <div class="{mock} divide-foreground/5 mt-auto divide-y py-1" aria-hidden="true">
          {#each logs as log, i (i)}
            <div class="grid grid-cols-[minmax(0,1fr)_4rem_5.5rem] items-center gap-3 py-1.5">
              <span class="text-foreground truncate">{log.who}</span>
              <span class="text-muted-foreground">{log.type}</span>
              <span class="text-muted-foreground text-right font-mono tabular-nums">
                {log.value}
              </span>
            </div>
          {/each}
        </div>
      </div>

      <!-- API tokens -->
      <div class="{tile} lg:col-span-2">
        <div class="flex items-center gap-3">
          <div class={iconBox}><KeyRound class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="text-foreground font-semibold">{m.features_tokens_title()}</h3>
        </div>
        <p class="text-muted-foreground -mt-1 text-sm">
          {m.features_tokens_description()}
        </p>
        <div class="{mock} mt-auto flex flex-wrap items-center gap-x-6 gap-y-3" aria-hidden="true">
          <span class="flex flex-wrap gap-1.5 font-mono">
            <span class="bg-primary/10 text-primary rounded px-1.5 py-0.5">shockers.use</span>
            <span class="bg-foreground/5 text-muted-foreground rounded px-1.5 py-0.5 line-through">
              shockers.edit
            </span>
            <span class="bg-foreground/5 text-muted-foreground rounded px-1.5 py-0.5 line-through">
              devices.edit
            </span>
          </span>
          <span class="text-muted-foreground flex items-center gap-2">
            {m.features_mock_intensity()} <span class="text-foreground font-medium">10–50%</span>
          </span>
          <span class="text-muted-foreground flex items-center gap-1.5">
            <Ban class="size-3" />
            {m.features_mock_revoke_anytime()}
          </span>
        </div>
      </div>

      <!-- Open source -->
      <a
        href="https://github.com/OpenShock"
        target="_blank"
        rel="external noopener"
        class="{tile} from-primary/15 via-card to-card hover:border-primary/50 focus-visible:ring-primary/40 justify-between bg-linear-to-br focus-visible:ring-2 focus-visible:outline-none"
      >
        <div>
          <h3 class="text-foreground text-lg font-semibold">{m.features_open_source_title()}</h3>
          <p class="text-muted-foreground mt-2 text-sm">
            {m.features_open_source_description()}
          </p>
        </div>
        <span class="text-primary flex items-center gap-1.5 text-sm font-medium">
          {m.desktop_view_on_github()}
          <ArrowUpRight
            class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </a>
    </div>
  </Container>
</section>
