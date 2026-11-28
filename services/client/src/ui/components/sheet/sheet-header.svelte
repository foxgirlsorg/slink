<script lang="ts">
  import { sheetVariants as heroSheet } from '@heroui/styles/components/sheet';

  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  const parts = heroSheet();

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="sheet-header"
  class={cn(parts.header(), 'min-w-0 gap-1.5 pe-10', className)}
  {...restProps}
>
  {@render children?.()}
</div>
