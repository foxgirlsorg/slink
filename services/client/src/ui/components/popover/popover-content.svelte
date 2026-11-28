<script lang="ts">
  import { popoverVariants } from '@heroui/styles/components/popover';
  import { Popover as PopoverPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  const parts = popoverVariants();

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 4,
    align = 'center',
    portalProps,
    ...restProps
  }: PopoverPrimitive.ContentProps & {
    portalProps?: PopoverPrimitive.PortalProps;
  } = $props();
</script>

<PopoverPrimitive.Portal {...portalProps}>
  <PopoverPrimitive.Content
    bind:ref
    data-slot="popover-content"
    {sideOffset}
    {align}
    class={cn(
      parts.base(),
      'z-50 max-w-[calc(100vw-1.5rem)] origin-(--bits-popover-content-transform-origin) break-words text-overlay-foreground outline-hidden data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
      className,
    )}
    {...restProps}
  />
</PopoverPrimitive.Portal>
