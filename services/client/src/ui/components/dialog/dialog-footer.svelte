<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  import { modalFooterClass } from './modal.theme.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="dialog-footer"
  class={cn(
    modalFooterClass,
    'flex-col-reverse gap-2 sm:flex-row sm:justify-end [&>*]:min-w-0 [&>*]:max-w-full',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
