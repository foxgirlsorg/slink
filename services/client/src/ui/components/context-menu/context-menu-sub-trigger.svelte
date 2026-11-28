<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';

  import { type WithoutChild, cn } from '@slink/utils/ui/index.js';

  import {
    contextMenuItemTheme,
    contextMenuLabelClass,
  } from './context-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children,
    ...restProps
  }: WithoutChild<ContextMenuPrimitive.SubTriggerProps> & {
    inset?: boolean;
  } = $props();

  const submenu = menuItemVariants();
</script>

<ContextMenuPrimitive.SubTrigger
  bind:ref
  data-slot="context-menu-sub-trigger"
  data-inset={inset}
  data-has-submenu="true"
  class={cn(
    contextMenuItemTheme({ inset: Boolean(inset) }),
    'data-[state=open]:bg-default data-[state=open]:text-foreground',
    className,
  )}
  {...restProps}
>
  <span class={contextMenuLabelClass}>
    {@render children?.()}
  </span>
  <span class={submenu.indicator()} aria-hidden="true">
    <ChevronRightIcon class="size-4" />
  </span>
</ContextMenuPrimitive.SubTrigger>
