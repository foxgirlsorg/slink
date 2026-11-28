<script lang="ts">
  import { alertDialogVariants } from '@heroui/styles/components/alert-dialog';

  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  const parts = alertDialogVariants();

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="alert-dialog-header"
  class={cn(
    parts.header(),
    'min-w-0 pe-10 text-center sm:text-left',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
