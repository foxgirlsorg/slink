<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import CircleIcon from '@lucide/svelte/icons/circle';
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';

  import { type WithoutChild, cn } from '@slink/utils/ui/index.js';

  import {
    contextMenuItemTheme,
    contextMenuLabelClass,
  } from './context-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    children: childrenProp,
    ...restProps
  }: WithoutChild<ContextMenuPrimitive.RadioItemProps> = $props();

  const item = menuItemVariants();
</script>

<ContextMenuPrimitive.RadioItem
  bind:ref
  data-slot="context-menu-radio-item"
  class={cn(contextMenuItemTheme(), className)}
  {...restProps}
>
  {#snippet children({ checked })}
    <span class={item.indicator()}>
      {#if checked}
        <CircleIcon class="size-2 fill-current" />
      {/if}
    </span>
    <span class={contextMenuLabelClass}>
      {@render childrenProp?.({ checked })}
    </span>
  {/snippet}
</ContextMenuPrimitive.RadioItem>
