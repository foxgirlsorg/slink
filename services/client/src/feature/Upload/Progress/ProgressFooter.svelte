<script lang="ts">
  import { Button } from '@slink/ui/components/button';

  import { bytesToSize } from '#lib/utils/bytesConverter.js';
  import Icon from '@iconify/svelte';

  import { useUploadProgress } from './context.svelte';

  interface Props {
    onViewAll?: () => void;
  }

  let { onViewAll }: Props = $props();

  const progress = useUploadProgress();
</script>

{#if progress.isCompleted && onViewAll}
  <div
    class="mt-3 pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border"
  >
    <span class="text-xs text-foreground-muted whitespace-nowrap">
      {bytesToSize(progress.totalBytes)}
    </span>
    <Button type="button" variant="ghost" size="sm" onclick={onViewAll}>
      View all
      <Icon
        icon="ph:arrow-right"
        class="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Button>
  </div>
{/if}
