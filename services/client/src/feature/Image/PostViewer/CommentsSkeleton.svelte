<script lang="ts">
  import { Skeleton } from '@slink/ui/components/skeleton';

  import { cn } from '@slink/utils/ui';

  const skeletonClass = 'bg-default';
</script>

<div
  class="flex h-full w-full flex-col rounded-3xl bg-surface p-4 text-foreground shadow-surface"
>
  <div class="flex items-center justify-between mb-4">
    <h3 class="text-sm font-medium text-foreground-muted">Comments</h3>
  </div>

  <div class="flex-1 space-y-4 overflow-hidden">
    {#each Array(5) as _, i}
      <div class={cn('flex gap-3', i > 2 && 'opacity-50')}>
        <Skeleton class={cn('w-8 h-8 rounded-full shrink-0', skeletonClass)} />
        <div class="flex-1 space-y-2">
          <Skeleton class={cn('h-3 w-24', skeletonClass)} />
          <Skeleton class={cn('h-3 w-full', skeletonClass)} />
          <Skeleton class={cn('h-3 w-3/4', skeletonClass)} />
        </div>
      </div>
    {/each}
  </div>

  <div class="mt-4 border-t border-border pt-4">
    <div class="flex items-center gap-3">
      <Skeleton class={cn('w-8 h-8 rounded-full shrink-0', skeletonClass)} />
      <Skeleton class={cn('flex-1 h-10 rounded-full', skeletonClass)} />
    </div>
  </div>
</div>
