<script lang="ts">
  import { Command as CommandPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CommandPrimitive.EmptyProps = $props();
</script>

<CommandPrimitive.Empty
  bind:ref
  data-slot="command-empty"
  class={cn(
    'min-w-0 break-words py-6 text-center text-sm text-foreground-muted',
    className,
  )}
  {...restProps}
/>
