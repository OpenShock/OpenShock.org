<script>
  import { asset } from '$app/paths';
  import Container from './Container.svelte';
  import ArrowUpRightIcon from './icons/ArrowUpRightIcon.svelte';
</script>

<div id="webui-hero">
  <Container>
    <div
      class="relative mx-auto max-w-6xl rounded-lg md:rounded-xl flex flex-col items-center text-center"
    >
      <div
        aria-hidden="true"
        class="absolute inset-0 h-1/4 w-full grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
      >
        <div
          class="blur-[106px] h-56 bg-linear-to-br from-primary to-purple-400 dark:from-blue-700"
        ></div>
        <div
          class="blur-[106px] h-32 bg-linear-to-r from-cyan-400 to-sky-300 dark:to-indigo-600"
        ></div>
      </div>
      <div class="relative">
        <div
          class="relative inline-flex rounded-lg md:rounded-xl bg-zinc-500/25 overflow-hidden p-px"
          style="width: calc(100% - 5px);"
        >
          <span
            class="absolute inset-[-1000%] animate-[spin_16s_linear_infinite] bg-[conic-gradient(from_225deg_at_50%_50%,#00000000_0%,#00000000_92%,var(--color-zinc-500)_97%,#00000000_100%)]"
          ></span><span
            class="absolute inset-[-1000%] animate-[spin_16s_linear_infinite_8s] bg-[conic-gradient(from_225deg_at_50%_50%,#00000000_0%,#00000000_92%,var(--color-zinc-500)_97%,#00000000_100%)]"
          ></span>
          <img
            class="rounded-[inherit]"
            alt="Shockers"
            style="z-index: 1;"
            src={asset('images/frontend/dark/shockers-page.webp')}
          />
        </div>
      </div>

      <div
        style="z-index: 2;"
        class="absolute inset-0 flex items-center justify-center bg-[linear-gradient(to_bottom,transparent_60%,var(--background)_95%)]"
      >
        <a
          href="https://openshock.app"
          aria-label="OpenShock app"
          target="_blank"
          rel="external noopener"
          class="group overflow-hidden rounded-full border border-zinc-500/10 bg-zinc-500/10 shadow-xl backdrop-blur-md transition hover:scale-110"
        >
          <div
            class="m-4 flex items-center justify-center rounded-full border border-zinc-500/90 bg-linear-to-b from-zinc-500/50 to-zinc-900/10 p-6 text-primary shadow-xl backdrop-blur-md transition group-hover:scale-105"
          >
            <ArrowUpRightIcon />
          </div>
        </a>
      </div>
    </div>
  </Container>
</div>
