<script lang="ts">
  import { breadcrumbsVariants } from '@heroui/styles/components/breadcrumbs';

  import type { HTMLLiAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLLiAttributes> = $props();

  const slots = breadcrumbsVariants();
</script>

<li
  bind:this={ref}
  data-slot="breadcrumb-item"
  class={cn(
    slots.item(),
    'inline-flex min-w-0 shrink items-center gap-1.5 first:shrink-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</li>
