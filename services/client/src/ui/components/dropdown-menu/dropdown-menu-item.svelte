<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  import {
    dropdownMenuItemTheme,
    dropdownMenuLabelClass,
  } from './dropdown-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    variant = 'default',
    child,
    children: childrenProp,
    ...restProps
  }: WithoutChildrenOrChild<DropdownMenuPrimitive.ItemProps> & {
    inset?: boolean;
    variant?: 'default' | 'destructive';
    child?: DropdownMenuPrimitive.ItemProps['child'];
    children?: Snippet;
  } = $props();
</script>

{#if child}
  <DropdownMenuPrimitive.Item
    bind:ref
    data-slot="dropdown-menu-item"
    data-inset={inset}
    data-variant={variant}
    class={cn(
      dropdownMenuItemTheme({ variant, inset: Boolean(inset) }),
      className,
    )}
    {child}
    {...restProps}
  />
{:else}
  <DropdownMenuPrimitive.Item
    bind:ref
    data-slot="dropdown-menu-item"
    data-inset={inset}
    data-variant={variant}
    class={cn(
      dropdownMenuItemTheme({ variant, inset: Boolean(inset) }),
      className,
    )}
    {...restProps}
  >
    {#snippet children()}
      <span class={dropdownMenuLabelClass}>
        {@render childrenProp?.()}
      </span>
    {/snippet}
  </DropdownMenuPrimitive.Item>
{/if}
