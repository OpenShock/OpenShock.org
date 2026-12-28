<script lang="ts">
  import { localizedHref } from '#lib/i18n/links.js';
  import { onMount, tick } from 'svelte';
  import { asset } from '$app/paths';
  import Container from '#lib/components/Container.svelte';
  import { offers, parseCatalog, type Snapshot } from '#lib/catalog.js';
  const categories = {
    all: 'All hardware',
    kit: 'Starter kits',
    hub: 'Hubs',
    device: 'Shockers',
    extra: 'Accessories',
  };
  const names = new Intl.DisplayNames(['en'], { type: 'region' });
  const price = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' });
  let catalogs = $state<Snapshot[]>([]);
  let preview = $state<Snapshot>();
  let error = $state(''),
    loading = $state(true),
    offline = $state(false);
  let now = $state(Date.now());
  let country = $state(''),
    category = $state('all'),
    online = $state(false),
    available = $state(false),
    sort = $state('stock');
  const all = $derived((preview ? [preview] : catalogs).flatMap((s) => offers(s, now)));
  const countries = $derived([...new Set(all.flatMap((p) => p.shipsTo))].sort());
  const results = $derived(
    all
      .filter(
        (p) =>
          (!country || p.shipsTo.includes(country)) &&
          (category === 'all' || p.category === category) &&
          (!online || p.method !== 'Inquiry') &&
          (!available || p.limit)
      )
      .sort((a, b) =>
        sort === 'price'
          ? (a.price ?? Infinity) - (b.price ?? Infinity)
          : sort === 'seller'
            ? a.seller.localeCompare(b.seller)
            : Number(!!b.limit) - Number(!!a.limit)
      )
  );
  let dialog: HTMLDialogElement;
  let selection = $state(''),
    qty = $state(1),
    message = $state('');
  const item = $derived(all.find((p) => p.key === selection));
  const draft = $derived(
    item
      ? 'Hi ' +
          item.seller +
          ', could you confirm pricing and shipping' +
          (country ? ' to ' + names.of(country) : '') +
          ' for ' +
          qty +
          ' × ' +
          item.product +
          '?'
      : ''
  );
  const valid = $derived(item && Number.isInteger(qty) && qty >= 1 && qty <= item.limit);
  async function select(key: string) {
    selection = key;
    qty = 1;
    message = '';
    await tick();
    dialog.showModal();
  }
  onMount(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch('/api/catalog', { signal: controller.signal });
        if (!response.ok) throw Error();
        catalogs = await response.json();
        offline = catalogs.some((c) => c.failed);
      } catch {
        offline = true;
      } finally {
        now = Date.now();
        loading = false;
      }
    }
    void refresh();
    const interval = setInterval(refresh, 60000);
    return () => {
      controller.abort();
      clearInterval(interval);
    };
  });
  function reset() {
    country = '';
    category = 'all';
    online = false;
    available = false;
    sort = 'stock';
  }
  async function loadFile(file?: File) {
    if (!file) return;
    try {
      if (file.size > 128000) throw Error('File exceeds 128 KB.');
      preview = {
        data: parseCatalog(JSON.parse(await file.text())),
        failed: false,
        good: Date.now(),
      };
      error = '';
      reset();
    } catch (e) {
      error = e instanceof Error ? e.message : 'Invalid catalog';
    }
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      message = 'Copied. Send it directly to the seller.';
    } catch {
      message = 'Select and copy the message above.';
    }
  }
</script>

<svelte:head>
  <title>Buy hardware · OpenShock</title><meta name="robots" content="noindex" />
