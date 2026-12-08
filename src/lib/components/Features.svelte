<script lang="ts">
  import { m } from '#lib/paraglide/messages.js';
  import { asset } from '$app/paths';
  import Container from './Container.svelte';
  import ArrowRightIcon from './icons/ArrowRightIcon.svelte';
  import SparklesIcon from './icons/SparklesIcon.svelte';
</script>

<div id="features">
  <Container>
    <div class="md:w-2/3 lg:w-1/2">
      <SparklesIcon class="text-brand h-6 w-6" />

      <h2 class="my-8 text-2xl font-bold text-gray-700 md:text-4xl dark:text-white">
        {m.features_title()}
      </h2>
      <p class="text-gray-600 dark:text-gray-300">
        {m.features_description()}
        <br /><br />
        {m.features_description_2()}
      </p>
    </div>
    <div
      class="mt-16 grid divide-x divide-y divide-gray-100 overflow-hidden rounded-3xl border border-gray-100 text-gray-600 sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 xl:grid-cols-4 dark:divide-gray-700 dark:border-gray-700"
    >
      <div
        class="group relative bg-white transition hover:z-1 hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-800"
      >
        <div class="relative space-y-8 p-8 py-12">
          <img
            src={asset('images/features/speed-64.png')}
            class="w-12"
            width="512"
            height="512"
            alt=""
          />

          <div class="space-y-2">
            <h5
              class="group-hover:text-primary text-xl font-semibold text-gray-700 transition dark:text-white"
            >
              {m.features_latency_title()}
            </h5>
            <p class="text-gray-600 dark:text-gray-300">
              {m.features_latency_description()}
            </p>
          </div>
          <!-- <a
            href="#"
            class="flex items-center justify-between group-hover:text-gray-400"
          >
            <span class="text-sm">Read more</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="w-5 h-5 -translate-x-4 text-2xl opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            >
              <path
                fill-rule="evenodd"
                d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                clip-rule="evenodd"></path>
            </svg>
          </a>-->
        </div>
      </div>
      <div
        class="group relative bg-white transition hover:z-1 hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-800"
      >
        <div class="relative space-y-8 p-8 py-12">
          <img
            src={asset('images/features/dashboard-96.png')}
            class="w-12"
            width="512"
            height="512"
            alt=""
          />

          <div class="space-y-2">
            <h5
              class="group-hover:text-primary text-xl font-semibold text-gray-700 transition dark:text-white"
            >
              {m.features_webui_title()}
            </h5>
            <p class="text-gray-600 dark:text-gray-300">
              {m.features_webui_description()}
            </p>
          </div>
          <a
            href="https://openshock.app"
            target="_blank"
            class="flex items-center justify-between group-hover:text-gray-400"
          >
            <span class="text-sm">{m.features_webui_link()}</span>
            <ArrowRightIcon
              class="h-5 w-5 -translate-x-4 text-2xl opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </a>
        </div>
      </div>
      <div
        class="group relative bg-white transition hover:z-1 hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-800"
      >
        <div class="relative space-y-8 p-8 py-12">
          <img
            src={asset('images/features/controller-96.png')}
            class="w-12"
            width="512"
            height="512"
            alt=""
          />

          <div class="space-y-2">
            <h5
              class="group-hover:text-primary text-xl font-semibold text-gray-700 transition dark:text-white"
            >
              {m.features_games_title()}
            </h5>
            <p class="text-gray-600 dark:text-gray-300">
              {m.features_games_description()}
            </p>
          </div>
          <a
            href="https://github.com/OpenShock/awesome-openshock"
            target="_blank"
            class="flex items-center justify-between group-hover:text-gray-400"
          >
            <span class="text-sm">{m.features_games_link()}</span>
            <ArrowRightIcon
              class="h-5 w-5 -translate-x-4 text-2xl opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </a>
        </div>
      </div>
      <div
        class="group relative bg-gray-50 transition hover:z-1 hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-900"
      >
        <div
          class="relative space-y-8 p-8 py-12 transition duration-300 group-hover:bg-white dark:group-hover:bg-gray-800"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/4341/4341025.png"
            class="w-12"
            width="512"
            height="512"
            alt=""
          />

          <div class="space-y-2">
            <h5
              class="group-hover:text-primary text-xl font-semibold text-gray-700 transition dark:text-white"
            >
              {m.features_more_title()}
            </h5>
            <p class="text-gray-600 dark:text-gray-300">
              {m.features_more_description()}
            </p>
          </div>
          <a
            href="https://github.com/orgs/OpenShock/repositories"
            class="flex items-center justify-between group-hover:text-gray-400"
          >
            <span class="text-sm">{m.features_more_link()}</span>
            <ArrowRightIcon
              class="h-5 w-5 -translate-x-4 text-2xl opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </a>
        </div>
      </div>
    </div>
  </Container>
</div>
