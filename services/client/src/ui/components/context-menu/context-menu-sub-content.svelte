<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  import { contextMenuContentClass } from './context-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: ContextMenuPrimitive.SubContentProps = $props();
</script>

<ContextMenuPrimitive.SubContent
  bind:ref
  data-slot="context-menu-sub-content"
  class={cn(
    contextMenuContentClass,
    'z-50 min-w-[8rem] max-w-[calc(100vw-1rem)] origin-(--bits-context-menu-content-transform-origin) overflow-hidden break-words p-1 text-overlay-foreground data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    className,
  )}
  {...restProps}
/>