</svelte:head>
<main class="pt-28 pb-32">
  <Container>
    <section
      class="bg-card border-foreground/10 relative mb-8 overflow-hidden rounded-3xl border px-7 py-10 sm:px-12"
    >
      <img
        src={asset('images/OpenShockCoreV2CasePink.webp')}
        alt=""
        class="absolute top-0 right-0 hidden h-full w-1/3 object-contain md:block"
      />
      <div class="relative md:w-2/3">
        <p class="text-primary mb-3 text-xs font-bold tracking-widest uppercase">
          Storefront prototype
        </p>
        <h1 class="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">Buy hardware</h1>
        <p class="text-muted-foreground mb-4">
          Compare independent sellers and find a kit that ships to you. These listings are
          fictional. No orders or payments are processed.
        </p>
        <a class="font-semibold underline underline-offset-4" href={localizedHref('/buy')}>
          Shop with real vendors ↗
        </a>
      </div>
    </section>
    <div class="flex flex-wrap items-center gap-3">
      <label>
        Ship to <select bind:value={country}>
          <option value="">Any destination</option>{#each countries as code (code)}<option
              value={code}
            >
              {names.of(code)}
            </option>{/each}
        </select>
      </label>
      <label><input type="checkbox" bind:checked={available} /> Available only</label>
      <label><input type="checkbox" bind:checked={online} /> Online checkout only</label>
      <label class="sm:ml-auto">
        Sort by <select bind:value={sort}>
          <option value="stock">Availability</option><option value="price">
            Lowest price
          </option><option value="seller">Seller</option>
        </select>
      </label>
    </div>
    <div class="my-6 flex flex-wrap gap-2">
      {#each Object.entries(categories) as [key, label] (key)}
        <button aria-pressed={category === key} onclick={() => (category = key)}>{label}</button>
      {/each}
    </div>
    {#if preview}<p class="mb-4">
        Local preview · {preview.data?.vendor}
        <button
          onclick={() => {
            preview = undefined;
            reset();
          }}
        >
          Exit preview
        </button>
      </p>
    {:else if offline}<p role="status">
        Some catalogs could not be refreshed. Showing recent data where available.
      </p>{/if}
    {#if loading && !preview}<p>Loading sellers…</p>
    {:else if !results.length}<p>
        No matching listings. <button onclick={reset}>Reset filters</button>
      </p>
    {:else}
      <p class="text-muted-foreground mb-4 text-sm" aria-live="polite">
        {results.length} listings · Prices exclude shipping
      </p>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {#each results as p (p.key)}
          <article
            class="bg-card border-foreground/10 flex flex-col gap-3 rounded-2xl border p-6 wrap-anywhere"
          >
            <div class="flex items-start justify-between gap-2 text-sm">
              <span>{p.seller} · {p.origin}</span><span
                class={['font-semibold', { 'text-primary': p.limit }]}
              >
                {p.status}
              </span>
            </div>
            <h2 class="text-xl font-bold">{p.product}</h2>
            <p class="text-muted-foreground mb-3 grow">{p.contents}</p>
            <div class="flex items-center justify-between">
              <strong class="text-lg">
                {p.price === null ? 'Ask for price' : price.format(p.price)}
              </strong><span class="text-muted-foreground text-sm">{p.method}</span>
            </div>
            <button class="action" disabled={!p.limit} onclick={() => select(p.key)}>
              {!p.limit ? 'Unavailable' : p.method === 'Inquiry' ? 'Draft inquiry' : 'Review order'}
            </button>
          </article>
        {/each}
      </div>
    {/if}
    <details class="border-foreground/10 mt-10 border-t pt-6">
      <summary class="cursor-pointer font-semibold">Preview catalog file</summary>
      <p class="text-muted-foreground my-3">
        Choose catalog.json to test your listings in this tab. The file stays on your device.
      </p>
      <input type="file" accept=".json" onchange={(e) => loadFile(e.currentTarget.files?.[0])} />
      {#if error}<p role="alert">{error}</p>{/if}
    </details>
  </Container>
</main>
<dialog
  bind:this={dialog}
  aria-label="Order preview"
  class="bg-card text-foreground m-auto w-[min(92vw,28rem)] rounded-2xl p-7 wrap-anywhere backdrop:bg-black/70"
>
  <div class="flex flex-col gap-4">
    {#if item && item.limit}
      <p class="text-muted-foreground">{item.seller} · {item.method}</p>
      <h2 class="text-2xl font-bold">{item.product}</h2>
      <p>{item.contents}</p>
      <label>Quantity <input type="number" bind:value={qty} min="1" max={item.limit} /></label>
      {#if !valid}<p>Choose 1 to {item.limit}.</p>
      {:else if item.price === null}
        <p>{draft}</p>
        <button class="action" onclick={() => copy(draft)}>Copy inquiry</button>
      {:else}
        <strong>Subtotal {price.format(item.price * qty)}</strong>
        <p>
          Shipping and payment would be handled by {item.seller} at {new URL(item.url).hostname}.
        </p>
        <button
          class="action"
          onclick={() => (message = 'Demo complete. No order was placed or payment taken.')}
        >
          Simulate {item.method} checkout
        </button>
      {/if}
      <p role="status">{message}</p>
    {:else}<p>This listing is no longer available.</p>{/if}
    <button onclick={() => dialog.close()}>Close</button>
  </div>
</dialog>

<style>
  button,
  select,
  input:not([type='checkbox']) {
    border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
    padding: 0.55rem 0.85rem;
    border-radius: 0.75rem;
    background: var(--card);
    font-size: 0.9rem;
  }
  button,
  select,
  summary {
    cursor: pointer;
  }
  button {
    font-weight: 600;
  }
  button:hover:not(:disabled) {
    border-color: var(--primary);
  }
  button[aria-pressed='true'],
  button.action:not(:disabled) {
    background: var(--primary);
    color: var(--primary-foreground);
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  input[type='checkbox'] {
    accent-color: var(--primary);
  }
</style>
