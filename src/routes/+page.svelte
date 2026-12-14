<script lang="ts">
  import Features from '#lib/components/Features.svelte';
  import FeaturesHero from '#lib/components/FeaturesHero.svelte';
  import Hardware from '#lib/components/Hardware.svelte';
  import HeroSection from '#lib/components/HeroSection.svelte';
  import OpenShockDesktop from '#lib/components/OpenShockDesktop.svelte';
  import PageMeta from '#lib/components/PageMeta.svelte';
  import Partners from '#lib/components/Partners.svelte';
  import WebUiHero from '#lib/components/WebUiHero.svelte';
  import { homeEmbed } from '#lib/discordEmbed.js';
  import { m } from '#lib/paraglide/messages.js';
</script>

<PageMeta title={m.meta_title()} description={m.meta_description()} discordEmbed={homeEmbed()} />

<main class="mb-40 space-y-32 md:space-y-44">
  <HeroSection />
  <WebUiHero />
  <FeaturesHero />
  <Hardware />
  <Features />
  <OpenShockDesktop />
  <Partners />
</main>
