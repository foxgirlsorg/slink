<script lang="ts">
  import { menuSectionVariants } from '@heroui/styles/components/menu-section';
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import type { ComponentProps } from 'svelte';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    ...restProps
  }: ComponentProps<typeof DropdownMenuPrimitive.GroupHeading> & {
    inset?: boolean;
  } = $props();
</script>

<DropdownMenuPrimitive.GroupHeading
  bind:ref
  data-slot="dropdown-menu-group-heading"
  data-inset={inset}
  class={cn(
    menuSectionVariants(),
    'min-w-0 truncate px-2 pt-1.5 pb-1 text-xs font-medium text-foreground-muted data-[inset]:ps-8',
    className,
  )}
  {...restProps}
/>
