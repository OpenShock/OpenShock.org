<script lang="ts">
  import { Hand, Package, PackageOpen } from '@lucide/svelte';
  import { asset } from '$app/paths';
  import { m } from '#lib/paraglide/messages.js';
  import { onMount } from 'svelte';
  import type HubCanvasComponent from './HubCanvas.svelte';

  let container: HTMLDivElement;
  let HubCanvas = $state<typeof HubCanvasComponent>();
  let loaded = $state(false);
  let open = $state(false);

  const modelUrl = asset('models/openshock-hub.glb');

  onMount(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return; // keep the static image (three.js needs WebGL 2)
    gl.getExtension('WEBGL_lose_context')?.loseContext(); // free the probe context right away

    // Only download three.js + the model once the viewer is about to scroll into view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        // On failure (e.g. offline) the static image simply stays.
        import('./HubCanvas.svelte').then(
          (m) => (HubCanvas = m.default),
          () => {}
        );
      },
      { rootMargin: '300px' }
    );
    observer.observe(container);
    return () => observer.disconnect();
  });
</script>

<div
  bind:this={container}
  class="border-foreground/10 bg-card/40 relative aspect-4/3 w-full overflow-hidden rounded-2xl border"
>
  <!-- soft brand glow behind the model -->
  <div
    aria-hidden="true"
    class="bg-primary/20 pointer-events-none absolute top-1/2 left-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
  ></div>

  <img
    src={asset('images/OpenShockCoreV2CasePink.webp')}
    alt={m.hardware_poster_alt()}
    aria-hidden={loaded}
    loading="lazy"
    class="absolute inset-0 m-auto h-3/4 w-3/4 object-contain transition-opacity duration-700 {loaded
      ? 'opacity-0'
      : 'opacity-100'}"
  />

  {#if HubCanvas}
    <div
      role="img"
      aria-label={m.hardware_viewer_label()}
      class="absolute inset-0 cursor-grab transition-opacity duration-700 active:cursor-grabbing {loaded
        ? 'opacity-100'
        : 'opacity-0'}"
    >
      <HubCanvas url={modelUrl} {open} onloaded={() => (loaded = true)} />
    </div>
  {/if}

  {#if loaded}
    <div class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
      <div
        class="border-foreground/10 bg-background/70 flex rounded-lg border p-1 text-xs font-medium backdrop-blur-sm"
        role="group"
        aria-label={m.hardware_view_label()}
      >
        {#each [{ value: false, label: m.hardware_view_closed(), icon: Package }, { value: true, label: m.hardware_view_open(), icon: PackageOpen }] as option (option.value)}
          <button
            type="button"
            aria-pressed={open === option.value}
            onclick={() => (open = option.value)}
            class="flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors {open ===
            option.value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'}"
          >
            <option.icon class="size-3.5" aria-hidden="true" />
            {option.label}
          </button>
        {/each}
      </div>
      <span class="text-muted-foreground hidden items-center gap-1.5 text-xs sm:flex">
        <Hand class="size-3.5" aria-hidden="true" />
        {m.hardware_drag_hint()}
      </span>
    </div>
  {/if}
</div>
