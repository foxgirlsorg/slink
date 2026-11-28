<script lang="ts">
  import { selectVariants } from '@heroui/styles/components/select';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { Select as SelectPrimitive } from 'bits-ui';

  import { type WithoutChild, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    size = 'default',
    ...restProps
  }: WithoutChild<SelectPrimitive.TriggerProps> & {
    size?: 'sm' | 'default';
  } = $props();

  const styles = selectVariants({ variant: 'primary' });
  // HeroUI's trigger is a field: min-h-9, field fill and border, indicator inset.
  // `min-w-0 max-w-full` lets it shrink in flex rows; the value truncates.
  const sizing = $derived(
    size === 'sm' ? 'min-h-8 py-1 text-xs' : 'min-h-9 text-sm',
  );
</script>

<SelectPrimitive.Trigger
  bind:ref
  data-slot="select-trigger"
  data-size={size}
  class={cn(
    styles.trigger(),
    'group w-fit max-w-full min-w-0 items-center justify-between gap-2 whitespace-nowrap',
    'data-[placeholder]:text-foreground-muted',
    'aria-invalid:border-danger aria-invalid:ring-[3px] aria-invalid:ring-danger/20',
    sizing,
    className,
  )}
  {...restProps}
>
  {@render children?.()}
  <ChevronDownIcon
    data-slot="select-indicator"
    class={cn(styles.indicator(), 'size-4 group-data-[state=open]:rotate-180')}
  />
</SelectPrimitive.Trigger>
