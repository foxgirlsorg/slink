<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import CheckIcon from '@lucide/svelte/icons/check';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  import {
    dropdownMenuItemTheme,
    dropdownMenuLabelClass,
  } from './dropdown-menu-item.theme';

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    children: childrenProp,
    ...restProps
  }: WithoutChildrenOrChild<DropdownMenuPrimitive.CheckboxItemProps> & {
    children?: Snippet;
  } = $props();

  const item = menuItemVariants();
</script>

<DropdownMenuPrimitive.CheckboxItem
  bind:ref
  bind:checked
  bind:indeterminate
  data-slot="dropdown-menu-checkbox-item"
  class={cn(dropdownMenuItemTheme(), className)}
  {...restProps}
>
  {#snippet children({ checked, indeterminate })}
    <span class={item.indicator()}>
      {#if indeterminate}
        <MinusIcon class="size-4" />
      {:else if checked}
        <CheckIcon class="size-4" />
      {/if}
    </span>
    <span class={dropdownMenuLabelClass}>
      {@render childrenProp?.()}
    </span>
  {/snippet}
</DropdownMenuPrimitive.CheckboxItem>
