<script>
  import Features from '#lib/components/Features.svelte';
  import FeaturesHero from '#lib/components/FeaturesHero.svelte';
  import Hardware from '#lib/components/Hardware.svelte';
  import HeroSection from '#lib/components/HeroSection.svelte';
  import OpenShockDesktop from '#lib/components/OpenShockDesktop.svelte';
  import Partners from '#lib/components/Partners.svelte';
  import WebUiHero from '#lib/components/WebUiHero.svelte';
</script>

<main class="mb-40 space-y-32 md:space-y-44">
  <HeroSection />
  <WebUiHero />
  <FeaturesHero />
  <Hardware />
  <Features />
  <OpenShockDesktop />
  <Partners />
</main>
