<script lang="ts">
  import CfErrorPage from '#lib/components/CfErrorPage.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<CfErrorPage type={data.type} site={data.site} />
