<script lang="ts">
  import { page } from '$app/state';

  import ShortLinkPost from './ShortLinkPost.svelte';

  let { data } = $props();

  const ogMeta = $derived(data.ogMeta);
  const currentUser = $derived(page.data.user ?? null);
</script>

<svelte:head>
  <title>{ogMeta.title}</title>
  <meta property="og:type" content="website" />
  <meta property="og:url" content={ogMeta.url} />
  <meta property="og:title" content={ogMeta.title} />
  <meta property="og:description" content={ogMeta.description} />
  <meta property="og:image" content={ogMeta.imageUrl} />
  <meta property="og:image:type" content={ogMeta.mimeType} />
  {#if ogMeta.width}
    <meta property="og:image:width" content={ogMeta.width} />
  {/if}
  {#if ogMeta.height}
    <meta property="og:image:height" content={ogMeta.height} />
  {/if}
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

{#if data.post}
  {#key data.post.id}
    <ShortLinkPost image={data.post} {currentUser} />
  {/key}
{/if}
