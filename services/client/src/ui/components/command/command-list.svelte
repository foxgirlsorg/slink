<script lang="ts">
  import { Command as CommandPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CommandPrimitive.ListProps = $props();
</script>

<CommandPrimitive.List
  bind:ref
  data-slot="command-list"
  class={cn(
    'max-h-[min(300px,60dvh)] min-w-0 scroll-py-1 overflow-x-hidden overflow-y-auto',
    className,
  )}
  {...restProps}
/>
