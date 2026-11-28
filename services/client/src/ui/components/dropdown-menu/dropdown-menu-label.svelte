<script lang="ts">
  import { menuSectionVariants } from '@heroui/styles/components/menu-section';

  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    inset?: boolean;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="dropdown-menu-label"
  data-inset={inset}
  class={cn(
    menuSectionVariants(),
    'min-w-0 truncate px-2 pt-1.5 pb-1 text-xs font-medium text-foreground-muted data-[inset]:ps-8',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
