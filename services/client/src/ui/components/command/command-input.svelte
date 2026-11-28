<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import { Command as CommandPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable(''),
    ...restProps
  }: CommandPrimitive.InputProps = $props();
</script>

<div
  class="flex h-11 min-w-0 items-center gap-2 border-b border-border ps-3 pe-3"
  data-slot="command-input-wrapper"
>
  <SearchIcon class="size-4 shrink-0 text-foreground-muted" />
  <CommandPrimitive.Input
    data-slot="command-input"
    class={cn(
      'min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground outline-none placeholder:text-foreground-muted disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    bind:ref
    {...restProps}
    bind:value
  />
</div>
