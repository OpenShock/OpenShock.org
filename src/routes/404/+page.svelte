<script lang="ts">
  import ErrorContent from '#lib/components/ErrorContent.svelte';
</script>

<!--
  Prerendered to 404.html (and <locale>/404.html), which Cloudflare serves for any path that
  matches no file (`not_found_handling: "404-page"` in wrangler.jsonc), without running the Worker.
-->
<ErrorContent status={404} />
