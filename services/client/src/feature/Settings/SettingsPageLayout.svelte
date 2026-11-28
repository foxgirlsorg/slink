<script lang="ts">
  import { Subtitle } from '@slink/feature/Text';
  import type { Snippet } from 'svelte';

  import { fade } from 'svelte/transition';

  import SettingsSkeleton from './SettingsSkeleton.svelte';

  interface Props {
    title: string;
    description: string;
    meta?: Snippet;
    isInitialized: boolean;
    navigation?: Snippet;
    actions?: Snippet;
    children: Snippet;
  }

  let {
    title,
    description,
    meta,
    isInitialized,
    navigation,
    actions,
    children,
  }: Props = $props();
</script>

<div class="flex w-full min-w-0 flex-col" in:fade={{ duration: 150 }}>
  {#if navigation}
    {@render navigation()}
  {/if}

  <header class="mb-6 min-w-0">
    <div
      class="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
    >
      <div class="min-w-0">
        <h1
          data-slot="title"
          class="text-2xl font-semibold tracking-tight text-foreground [overflow-wrap:anywhere] sm:text-3xl"
        >
          {title}
        </h1>
        <Subtitle>{description}</Subtitle>
        {#if meta}
          {@render meta()}
        {/if}
      </div>
      {#if actions}
        <div class="flex shrink-0 flex-wrap items-center gap-2">
          {@render actions()}
        </div>
      {/if}
    </div>
  </header>

  {#if isInitialized}
    <div class="space-y-6">
      {@render children()}
    </div>
  {:else}
    <SettingsSkeleton />
  {/if}
</div>
