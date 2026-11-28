<script lang="ts" module>
  import { closeButtonVariants } from '@heroui/styles/components/close-button';
  import { sheetVariants as heroSheet } from '@heroui/styles/components/sheet';
  import { type VariantProps, tv } from 'tailwind-variants';

  /**
   * Sheet panel. HeroUI `sheet__dialog` supplies surface, shadow and the
   * radius for the open edge; the app classes place the panel and cap its size
   * so it fits a 320px phone (full width or full height, scrollable inside).
   */
  export const sheetVariants = tv({
    base: 'fixed z-50 flex min-h-0 max-w-full flex-col overflow-y-auto overflow-x-hidden break-words outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500 transition ease-in-out',
    variants: {
      side: {
        top: 'inset-x-0 top-0 h-auto max-h-[calc(100dvh-2rem)] w-full data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
        bottom:
          'inset-x-0 bottom-0 h-auto max-h-[85dvh] w-full data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
        left: 'inset-y-0 left-0 h-full max-h-none w-[min(24rem,100vw)] data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left',
        right:
          'inset-y-0 right-0 h-full max-h-none w-[min(24rem,100vw)] data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  });

  /** HeroUI sheet placement classes for the panel (radius on the open edge, surface). */
  export const sheetPanelClass: Record<
    'top' | 'bottom' | 'left' | 'right',
    string
  > = {
    top: heroSheet({ placement: 'top' }).dialog(),
    bottom: heroSheet({ placement: 'bottom' }).dialog(),
    left: heroSheet({ placement: 'left' }).dialog(),
    right: heroSheet({ placement: 'right' }).dialog(),
  };

  export const sheetCloseClass = [
    closeButtonVariants({ variant: 'default' }),
    'absolute end-3 top-3 z-10',
  ].join(' ');

  export type Side = VariantProps<typeof sheetVariants>['side'];
</script>

<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x';
  import { Dialog as SheetPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  import SheetOverlay from './sheet-overlay.svelte';

  let {
    ref = $bindable(null),
    class: className,
    side = 'right',
    portalProps,
    children,
    ...restProps
  }: WithoutChildrenOrChild<SheetPrimitive.ContentProps> & {
    portalProps?: SheetPrimitive.PortalProps;
    side?: Side;
    children: Snippet;
  } = $props();
</script>

<SheetPrimitive.Portal {...portalProps}>
  <SheetOverlay />
  <SheetPrimitive.Content
    bind:ref
    data-slot="sheet-content"
    class={cn(
      sheetVariants({ side }),
      sheetPanelClass[side ?? 'right'],
      className,
    )}
    {...restProps}
  >
    {@render children?.()}
    <SheetPrimitive.Close class={sheetCloseClass}>
      <XIcon class="size-4 shrink-0" />
      <span class="sr-only">Close</span>
    </SheetPrimitive.Close>
  </SheetPrimitive.Content>
</SheetPrimitive.Portal>
