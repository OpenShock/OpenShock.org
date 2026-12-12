<script lang="ts">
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
    { label: 'Shock', icon: Zap, on: true },
    { label: 'Vibrate', icon: Waves, on: true },
    { label: 'Sound', icon: Volume1, on: false },
    { label: 'Live Control', icon: Radio, on: true },
  ];

  const limits = [
    { label: 'Max Intensity', value: '40%', pct: 40 },
    { label: 'Max Duration', value: '2.5s', pct: 25 },
  ];

  const logs = [
    { who: 'Alex', type: 'Vibrate', value: '35% · 1.0s' },
    { who: 'Public link', type: 'Shock', value: '20% · 0.5s' },
    { who: 'You', type: 'Sound', value: '1.5s' },
  ];
</script>

{#snippet toggle(on: boolean)}
  <span
    class="flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition-colors {on
      ? 'justify-end bg-foreground/85'
      : 'justify-start bg-foreground/20'}"
  >
    <span class="size-3 rounded-full {on ? 'bg-background' : 'bg-foreground'}"></span>
  </span>
{/snippet}

<section id="features">
  <Container>
    <div class="max-w-2xl">
      <p class="flex items-center gap-2 text-sm font-medium text-primary">
        <ShieldCheck class="size-4" aria-hidden="true" />
        Safety &amp; control
      </p>
      <h2 class="mt-4 text-3xl font-bold text-foreground md:text-4xl">You set the limits.</h2>
      <p class="mt-4 text-lg text-balance text-muted-foreground">
        Every shocker, share and app gets exactly the access you allow, and you can stop everything
        instantly.
      </p>
    </div>

    <div class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <!-- Limits -->
      <div class="{tile} lg:col-span-2">
        <div class="flex items-center gap-3">
          <div class={iconBox}><SlidersHorizontal class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="font-semibold text-foreground">Hard limits that stack</h3>
        </div>
        <p class="-mt-1 text-sm text-muted-foreground">
          Cap intensity and duration per shocker, per share and per API token. Limits apply on top
          of each other, so nobody can go past what you allowed, including you.
        </p>
        <div class="{mock} mt-auto grid gap-x-8 gap-y-4 sm:grid-cols-2" aria-hidden="true">
          {#each limits as limit (limit.label)}
            <div>
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium text-foreground">{limit.label}</span>
                <span class="flex items-center gap-2 text-muted-foreground">
                  Limit
                  {@render toggle(true)}
                </span>
              </div>
              <div class="mt-3 flex items-center gap-3">
                <div class="relative h-1 flex-1 rounded-full bg-foreground/15">
                  <div
                    class="h-full rounded-full bg-foreground/70"
                    style="width: {limit.pct}%"
                  ></div>
                  <span
                    class="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow"
                    style="left: {limit.pct}%"
                  ></span>
                </div>
                <span class="w-10 text-right font-mono text-foreground">{limit.value}</span>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Emergency stop -->
      <div class={tile}>
        <div class="flex items-center gap-3">
          <div class={iconBox}><OctagonX class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="font-semibold text-foreground">Emergency stop</h3>
        </div>
        <p class="-mt-1 text-sm text-muted-foreground">
          Pause a single shocker or a whole share in one click, or halt a hub instantly, even with a
          physical button.
        </p>
        <div
          class="mt-auto overflow-hidden rounded-xl border border-foreground/10 bg-background/60 text-xs"
          aria-hidden="true"
        >
          <div class="flex items-center justify-between px-3 py-2">
            <span class="font-semibold text-foreground">Left Leg</span>
            <span class="flex items-center gap-2.5 text-muted-foreground">
              <span
                class="rounded border border-foreground/10 px-1 text-[9px] font-semibold tracking-wider text-muted-foreground/60"
              >
                LIVE
              </span>
              <Play class="size-3.5" />
              <Ellipsis class="size-3.5" />
            </span>
          </div>
          <div
            class="relative mx-2 mb-2 h-24 overflow-hidden rounded-lg border border-foreground/10"
          >
            <div class="absolute inset-0 flex items-center justify-around blur-[6px]">
              <span class="size-14 rounded-full border-4 border-foreground/10"></span>
              <span class="size-14 rounded-full border-4 border-foreground/10"></span>
            </div>
            <div
              class="absolute top-6 left-4 h-10 w-3 rotate-12 rounded-full bg-sky-500/40 blur-sm"
            ></div>
            <div
              class="absolute inset-0 flex flex-col items-center justify-center gap-1 text-foreground"
            >
              <Pause class="size-6 opacity-70" strokeWidth={1.5} />
              <span class="font-semibold">Paused</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Permissions -->
      <div class={tile}>
        <div class="flex items-center gap-3">
          <div class={iconBox}><ToggleRight class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="font-semibold text-foreground">Granular permissions</h3>
        </div>
        <p class="-mt-1 text-sm text-muted-foreground">
          Choose exactly what each person may do: shock, vibrate, sound or live control.
        </p>
        <div class="mt-auto grid grid-cols-2 gap-2 text-xs" aria-hidden="true">
          {#each permissions as perm (perm.label)}
            <div
              class="flex items-center justify-between gap-2 rounded-lg border border-foreground/10 bg-background/60 px-3 py-2.5 {perm.on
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
          <h3 class="font-semibold text-foreground">Share links on your terms</h3>
        </div>
        <p class="-mt-1 text-sm text-muted-foreground">
          Public links with their own limits, an optional password and an expiry date.
        </p>
        <div class="{mock} mt-auto space-y-2" aria-hidden="true">
          <div class="flex items-center gap-2 truncate font-mono text-foreground">
            <Lock class="size-3 shrink-0 text-primary" />
            openshock.app/u/you/session
          </div>
          <div class="flex justify-between text-muted-foreground">
            <span>Password protected</span>
            <span>Expires in 2h</span>
          </div>
        </div>
      </div>

      <!-- Activity log -->
      <div class={tile}>
        <div class="flex items-center gap-3">
          <div class={iconBox}><History class="size-[18px]" aria-hidden="true" /></div>
          <h3 class="font-semibold text-foreground">Full activity log</h3>
        </div>
        <p class="-mt-1 text-sm text-muted-foreground">
          See every command in real time: who sent it, what type, how strong and how long.
        </p>
        <div class="{mock} mt-auto divide-y divide-foreground/5 py-1" aria-hidden="true">
          {#each logs as log (log.who)}
            <div class="grid grid-cols-[minmax(0,1fr)_4rem_5.5rem] items-center gap-3 py-1.5">
              <span class="truncate text-foreground">{log.who}</span>
              <span class="text-muted-foreground">{log.type}</span>
              <span class="text-right font-mono text-muted-foreground tabular-nums">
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
          <h3 class="font-semibold text-foreground">Scoped API tokens</h3>
        </div>
        <p class="-mt-1 text-sm text-muted-foreground">
          Give apps and integrations only the permissions they need, with their own intensity and
          duration range. Review every access request, and pause or revoke a token anytime.
        </p>
        <div class="{mock} mt-auto flex flex-wrap items-center gap-x-6 gap-y-3" aria-hidden="true">
          <span class="flex flex-wrap gap-1.5 font-mono">
            <span class="rounded bg-primary/10 px-1.5 py-0.5 text-primary">shockers.use</span>
            <span class="rounded bg-foreground/5 px-1.5 py-0.5 text-muted-foreground line-through">
              shockers.edit
            </span>
            <span class="rounded bg-foreground/5 px-1.5 py-0.5 text-muted-foreground line-through">
              devices.edit
            </span>
          </span>
          <span class="flex items-center gap-2 text-muted-foreground">
            Intensity <span class="font-medium text-foreground">10–50%</span>
          </span>
          <span class="flex items-center gap-1.5 text-muted-foreground">
            <Ban class="size-3" /> Revoke anytime
          </span>
        </div>
      </div>

      <!-- Open source -->
      <a
        href="https://github.com/OpenShock"
        target="_blank"
        rel="noopener"
        class="{tile} justify-between bg-linear-to-br from-primary/15 via-card to-card hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
      >
        <div>
          <h3 class="text-lg font-semibold text-foreground">Open source, top to bottom</h3>
          <p class="mt-2 text-sm text-muted-foreground">
            Firmware, server and apps are public. Audit the code, self-host it, or contribute.
          </p>
        </div>
        <span class="flex items-center gap-1.5 text-sm font-medium text-primary">
          View on GitHub
          <ArrowUpRight
            class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </a>
    </div>
  </Container>
</section>
