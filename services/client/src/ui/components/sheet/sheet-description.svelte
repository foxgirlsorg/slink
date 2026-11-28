<script lang="ts">
  import { Dialog as SheetPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: SheetPrimitive.DescriptionProps = $props();
</script>

<SheetPrimitive.Description
  bind:ref
  data-slot="sheet-description"
  class={cn(
    'min-w-0 text-sm leading-[1.43] text-foreground-muted break-words [overflow-wrap:anywhere]',
    className,
  )}
  {...restProps}
/>
