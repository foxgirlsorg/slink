<script lang="ts">
  import { breadcrumbsVariants } from '@heroui/styles/components/breadcrumbs';
  import type { Snippet } from 'svelte';

  import type { HTMLAnchorAttributes } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    href = undefined,
    child,
    children,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    child?: Snippet<[{ props: HTMLAnchorAttributes }]>;
  } = $props();

  const slots = breadcrumbsVariants();

  const attrs = $derived({
    'data-slot': 'breadcrumb-link',
    class: cn(
      slots.link(),
      'min-w-0 truncate transition-colors hover:text-foreground',
      className,
    ),
    href,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: attrs })}
{:else}
  <a bind:this={ref} {...attrs}>
    {@render children?.()}
  </a>
{/if}
