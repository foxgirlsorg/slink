<script lang="ts">
  import AlertTriangleIcon from '@lucide/svelte/icons/alert-triangle';
  import { cva } from 'class-variance-authority';

  import { cn } from '@slink/utils/ui';

  let { visible = true } = $props();

  const bannerVariants = cva(
    'flex w-full min-w-0 flex-wrap items-center justify-center gap-2 px-4 py-2 text-center text-sm font-medium transition-colors duration-300 border-b',
    {
      variants: {
        variant: {
          warning:
            'bg-warning-soft border-warning-border text-warning-soft-foreground',
        },
      },
      defaultVariants: {
        variant: 'warning',
      },
    },
  );
</script>

{#if visible}
  <div data-slot="notice" class={cn(bannerVariants({ variant: 'warning' }))}>
    <AlertTriangleIcon class="size-4 shrink-0" />
    <div
      class="flex min-w-0 flex-wrap items-center justify-center gap-1 text-center"
    >
      <span>Demo instance - uploads and state changes are disabled</span>
    </div>
  </div>
{/if}
