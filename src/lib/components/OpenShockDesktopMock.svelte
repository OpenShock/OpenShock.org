<script lang="ts">
  import { ChevronDown, LayoutGrid, Square, Wifi } from '@lucide/svelte';
  import { asset } from '$app/paths';
  import { desktopModules } from '#lib/data/desktopModules.js';

  const chevronModules = new Set(['Sentry', 'Example Module', 'ShockOSC', 'Local Relay']);
  const modules = desktopModules.map((m) => ({
    ...m,
    chevron: chevronModules.has(m.name),
    active: m.name === 'ForzaShock',
  }));

  const connections = ['SignalR', 'Hub 1', 'Hub 2'];
</script>

<div class="bg-card ring-foreground/10 overflow-hidden rounded-xl shadow-2xl ring-1">
  <!-- Window chrome / title bar -->
  <div class="border-foreground/10 bg-muted flex items-center border-b px-3 py-2">
    <div class="flex items-center gap-2">
      <img src={asset('branding/Icon/Icon.svg')} alt="OpenShock" class="size-3.5" />
      <span class="text-foreground text-xs font-medium">OpenShock</span>
    </div>
    <div class="ml-auto flex items-center gap-2">
      <span class="h-3 w-3 rounded-full bg-red-500"></span>
      <span class="h-3 w-3 rounded-full bg-yellow-400"></span>
      <span class="h-3 w-3 rounded-full bg-green-500"></span>
    </div>
  </div>

  <!-- App body: sidebar + main pane -->
  <div class="flex min-h-[320px]">
    <!-- Sidebar -->
    <div class="border-foreground/10 flex w-[42%] flex-col border-r p-3">
      <img
        src={asset('branding/Logo/NavbarLogoSpin.svg')}
        alt="OpenShock"
        class="h-7 self-start px-1"
      />

      <div class="border-foreground/10 -mx-3 my-2 border-t"></div>

      <div class="text-foreground flex items-center gap-2 px-2 py-1.5 text-[11px] font-medium">
        <LayoutGrid class="size-3.5" />
        Manage Modules
      </div>

      <div class="border-foreground/10 -mx-3 my-2 border-t"></div>

      <div class="mt-1 flex flex-col gap-0.5">
        {#each modules as mod (mod.name)}
          <div
            class="flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] {mod.active
              ? 'border-primary bg-primary/10 text-primary border-l-2 font-medium'
              : 'text-muted-foreground border-l-2 border-transparent'}"
          >
            {#if mod.img}
              <img src={mod.img} alt={mod.name} class="size-3.5 rounded-sm" />
            {:else if mod.icon}
              <mod.icon class="size-3.5" />
            {/if}
            <span class="grow truncate">{mod.name}</span>
            {#if mod.chevron}
              <ChevronDown class="size-3 opacity-60" />
            {/if}
          </div>
        {/each}
      </div>

      <!-- Connection status -->
      <div class="mt-auto">
        <div class="border-foreground/10 -mx-3 mb-3 border-t"></div>
        <div class="flex items-center justify-around">
          {#each connections as conn (conn)}
            <div class="flex flex-col items-center gap-1">
              <span class="text-muted-foreground text-[9px]">{conn}</span>
              <Wifi class="size-3.5 text-green-500" />
            </div>
          {/each}
        </div>
        <div class="mt-3 flex items-center gap-2 px-1">
          <div class="from-primary/60 size-6 rounded-full bg-linear-to-br to-purple-500/60"></div>
          <span class="text-foreground text-[11px] font-medium">OpenShock</span>
        </div>
      </div>
    </div>

    <!-- Main pane -->
    <div class="flex grow flex-col gap-3 p-4">
      <div>
        <h3 class="text-foreground text-lg font-bold">ForzaShock</h3>
        <p class="text-muted-foreground mt-0.5 text-[11px] leading-snug">
          Forza Horizon telemetry → OpenShock. Enable "Data Out" and target 127.0.0.1.
        </p>
      </div>

      <!-- Status bar -->
      <div
        class="bg-accent/50 ring-foreground/10 flex items-center gap-3 rounded-lg px-3 py-2.5 ring-1"
      >
        <Square class="fill-muted-foreground text-muted-foreground size-4" />
        <span class="text-foreground text-[11px]">
          Stopped — packets: <span class="font-semibold">0</span>, detections:
          <span class="font-semibold">0</span>
        </span>
        <span
          class="bg-primary text-primary-foreground ml-auto rounded-md px-3 py-1 text-[10px] font-semibold tracking-wide uppercase"
        >
          Start
        </span>
      </div>

      <!-- Telemetry panel -->
      <div class="bg-accent/50 ring-foreground/10 flex grow flex-col rounded-lg p-3 ring-1">
        <span class="text-foreground text-[11px] font-medium">Live telemetry (last 30s)</span>
        <div class="border-foreground/10 mt-2 flex grow flex-col rounded-md border p-2">
          <span class="text-[9px] text-orange-400">AccelMag (max 30.0)</span>
          <span class="text-[9px] text-sky-400">VelDiff (max 0.1)</span>
          <div class="mt-auto flex items-center justify-between">
            <span class="text-muted-foreground text-[9px]">-30s</span>
            <span class="text-muted-foreground text-[9px]">now</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
