<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  import { contextMenuContentClass } from './context-menu-item.theme';

  let {
    ref = $bindable(null),
    portalProps,
    class: className,
    ...restProps
  }: ContextMenuPrimitive.ContentProps & {
    portalProps?: ContextMenuPrimitive.PortalProps;
  } = $props();
</script>

<ContextMenuPrimitive.Portal {...portalProps}>
  <ContextMenuPrimitive.Content
    bind:ref
    data-slot="context-menu-content"
    class={cn(
      contextMenuContentClass,
      'z-50 max-h-(--bits-context-menu-content-available-height) max-w-[calc(100vw-1rem)] min-w-[8rem] origin-(--bits-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto break-words p-1 text-overlay-foreground outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
      className,
    )}
    {...restProps}
  />
</ContextMenuPrimitive.Portal>
