<script lang="ts">
  import { separatorVariants } from '@heroui/styles/components/separator';
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: DropdownMenuPrimitive.SeparatorProps = $props();
</script>

<DropdownMenuPrimitive.Separator
  bind:ref
  data-slot="dropdown-menu-separator"
  class={cn(
    separatorVariants({ variant: 'default' }),
    'mx-1 my-1 w-auto',
    className,
  )}
  {...restProps}
/>
