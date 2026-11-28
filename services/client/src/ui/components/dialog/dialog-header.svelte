<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  import { modalHeaderClass } from './modal.theme.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="dialog-header"
  class={cn(
    modalHeaderClass,
    'min-w-0 gap-2 pe-10 text-center sm:text-left',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
