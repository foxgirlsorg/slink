<script lang="ts">
  import { linkVariants } from '@heroui/styles/components/link';
  import type { Snippet } from 'svelte';

  import { goto } from '$app/navigation';
  import type { HTMLAnchorAttributes } from 'svelte/elements';

  import { className } from '@slink/utils/ui/className';

  interface Props extends HTMLAnchorAttributes {
    href: string;
    children: Snippet;
  }

  let { href, children, class: customClass, ...rest }: Props = $props();

  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    goto(href);
  };
</script>

<a
  {href}
  class={className(linkVariants().base(), 'max-w-full min-w-0', customClass)}
  onclick={handleClick}
  {...rest}
>
  {@render children()}
</a>
