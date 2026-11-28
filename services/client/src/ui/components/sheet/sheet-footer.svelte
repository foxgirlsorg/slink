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
  data-slot="sheet-footer"
  class={cn(
    parts.footer(),
    'mt-auto flex-col-reverse gap-2 sm:flex-row sm:justify-end [&>*]:min-w-0 [&>*]:max-w-full',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
