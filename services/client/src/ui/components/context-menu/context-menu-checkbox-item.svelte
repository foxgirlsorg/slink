<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import CheckIcon from '@lucide/svelte/icons/check';
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  import {
    contextMenuItemTheme,
    contextMenuLabelClass,
  } from './context-menu-item.theme';

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    children: childrenProp,
    ...restProps
  }: WithoutChildrenOrChild<ContextMenuPrimitive.CheckboxItemProps> & {
    children?: Snippet;
  } = $props();

  const item = menuItemVariants();
</script>

<ContextMenuPrimitive.CheckboxItem
  bind:ref
  bind:checked
  bind:indeterminate
  data-slot="context-menu-checkbox-item"
  class={cn(contextMenuItemTheme(), className)}
  {...restProps}
>
  {#snippet children({ checked })}
    <span class={item.indicator()}>
      {#if checked}
        <CheckIcon class="size-4" />
      {/if}
    </span>
    <span class={contextMenuLabelClass}>
      {@render childrenProp?.()}
    </span>
  {/snippet}
</ContextMenuPrimitive.CheckboxItem>
