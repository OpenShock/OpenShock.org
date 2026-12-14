<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import WindowsIcon from './icons/WindowsIcon.svelte';

  let { class: className = '' }: { class?: string } = $props();
</script>

<a
  href="https://github.com/OpenShock/Desktop/releases/latest"
  target="_blank"
  rel="external noopener"
  class="group bg-primary text-primary-foreground shadow-primary/25 hover:shadow-primary/40 inline-flex items-center gap-3 rounded-xl px-5 py-3 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl {className}"
>
  <WindowsIcon class="size-7" />
  <span class="flex flex-col text-left leading-tight">
    <span class="text-[11px] font-medium opacity-80">{m.desktop_download_for()}</span>
    <span class="text-base font-bold">{m.desktop_download_platforms()}</span>
  </span>
</a>
