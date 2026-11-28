<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import type { Snippet } from 'svelte';

  import type { HTMLAnchorAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    children,
    child,
    class: className,
    size = 'md',
    isActive = false,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
    size?: 'sm' | 'md';
    isActive?: boolean;
  } = $props();

  const mergedProps = $derived({
    class: cn(
      // HeroUI menu-item base (hover, pressed, focus and disabled states),
      // with the sidebar's indented row layout and the HeroUI soft active fill.
      menuItemVariants().item(),
      'text-foreground-muted ring-sidebar-ring outline-hidden flex h-7 min-w-0 items-center gap-2 overflow-hidden rounded-md pl-3 pr-2 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-focus disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:min-w-0 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
      'hover:text-foreground',
      'data-[active=true]:bg-accent-soft data-[active=true]:text-accent-soft-foreground data-[active=true]:font-medium',
      size === 'sm' && 'text-xs',
      size === 'md' && 'text-sm',
      'group-data-[collapsible=icon]:hidden',
      className,
    ),
    'data-slot': 'sidebar-menu-sub-button',
    'data-sidebar': 'menu-sub-button',
    'data-size': size,
    'data-active': isActive,
    'data-selected': isActive ? 'true' : undefined,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <a bind:this={ref} {...mergedProps}>
    {@render children?.()}
  </a>
{/if}
