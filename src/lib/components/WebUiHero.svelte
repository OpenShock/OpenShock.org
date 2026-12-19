<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import { asset } from '$app/paths';
  import Container from './Container.svelte';
  import ArrowUpRightIcon from './icons/ArrowUpRightIcon.svelte';
</script>

<div id="webui-hero">
  <Container>
    <div
      class="relative mx-auto flex max-w-6xl flex-col items-center rounded-lg text-center md:rounded-xl"
    >
      <div
        aria-hidden="true"
        class="absolute inset-0 grid h-1/4 w-full grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
      >
        <div
          class="from-primary h-56 bg-linear-to-br to-purple-400 blur-[106px] dark:from-blue-700"
        ></div>
        <div
          class="h-32 bg-linear-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"
        ></div>
      </div>
      <div class="relative">
        <div
          class="relative inline-flex overflow-hidden rounded-lg bg-zinc-500/25 p-px md:rounded-xl"
          style="width: calc(100% - 5px);"
        >
          <span
            class="absolute inset-[-1000%] animate-[spin_16s_linear_infinite] bg-[conic-gradient(from_225deg_at_50%_50%,#00000000_0%,#00000000_92%,var(--color-zinc-500)_97%,#00000000_100%)]"
          ></span><span
            class="absolute inset-[-1000%] animate-[spin_16s_linear_infinite_8s] bg-[conic-gradient(from_225deg_at_50%_50%,#00000000_0%,#00000000_92%,var(--color-zinc-500)_97%,#00000000_100%)]"
          ></span>
          <!-- width/height let the browser reserve the space before the image loads; without them
               everything below jumps down when it arrives (desktop CLS). -->
          <img
            class="h-auto w-full rounded-[inherit]"
            alt={m.webui_screenshot_alt()}
            style="z-index: 1;"
            width="2400"
            height="1350"
            src={asset('images/frontend/dark/shockers-page-1600.webp')}
            srcset="{asset('images/frontend/dark/shockers-page-960.webp')} 960w, {asset(
              'images/frontend/dark/shockers-page-1600.webp'
            )} 1600w, {asset('images/frontend/dark/shockers-page-2400.webp')} 2400w"
            sizes="(min-width: 1200px) 1152px, calc(100vw - 48px)"
          />
        </div>
      </div>

      <div
        style="z-index: 2;"
        class="absolute inset-0 flex items-center justify-center bg-[linear-gradient(to_bottom,transparent_60%,var(--background)_95%)]"
      >
        <a
          href="https://openshock.app"
          aria-label={m.webui_open_label()}
          target="_blank"
          rel="external noopener"
          class="group overflow-hidden rounded-full border border-zinc-500/10 bg-zinc-500/10 shadow-xl backdrop-blur-md transition hover:scale-110"
        >
          <div
            class="text-primary m-4 flex items-center justify-center rounded-full border border-zinc-500/90 bg-linear-to-b from-zinc-500/50 to-zinc-900/10 p-6 shadow-xl backdrop-blur-md transition group-hover:scale-105"
          >
            <ArrowUpRightIcon />
          </div>
        </a>
      </div>
    </div>
  </Container>
</div>
