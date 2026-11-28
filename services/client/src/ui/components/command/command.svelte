<script lang="ts">
  import { popoverVariants } from '@heroui/styles/components/popover';
  import { Command as CommandPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    value = $bindable(''),
    class: className,
    ...restProps
  }: CommandPrimitive.RootProps = $props();

  const surface = popoverVariants().base();
</script>

<CommandPrimitive.Root
  bind:value
  bind:ref
  data-slot="command"
  class={cn(
    surface,
    'flex h-full w-full min-w-0 max-w-full flex-col overflow-hidden break-words rounded-3xl p-0 text-overlay-foreground',
    className,
  )}
  {...restProps}
/>
