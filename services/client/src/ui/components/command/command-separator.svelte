<script lang="ts">
  import { separatorVariants } from '@heroui/styles/components/separator';
  import { Command as CommandPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CommandPrimitive.SeparatorProps = $props();
</script>

<CommandPrimitive.Separator
  bind:ref
  data-slot="command-separator"
  class={cn(
    separatorVariants({ variant: 'default' }),
    'mx-1 my-1 w-auto',
    className,
  )}
  {...restProps}
/>
