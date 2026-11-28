<script lang="ts">
  import { tableVariants } from '@heroui/styles/components/table';

  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLTableRowElement>> = $props();
</script>

<tr
  bind:this={ref}
  data-slot="table-row"
  class={cn(
    tableVariants().row(),
    'data-[selected=true]:bg-default data-[state=selected]:bg-default transition-colors',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</tr>
