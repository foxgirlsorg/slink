<script lang="ts">
  import { separatorVariants } from '@heroui/styles/components/separator';
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: ContextMenuPrimitive.SeparatorProps = $props();
</script>

<ContextMenuPrimitive.Separator
  bind:ref
  data-slot="context-menu-separator"
  class={cn(
    separatorVariants({ variant: 'default' }),
    'mx-1 my-1 w-auto',
    className,
  )}
  {...restProps}
/>
