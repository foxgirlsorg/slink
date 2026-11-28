<script lang="ts">
  import { cardVariants } from '@heroui/styles/components/card';

  import { bytesToSize } from '#lib/utils/bytesConverter.js';
  import Icon from '@iconify/svelte';

  import type { StorageUsageResponse } from '@slink/api/Resources/StorageResource';

  interface Props {
    data?: StorageUsageResponse | null;
    isLoading?: boolean;
    error?: string | null;
  }

  let { data, isLoading = false, error = null }: Props = $props();

  const card = cardVariants({ variant: 'secondary' });

  function getProviderDisplayName(provider: string) {
    switch (provider) {
      case 'local':
        return 'Local Storage';
      case 's3':
        return 'Amazon S3';
      case 'smb':
        return 'SMB Share';
      default:
        return provider;
    }
  }
</script>

<div class={[card.base(), 'flex flex-col gap-3 p-4']}>
  {#if error}
    <div class="flex items-center gap-2 text-sm text-danger">
      <Icon icon="heroicons:exclamation-triangle" class="h-4 w-4 shrink-0" />
      <span class="min-w-0">Failed to load storage usage</span>
    </div>
  {:else if data}
    {@const totalBytes = data.usedBytes + data.cacheBytes}
    {@const imagesPercent =
      totalBytes > 0 ? (data.usedBytes / totalBytes) * 100 : 0}
    {@const cachePercent =
      totalBytes > 0 ? (data.cacheBytes / totalBytes) * 100 : 0}

    <div class="flex min-w-0 flex-col gap-1">
      <p
        class="truncate text-xs font-medium uppercase tracking-wider text-foreground-muted"
        title={getProviderDisplayName(data.provider)}
      >
        {getProviderDisplayName(data.provider)}
      </p>
      <p
        class="text-2xl font-semibold tracking-tight tabular-nums text-foreground"
      >
        {bytesToSize(totalBytes)}
      </p>
    </div>

    {#if totalBytes > 0}
      <div
        class="relative h-1.5 w-full overflow-hidden rounded-full bg-default"
        role="presentation"
      >
        <div
          class="absolute inset-y-0 bg-primary transition-[width] duration-300 motion-reduce:transition-none"
          style="left: 0; width: {imagesPercent}%"
        ></div>
        {#if data.cacheBytes > 0}
          <div
            class="absolute inset-y-0 bg-chart-2 transition-[width] duration-300 motion-reduce:transition-none"
            style="left: {imagesPercent}%; width: {cachePercent}%"
          ></div>
        {/if}
      </div>
    {/if}

    <ul class="flex flex-col gap-2 text-sm">
      <li
        class="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1"
      >
        <div class="flex min-w-0 items-center gap-2">
          <span class="size-2 shrink-0 rounded-full bg-primary"></span>
          <span class="min-w-0 truncate text-foreground-muted">Images</span>
          <span class="shrink-0 tabular-nums text-foreground-muted">
            {data.fileCount.toLocaleString()}
          </span>
        </div>
        <span
          class="shrink-0 whitespace-nowrap font-medium tabular-nums text-foreground"
        >
          {bytesToSize(data.usedBytes)}
        </span>
      </li>
      {#if data.cacheBytes > 0}
        <li
          class="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1"
        >
          <div class="flex min-w-0 items-center gap-2">
            <span class="size-2 shrink-0 rounded-full bg-chart-2"></span>
            <span class="min-w-0 truncate text-foreground-muted">Cache</span>
            <span class="shrink-0 tabular-nums text-foreground-muted">
              {data.cacheFileCount.toLocaleString()}
            </span>
          </div>
          <span
            class="shrink-0 whitespace-nowrap font-medium tabular-nums text-foreground"
          >
            {bytesToSize(data.cacheBytes)}
          </span>
        </li>
      {/if}
    </ul>
  {:else if isLoading}
    <div class="flex animate-pulse flex-col gap-3">
      <div class="flex flex-col gap-2">
        <div class="h-3 w-14 rounded bg-default"></div>
        <div class="h-7 w-24 rounded bg-default"></div>
      </div>
      <div class="h-3 w-full rounded-full bg-default"></div>
      <div class="flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <div class="h-3 w-12 rounded bg-default"></div>
          <div class="h-3 w-24 rounded bg-default"></div>
        </div>
        <div class="flex items-center justify-between gap-2">
          <div class="h-3 w-12 rounded bg-default"></div>
          <div class="h-3 w-24 rounded bg-default"></div>
        </div>
      </div>
    </div>
  {:else}
    <div class="py-2 text-center text-sm text-foreground-muted">
      No storage data available
    </div>
  {/if}
</div>
