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
  data-slot="alert-dialog-footer"
  class={cn(
    parts.footer(),
    'flex-col-reverse gap-2 sm:flex-row sm:justify-end [&>*]:min-w-0 [&>*]:max-w-full',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
