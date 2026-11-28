<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  import {
    contextMenuItemTheme,
    contextMenuLabelClass,
  } from './context-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    variant = 'default',
    child,
    children: childrenProp,
    ...restProps
  }: WithoutChildrenOrChild<ContextMenuPrimitive.ItemProps> & {
    inset?: boolean;
    variant?: 'default' | 'destructive';
    child?: ContextMenuPrimitive.ItemProps['child'];
    children?: Snippet;
  } = $props();
</script>

{#if child}
  <ContextMenuPrimitive.Item
    bind:ref
    data-slot="context-menu-item"
    data-inset={inset}
    data-variant={variant}
    class={cn(
      contextMenuItemTheme({ variant, inset: Boolean(inset) }),
      className,
    )}
    {child}
    {...restProps}
  />
{:else}
  <ContextMenuPrimitive.Item
    bind:ref
    data-slot="context-menu-item"
    data-inset={inset}
    data-variant={variant}
    class={cn(
      contextMenuItemTheme({ variant, inset: Boolean(inset) }),
      className,
    )}
    {...restProps}
  >
    {#snippet children()}
      <span class={contextMenuLabelClass}>
        {@render childrenProp?.()}
      </span>
    {/snippet}
  </ContextMenuPrimitive.Item>
{/if}
