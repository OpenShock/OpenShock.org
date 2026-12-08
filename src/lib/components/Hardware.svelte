<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import { splitAround } from '#lib/i18n/rich.js';
  import { asset } from '$app/paths';
  import Container from './Container.svelte';
  import ArrowRightIcon from './icons/ArrowRightIcon.svelte';
  import DiyIcon from './icons/DiyIcon.svelte';
  import StoreIcon from './icons/StoreIcon.svelte';

  const [vendorsBefore, vendorsAfter] = splitAround((link) => m.hardware_description_3({ link }));
</script>

<div id="hardware">
  <Container>
    <img src={asset('icons/chip.webp')} alt={m.hardware_chip_alt()} class="h-6 w-6" />

    <div
      class="flex-row-reverse justify-between space-y-6 text-gray-600 md:flex md:gap-6 md:space-y-0 lg:items-center lg:gap-12"
    >
      <div class="md:5/12 transition duration-700 hover:scale-105 lg:w-1/2">
        <img
          src={asset('images/OpenShockCoreV2CasePink.webp')}
          alt={m.hardware_hub_alt()}
          loading="lazy"
          width=""
          height=""
          class="w-full"
        />
      </div>
      <div class="md:7/12 lg:w-1/2">
        <h2 class="text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
          {m.hardware_title()}
        </h2>
        <p class="my-8 text-gray-600 dark:text-gray-300">
          {m.hardware_description()}
          <br /><br />
          {m.hardware_description_2()}
          <br /><br />
          {vendorsBefore}<a
            class="text-primary"
            href="https://wiki.openshock.org/vendors/hardware/"
          >
            {m.hardware_vendors_link()}
          </a>{vendorsAfter}
        </p>
        <div class="space-y-4">
          <a
            target="_blank"
            href="https://wiki.openshock.org/guides/diy/"
            class="hover:text-primary my-4 flex cursor-pointer gap-4 transition duration-300 md:items-center"
          >
            <div class="flex h-12 w-12 gap-4 rounded-full bg-indigo-100 dark:bg-indigo-900/20">
              <DiyIcon class="m-auto h-6 w-6 text-indigo-500 dark:text-indigo-400" />
            </div>
            <div class="flex w-5/6">
              <h3 class="grow text-lg font-semibold">{m.hardware_diy_guides()}</h3>
              <ArrowRightIcon
                class="group/a-hover:text-primary h-7 w-7 -translate-x-4 text-2xl transition duration-300"
              />
            </div>
          </a>

          <div class="border border-gray-100 dark:border-gray-800"></div>

          <a
            target="_blank"
            href="https://wiki.openshock.org/vendors/hardware/"
            class="hover:text-primary my-4 flex cursor-pointer gap-4 transition duration-300 md:items-center"
          >
            <div class="flex h-12 w-12 gap-4 rounded-full bg-teal-100 dark:bg-teal-900/20">
              <StoreIcon class="m-auto h-6 w-6 text-teal-600 dark:text-teal-400" />
            </div>
            <div class="flex w-5/6">
              <h3 class="grow text-lg font-semibold">{m.hardware_vendor_list()}</h3>
              <ArrowRightIcon
                class="group/b-hover:text-primary h-7 w-7 -translate-x-4 text-2xl transition duration-300"
              />
            </div>
          </a>
        </div>
      </div>
    </div>
  </Container>
</div>
