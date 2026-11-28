<script lang="ts">
  import { separatorVariants } from '@heroui/styles/components/separator';
  import { Separator as SeparatorPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    orientation = 'horizontal',
    ...restProps
  }: SeparatorPrimitive.RootProps = $props();
</script>

<SeparatorPrimitive.Root
  bind:ref
  data-slot="separator"
  {orientation}
  class={cn(separatorVariants({ orientation, variant: 'default' }), className)}
  {...restProps}
/>
