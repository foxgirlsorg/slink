<script lang="ts">
  import { sheetVariants as heroSheet } from '@heroui/styles/components/sheet';
  import { Dialog as SheetPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  const parts = heroSheet();

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: SheetPrimitive.TitleProps = $props();
</script>

<SheetPrimitive.Title
  bind:ref
  data-slot="sheet-title"
  class={cn(
    parts.heading(),
    'min-w-0 text-lg font-semibold break-words [overflow-wrap:anywhere]',
    className,
  )}
  {...restProps}
/>
