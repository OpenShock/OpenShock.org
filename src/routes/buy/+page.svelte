<script lang="ts">
  import { SvelteURL } from 'svelte/reactivity';
  import { onMount } from 'svelte';
  import { replaceState } from '$app/navigation';
  import { page } from '$app/state';
  import Container from '#lib/components/Container.svelte';
  import vendors from '../../../catalog/vendors.json';
  const regions: Record<string, string> = {
    EU: 'Europe',
    NA: 'North America',
    SA: 'South America',
    OCEANIA: 'Oceania',
    GLOBAL: 'Worldwide',
  };
  const options = {
    hubs: 'Hubs',
    shockers: 'Shockers',
    prints3d: '3D prints',
    official: 'Official designs',
  };
  type Filter = keyof typeof options;
  const keys = Object.keys(options) as Filter[];
  let region = $state('');
  let filters = $state<Filter[]>([]);
  const results = $derived(
    vendors.filter(
      (v) =>
        (!region || v.shipsTo === 'GLOBAL' || v.shipsTo === region) &&
        filters.every((key) => v[key])
    )
  );
  onMount(() => {
    const params = page.url.searchParams;
    region = params.get('region') ?? '';
    if (!Object.hasOwn(regions, region)) region = '';
    filters = keys.filter((key) => params.get(key) === '1');
  });
  function update() {
    const url = new SvelteURL(page.url.href);
    for (const key of keys) {
      if (filters.includes(key)) url.searchParams.set(key, '1');
      else url.searchParams.delete(key);
    }
    if (region) url.searchParams.set('region', region);
    else url.searchParams.delete('region');
    url.hash = '';
    // eslint-disable-next-line svelte/no-navigation-without-resolve -- Keep the current localized path and change only filters.
    replaceState(url, page.state);
  }
</script>

<svelte:head>
  <title>Buy hardware · OpenShock</title>
  <meta
    name="description"
    content="Find community sellers of OpenShock hubs, shockers and 3D prints by shipping region and design."
  />
</svelte:head>
<main class="pt-32 pb-28">
  <Container>
    <p class="text-primary text-sm font-semibold tracking-widest uppercase">Community vendors</p>
    <h1 class="my-4 text-5xl font-bold tracking-tight">Buy hardware</h1>
    <p class="text-muted-foreground max-w-2xl">
      Compare independent sellers and contact them directly to confirm stock, shipping and payment.
      Listings are self-reported. OpenShock does not vet sellers or guarantee their products or
      services.
    </p>
    <div
      class="border-foreground/10 my-8 flex flex-wrap items-center gap-5 border-y py-5"
      onchange={update}
    >
      <label>
        Ships to
        <select class="bg-card border-foreground/20 rounded-lg border p-2" bind:value={region}>
          <option value="">Any destination</option>
          {#each Object.entries(regions) as [code, label] (code)}<option value={code}>
              {label}
            </option>{/each}
        </select>
      </label>
      {#each keys as key (key)}
        <label class="cursor-pointer">
          <input class="accent-primary" type="checkbox" value={key} bind:group={filters} />
          {options[key]}
        </label>
      {/each}
    </div>
    <p class="text-muted-foreground mb-4 text-sm" aria-live="polite">
      {results.length} of {vendors.length} sellers · Official designs use OpenShock PCBs designed by Nullstalgia.
    </p>
    <div class="grid items-start gap-5 lg:grid-cols-2">
      {#each results as vendor (vendor.id)}
        <article
          id={vendor.id}
          class="bg-card border-foreground/10 target:border-primary scroll-mt-28 rounded-2xl border p-6 wrap-anywhere"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-bold">{vendor.name}</h2>
            {#if vendor.paused}<strong class="text-primary">Sales on hold</strong>{/if}
          </div>
          <p class="text-muted-foreground mt-1 text-sm">
            From {vendor.origin} · Ships to {vendor.destination ?? regions[vendor.shipsTo]}
          </p>
          <div class="my-4 flex flex-wrap gap-2">
            {#each keys.filter((key) => vendor[key]) as key (key)}
              <span class="bg-foreground/5 rounded-lg px-3 py-1 text-sm">{options[key]}</span>
            {/each}
            {#if !vendor.official}<span class="bg-foreground/5 rounded-lg px-3 py-1 text-sm">
                Custom designs
              </span>{/if}
          </div>
          {#each vendor.contact as line, i (i)}{@render paragraph(line)}{/each}
          <details class="border-foreground/10 mt-4 border-t pt-4">
            <summary class="cursor-pointer font-semibold">Seller details</summary>
            {#each vendor.about as line, i (i)}{@render paragraph(line)}{/each}
          </details>
        </article>
      {:else}
        <p>
          No matching sellers. <button
            class="underline"
            onclick={() => {
              filters = [];
              region = '';
              update();
            }}
          >
            Clear filters
          </button>
        </p>
      {/each}
    </div>
    <p class="mt-10">
      Want to list your shop? Contact a maintainer on <a href="https://discord.gg/OpenShock">
        Discord
      </a>.
    </p>
  </Container>
</main>
{#snippet paragraph(line: (string | { label: string; url: string })[])}
  <p class="mt-2 text-sm leading-relaxed">
    {#each line as part, i (i)}{#if typeof part === 'string'}{part}{:else}<a
          href={part.url}
          rel="external noreferrer"
        >
          {part.label}
        </a>{/if}{/each}
  </p>
{/snippet}

<style>
  a {
    color: var(--primary);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
</style>
