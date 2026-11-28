<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  import { contextMenuSectionClass } from './context-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    ...restProps
  }: ContextMenuPrimitive.GroupHeadingProps & {
    inset?: boolean;
  } = $props();
</script>

<ContextMenuPrimitive.GroupHeading
  bind:ref
  data-slot="context-menu-group-heading"
  data-inset={inset}
  class={cn(
    contextMenuSectionClass,
    'min-w-0 truncate px-2 pt-1.5 pb-1 text-xs font-medium text-foreground-muted data-[inset]:ps-8',
    className,
  )}
  {...restProps}
/>
