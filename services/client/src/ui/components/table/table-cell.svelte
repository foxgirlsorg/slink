<script lang="ts">
  import { tableVariants } from '@heroui/styles/components/table';

  import type { HTMLTdAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLTdAttributes> = $props();
</script>

<td
  bind:this={ref}
  data-slot="table-cell"
  class={cn(
    tableVariants().cell(),
    'whitespace-nowrap bg-clip-padding align-middle [&:has([role=checkbox])]:pr-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</td>
