<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import { localizedHref } from '#lib/i18n/links.js';
  import LanguageSwitcher from './LanguageSwitcher.svelte';
  import { asset } from '$app/paths';
  import CloudflareLogo from './CloudflareLogo.svelte';
  import Container from './Container.svelte';
  import DiscordIcon from './icons/DiscordIcon.svelte';
  import GithubIcon from './icons/GithubIcon.svelte';
  import XIcon from './icons/XIcon.svelte';

  const year = String(new Date().getFullYear());
</script>

<footer class="relative border-t border-gray-200/40 dark:border-gray-800/60">
  <!-- Top gradient accent line -->
  <div
    class="from-primary via-brand absolute top-0 right-0 left-0 h-px bg-linear-to-r to-transparent"
  ></div>

  <Container>
    <div class="py-16 md:py-20">
      <!-- Main grid -->
      <div class="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:gap-x-12">
        <!-- Brand column (spans full width on mobile) -->
        <div class="col-span-2 space-y-6 md:col-span-1">
          <a href={localizedHref('/#home')} class="inline-flex items-center space-x-2">
            <img class="h-8" src={asset('branding/Logo/Logo.svg')} alt={m.footer_logo_alt()} />
          </a>
          <p class="max-w-xs text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            {m.footer_tagline()}
          </p>
          <!-- Social icons -->
          <div class="flex items-center gap-3">
            <a
              href="https://github.com/OpenShock"
              target="_blank"
              rel="external noopener"
              aria-label="GitHub"
              class="hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border border-gray-300/60 text-gray-500 transition dark:border-gray-700/60 dark:text-gray-400"
            >
              <GithubIcon />
            </a>
            <a
              href="https://discord.gg/OpenShock"
              target="_blank"
              rel="external noopener"
              aria-label="Discord"
              class="hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border border-gray-300/60 text-gray-500 transition dark:border-gray-700/60 dark:text-gray-400"
            >
              <DiscordIcon />
            </a>
            <a
              href="https://x.com/OpenShockORG"
              target="_blank"
              rel="external noopener"
              aria-label="X (Twitter)"
              class="hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border border-gray-300/60 text-gray-500 transition dark:border-gray-700/60 dark:text-gray-400"
            >
              <XIcon />
            </a>
          </div>
        </div>

        <!-- Product links -->
        <div class="space-y-5">
          <h3 class="text-xs font-semibold tracking-widest text-gray-900 uppercase dark:text-white">
            {m.footer_product()}
          </h3>
          <ul class="space-y-3 text-sm text-gray-500 dark:text-gray-400">
            <li>
              <a href={localizedHref('/#home')} class="hover:text-primary transition">
                {m.nav_home()}
              </a>
            </li>
            <li>
              <a href={localizedHref('/#features')} class="hover:text-primary transition">
                {m.nav_features()}
              </a>
            </li>
            <li>
              <a href={localizedHref('/#hardware')} class="hover:text-primary transition">
                {m.nav_hardware()}
              </a>
            </li>
            <li>
              <a
                href="https://openshock.app"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                OpenShock.app
              </a>
            </li>
          </ul>
        </div>

        <!-- Resources links -->
        <div class="space-y-5">
          <h3 class="text-xs font-semibold tracking-widest text-gray-900 uppercase dark:text-white">
            {m.footer_resources()}
          </h3>
          <ul class="space-y-3 text-sm text-gray-500 dark:text-gray-400">
            <li>
              <a
                href="https://wiki.openshock.org"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                {m.footer_wiki_docs()}
              </a>
            </li>
            <li>
              <a
                href="https://github.com/OpenShock"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://discord.gg/OpenShock"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                Discord
              </a>
            </li>
            <li>
              <a
                href="https://x.com/OpenShockORG"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                X (Twitter)
              </a>
            </li>
          </ul>
        </div>

        <!-- Legal links -->
        <div class="space-y-5">
          <h3 class="text-xs font-semibold tracking-widest text-gray-900 uppercase dark:text-white">
            {m.footer_legal()}
          </h3>
          <ul class="space-y-3 text-sm text-gray-500 dark:text-gray-400">
            <li>
              <a
                href="https://openshock.org/tos"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                {m.footer_terms()}
              </a>
            </li>
            <li>
              <a
                href="https://openshock.org/pp"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                {m.footer_privacy()}
              </a>
            </li>
            <li>
              <a
                href="https://wiki.openshock.org/legal/license/"
                target="_blank"
                rel="external noopener"
                class="hover:text-primary transition"
              >
                {m.footer_license()}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div
        class="mt-16 flex flex-col items-center justify-between gap-6 border-t border-gray-200/40 pt-8 text-sm text-gray-500 sm:flex-row dark:border-gray-800/60 dark:text-gray-400"
      >
        <span class="flex-1">{m.footer_copyright({ year })}</span>

        <a
          href="https://cloudflare.com"
          target="_blank"
          rel="external noopener"
          class="flex items-center gap-2 opacity-60 transition hover:opacity-100"
          title={m.footer_sponsor_title()}
        >
          <span class="text-xs">{m.footer_sponsored_by()}</span>
          <CloudflareLogo class="-my-1 h-6 w-auto" />
        </a>

        <div class="flex flex-1 items-center justify-end gap-4">
          <LanguageSwitcher />
          <a href="mailto:admin@openshock.org" class="hover:text-primary transition">
            admin@openshock.org
          </a>
        </div>
      </div>
    </div>
  </Container>
</footer>
