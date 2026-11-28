<script lang="ts" module>
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import { type VariantProps, tv } from 'tailwind-variants';

  // HeroUI menu-item styling supplies the hover, pressed, focus and disabled states
  // (`menu-item` class). The rules below add the sidebar layout and the active (selected) look.
  export const sidebarMenuButtonVariants = tv({
    base: 'peer/menu-button ring-sidebar-ring text-foreground-muted hover:text-foreground group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! group-data-[collapsible=icon]:justify-center data-[active=true]:bg-accent-soft data-[active=true]:text-accent-soft-foreground data-[active=true]:font-medium flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-lg px-2 text-left text-sm outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-focus disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:min-w-0 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
    variants: {
      variant: {
        default: '',
        outline: 'bg-background shadow-[0_0_0_1px_var(--color-sidebar-border)]',
      },
      size: {
        default: 'h-8 min-h-8 text-sm',
        sm: 'h-7 min-h-7 text-xs',
        lg: 'h-12 min-h-12 text-sm group-data-[collapsible=icon]:p-0!',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  });

  export type SidebarMenuButtonVariant = VariantProps<
    typeof sidebarMenuButtonVariants
  >['variant'];
  export type SidebarMenuButtonSize = VariantProps<
    typeof sidebarMenuButtonVariants
  >['size'];

  export const sidebarMenuItemClass = menuItemVariants().item();
</script>

<script lang="ts">
  import * as Tooltip from '@slink/ui/components/tooltip/index.js';
  import { mergeProps } from 'bits-ui';
  import type { ComponentProps, Snippet } from 'svelte';

  import type { HTMLButtonAttributes } from 'svelte/elements';

  import {
    type WithElementRef,
    type WithoutChildrenOrChild,
    cn,
  } from '@slink/utils/ui/index.js';

  import { useSidebar } from './context.svelte.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    child,
    variant = 'default',
    size = 'default',
    isActive = false,
    tooltipContent,
    tooltipContentProps,
    ...restProps
  }: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
    isActive?: boolean;
    variant?: SidebarMenuButtonVariant;
    size?: SidebarMenuButtonSize;
    tooltipContent?: Snippet | string;
    tooltipContentProps?: WithoutChildrenOrChild<
      ComponentProps<typeof Tooltip.Content>
    >;
    child?: Snippet<[{ props: Props }]>;
  } = $props();

  type Props = Record<string, unknown>;

  const sidebar = useSidebar();

  const buttonProps = $derived({
    class: cn(
      sidebarMenuItemClass,
      sidebarMenuButtonVariants({ variant, size }),
      className,
    ),
    'data-slot': 'sidebar-menu-button',
    'data-sidebar': 'menu-button',
    'data-size': size,
    'data-active': isActive,
    'data-selected': isActive ? 'true' : undefined,
    ...restProps,
  });
</script>

{#snippet Button({ props }: { props?: Props })}
  {@const mergedProps = mergeProps(buttonProps, props)}
  {#if child}
    {@render child({ props: mergedProps })}
  {:else}
    <button bind:this={ref} {...mergedProps}>
      {@render children?.()}
    </button>
  {/if}
{/snippet}

{#if !tooltipContent}
  {@render Button({})}
{:else}
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        {@render Button({ props })}
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content
      side="right"
      align="center"
      hidden={sidebar.state !== 'collapsed' || sidebar.isMobile}
      {...tooltipContentProps}
    >
      {#if typeof tooltipContent === 'string'}
        {tooltipContent}
      {:else if tooltipContent}
        {@render tooltipContent()}
      {/if}
    </Tooltip.Content>
  </Tooltip.Root>
{/if}
