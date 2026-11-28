<script lang="ts">
  import { progressBarVariants } from '@heroui/styles/components/progress-bar';

  import { className as cn } from '#lib/utils/ui/className.js';

  interface Props {
    value: number;
    max?: number;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'success' | 'error' | 'warning' | 'subtle';
    class?: string;
    showPercentage?: boolean;
  }

  let {
    value,
    max = 100,
    size = 'md',
    variant = 'default',
    class: className,
    showPercentage = false,
  }: Props = $props();

  // Legacy variant names map onto HeroUI progress-bar colors.
  const color = {
    default: 'accent',
    success: 'success',
    error: 'danger',
    warning: 'warning',
    subtle: 'default',
  } as const;

  const styles = $derived(progressBarVariants({ color: color[variant], size }));

  let percentage = $derived(Math.min(Math.max((value / max) * 100, 0), 100));
</script>

<div
  class={cn(styles.base(), className)}
  role="progressbar"
  aria-valuenow={value}
  aria-valuemin="0"
  aria-valuemax={max}
>
  <div class={styles.track()}>
    <div class={styles.fill()} style="width: {percentage}%"></div>
  </div>
</div>

{#if showPercentage}
  <div class="text-xs text-foreground-muted mt-1 text-center">
    {percentage.toFixed(0)}%
  </div>
{/if}
