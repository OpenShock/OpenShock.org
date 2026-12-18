<script lang="ts">
  import { page } from '$app/state';
  import ErrorContent from '#lib/components/ErrorContent.svelte';
</script>

<ErrorContent status={page.status} />
