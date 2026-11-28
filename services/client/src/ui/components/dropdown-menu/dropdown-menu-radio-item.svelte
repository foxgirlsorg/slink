<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import CircleIcon from '@lucide/svelte/icons/circle';
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';

  import { type WithoutChild, cn } from '@slink/utils/ui/index.js';

  import {
    dropdownMenuItemTheme,
    dropdownMenuLabelClass,
  } from './dropdown-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    children: childrenProp,
    ...restProps
  }: WithoutChild<DropdownMenuPrimitive.RadioItemProps> = $props();

  const item = menuItemVariants();
</script>

<DropdownMenuPrimitive.RadioItem
  bind:ref
  data-slot="dropdown-menu-radio-item"
  class={cn(dropdownMenuItemTheme(), className)}
  {...restProps}
>
  {#snippet children({ checked })}
    <span class={item.indicator()}>
      {#if checked}
        <CircleIcon class="size-2 fill-current" />
      {/if}
    </span>
    <span class={dropdownMenuLabelClass}>
      {@render childrenProp?.({ checked })}
    </span>
  {/snippet}
</DropdownMenuPrimitive.RadioItem>
