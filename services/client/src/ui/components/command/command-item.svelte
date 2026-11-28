<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import { Command as CommandPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  const item = menuItemVariants({ variant: 'default' });

  let {
    ref = $bindable(null),
    class: className,
    children: childrenProp,
    ...restProps
  }: WithoutChildrenOrChild<CommandPrimitive.ItemProps> & {
    children?: Snippet;
  } = $props();
</script>

<CommandPrimitive.Item
  bind:ref
  data-slot="command-item"
  class={cn(
    item.item(),
    'min-w-0 max-w-full gap-2 px-2 py-1.5 text-sm font-normal text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
    className,
  )}
  {...restProps}
>
  {#snippet children()}
    <span class="min-w-0 flex-1 truncate text-start">
      {@render childrenProp?.()}
    </span>
  {/snippet}
</CommandPrimitive.Item>
