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

<thead
  bind:this={ref}
  data-slot="table-header"
  class={cn(tableVariants().header(), className)}
  {...restProps}
>
  {@render children?.()}
</thead>
