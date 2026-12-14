<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import { asset } from '$app/paths';
  import Container from './Container.svelte';
</script>

<div id="integrations-hero">
  <Container>
    <div>
      <h2 class="text-center font-bold text-gray-800 md:text-4xl dark:text-white">
        {m.integrations_title()}
      </h2>
      <p class="mx-auto mt-8 text-center text-gray-700 dark:text-gray-300">
        {m.integrations_description()}
      </p>
      <p class="mx-auto text-center text-sm text-gray-500 dark:text-gray-800">
        {m.integrations_disclaimer()}
      </p>
      <div class="mt-12 grid grid-cols-2 sm:grid-cols-4">
        <a
          class="p-4"
          target="_blank"
          rel="external noopener"
          href="https://github.com/OpenShock/ShockOSC"
        >
          <img
            src={asset('images/games/VRC_Logo.png')}
            class="mx-auto h-12 w-auto"
            loading="lazy"
            alt="VRChat"
            width=""
            height=""
          />
        </a>
        <a
          class="p-4 grayscale"
          target="_blank"
          rel="external noopener"
          href="https://github.com/OpenShock/ShockOSC"
        >
          <img
            src={asset('images/games/CVR-white-small.png')}
            class="mx-auto h-12 w-auto"
            loading="lazy"
            alt="ChilloutVR"
            width=""
            height=""
          />
        </a>
        <a
          class="flex p-4 grayscale transition duration-200 hover:grayscale-0"
          target="_blank"
          rel="external noopener"
          href="https://modrinth.com/mod/shockcraft"
        >
          <img
            src={asset('images/games/Minecraft_franchise_logo.svg')}
            class="m-auto h-9 w-auto"
            loading="lazy"
            alt="Minecraft"
            width=""
            height=""
          />
        </a>
        <a
          class="flex p-4"
          target="_blank"
          rel="external noopener"
          href="https://github.com/OpenShock/DiscordBot"
        >
          <img
            src={asset('images/games/discord-logo-white.svg')}
            class="m-auto h-8 w-auto"
            loading="lazy"
            alt="Discord"
            width=""
            height=""
          />
        </a>
      </div>
    </div>
  </Container>
</div>
