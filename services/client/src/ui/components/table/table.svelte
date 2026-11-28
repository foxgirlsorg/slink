<script lang="ts">
  import { tableVariants } from '@heroui/styles/components/table';

  import type { HTMLTableAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    variant = 'secondary',
    ...restProps
  }: WithElementRef<HTMLTableAttributes> & {
    /** HeroUI table variant. `secondary` (default) has no surface of its own, so it sits well inside cards. */
    variant?: 'primary' | 'secondary';
  } = $props();

  const slots = $derived(tableVariants({ variant }));
</script>

<div
  data-slot="table-container"
  class={cn(slots.base(), 'w-full min-w-0 max-w-full')}
>
  <div class={slots.scrollContainer()}>
    <table
      bind:this={ref}
      data-slot="table"
      class={cn(slots.content(), 'caption-bottom', className)}
      {...restProps}
    >
      {@render children?.()}
    </table>
  </div>
</div>
