<script lang="ts">
  import { listboxItemVariants } from '@heroui/styles/components/list-box-item';
  import CheckIcon from '@lucide/svelte/icons/check';
  import { Select as SelectPrimitive } from 'bits-ui';

  import { type WithoutChild, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    label,
    children: childrenProp,
    ...restProps
  }: WithoutChild<SelectPrimitive.ItemProps> = $props();

  const styles = listboxItemVariants({ variant: 'default' });
</script>

<SelectPrimitive.Item
  bind:ref
  {value}
  data-slot="select-item"
  class={cn(
    styles.item(),
    // bits-ui marks the keyboard/pointer-highlighted option with data-highlighted.
    'data-[highlighted]:bg-default data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    'min-w-0 max-w-full cursor-default text-sm font-medium text-foreground-soft',
    className,
  )}
  {...restProps}
>
  {#snippet children({ selected, highlighted })}
    {#if selected}
      <span
        data-slot="list-box-item-indicator"
        class={cn(styles.indicator(), 'size-4')}
      >
        <CheckIcon
          data-slot="list-box-item-indicator--checkmark"
          class="size-4"
        />
      </span>
    {/if}
    {#if childrenProp}
      <span class="flex min-w-0 flex-1 items-center gap-2 truncate">
        {@render childrenProp({ selected, highlighted })}
      </span>
    {:else}
      <span class="min-w-0 flex-1 truncate" title={label || value}>
        {label || value}
      </span>
    {/if}
  {/snippet}
</SelectPrimitive.Item>
