<script lang="ts">
  import { Loader } from '@slink/feature/Layout';
  import { Progress } from '@slink/ui/components/progress';

  import { bytesToSize } from '#lib/utils/bytesConverter.js';
  import { className as cn } from '#lib/utils/ui/className.js';
  import Icon from '@iconify/svelte';

  import type { UploadItem } from '@slink/lib/services/upload.service';

  import { UploadProgressStatusIconTheme } from './Progress.theme';

  interface Props {
    item: UploadItem;
    class?: string;
  }

  let { item, class: className }: Props = $props();
</script>

<div
  class={cn(
    'flex min-w-0 items-center gap-3 p-3 rounded-xl border border-border bg-surface-secondary',
    className,
  )}
>
  <div class="shrink-0">
    {#if item.status === 'uploading'}
      <Loader variant="minimal" size="xs" />
    {:else if item.status === 'completed'}
      <Icon
        icon="ph:check-circle-fill"
        class={UploadProgressStatusIconTheme({ status: 'completed' })}
      />
    {:else if item.status === 'error'}
      <Icon
        icon="ph:x-circle-fill"
        class={UploadProgressStatusIconTheme({ status: 'error' })}
      />
    {:else if item.status === 'cancelled'}
      <Icon
        icon="ph:prohibit"
        class={UploadProgressStatusIconTheme({ status: 'cancelled' })}
      />
    {:else}
      <Icon
        icon="ph:clock"
        class={UploadProgressStatusIconTheme({ status: 'pending' })}
      />
    {/if}
  </div>

  <div class="flex-1 min-w-0">
    <div class="flex min-w-0 items-center justify-between gap-2">
      <p
        class="min-w-0 flex-1 truncate text-sm font-medium text-foreground"
        title={item.file.name}
      >
        {item.file.name}
      </p>
      <span class="shrink-0 whitespace-nowrap text-xs text-foreground-muted">
        {bytesToSize(item.file.size)}
      </span>
    </div>

    {#if item.status === 'uploading'}
      <div class="mt-1">
        <Progress value={item.progress} size="sm" variant="subtle" />
      </div>
    {:else if item.status === 'error'}
      <p class="text-xs text-danger/80 mt-1 break-words">
        {#if item.error}{item.error}{:else}Upload failed{/if}
      </p>
    {:else if item.status === 'cancelled'}
      <p class="text-xs text-foreground-subtle mt-1 break-words">
        {#if item.error}{item.error}{:else}Upload cancelled{/if}
      </p>
    {/if}
  </div>
</div>
