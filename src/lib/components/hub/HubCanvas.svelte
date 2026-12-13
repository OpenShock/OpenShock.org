<script lang="ts">
  import { Canvas } from '@threlte/core';
  import HubScene from './HubScene.svelte';

  interface Props {
    url: string;
    open?: boolean;
    onloaded?: () => void;
  }

  let { url, open = false, onloaded }: Props = $props();
</script>

<Canvas dpr={[1, 2]}>
  <HubScene {url} {open} {onloaded} />
</Canvas>
