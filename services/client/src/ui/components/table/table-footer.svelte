<script lang="ts">
  import { tableVariants } from '@heroui/styles/components/table';

  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLTableSectionElement>> = $props();
</script>

<tfoot
  bind:this={ref}
  data-slot="table-footer"
  class={cn(tableVariants().footer(), 'font-medium', className)}
  {...restProps}
>
  {@render children?.()}
</tfoot>
