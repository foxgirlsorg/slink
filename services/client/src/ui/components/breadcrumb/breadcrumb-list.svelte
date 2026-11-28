<script lang="ts">
  import { breadcrumbsVariants } from '@heroui/styles/components/breadcrumbs';

  import type { HTMLOlAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLOlAttributes> = $props();

  const slots = breadcrumbsVariants();
</script>

<!-- Items shrink and truncate from the middle outward; the first item and separators keep their size. -->
<ol
  bind:this={ref}
  data-slot="breadcrumb-list"
  class={cn(
    slots.base(),
    'text-foreground-muted min-w-0 max-w-full flex-nowrap gap-1.5 text-sm sm:gap-2.5',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</ol>
