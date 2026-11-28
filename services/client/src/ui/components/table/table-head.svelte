<script lang="ts">
  import { tableVariants } from '@heroui/styles/components/table';

  import type { HTMLThAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLThAttributes> = $props();
</script>

<th
  bind:this={ref}
  data-slot="table-head"
  class={cn(
    tableVariants().column(),
    'whitespace-nowrap bg-clip-padding text-start align-middle [&:has([role=checkbox])]:pr-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</th>
