<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { cn } from '@slink/utils/ui/index.js';

  import {
    dropdownMenuItemTheme,
    dropdownMenuLabelClass,
  } from './dropdown-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children,
    ...restProps
  }: DropdownMenuPrimitive.SubTriggerProps & {
    inset?: boolean;
    children?: Snippet;
  } = $props();

  const submenu = menuItemVariants();
</script>

<DropdownMenuPrimitive.SubTrigger
  bind:ref
  data-slot="dropdown-menu-sub-trigger"
  data-inset={inset}
  data-has-submenu="true"
  class={cn(
    dropdownMenuItemTheme({ inset: Boolean(inset) }),
    'data-[state=open]:bg-default data-[state=open]:text-foreground',
    className,
  )}
  {...restProps}
>
  <span class={dropdownMenuLabelClass}>
    {@render children?.()}
  </span>
  <span class={submenu.indicator()} aria-hidden="true">
    <ChevronRightIcon class="size-4" />
  </span>
</DropdownMenuPrimitive.SubTrigger>
