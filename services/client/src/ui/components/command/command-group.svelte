<script lang="ts">
  import { menuSectionVariants } from '@heroui/styles/components/menu-section';
  import { Command as CommandPrimitive, useId } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    heading,
    value,
    ...restProps
  }: CommandPrimitive.GroupProps & {
    heading?: string;
  } = $props();
</script>

<CommandPrimitive.Group
  bind:ref
  data-slot="command-group"
  class={cn(
    menuSectionVariants(),
    'min-w-0 overflow-hidden p-1 text-foreground',
    className,
  )}
  value={value ?? heading ?? `----${useId()}`}
  {...restProps}
>
  {#if heading}
    <CommandPrimitive.GroupHeading
      class="min-w-0 truncate px-2 pt-1.5 pb-1 text-xs font-medium text-foreground-muted"
    >
      {heading}
    </CommandPrimitive.GroupHeading>
  {/if}
  <CommandPrimitive.GroupItems {children} />
</CommandPrimitive.Group>
