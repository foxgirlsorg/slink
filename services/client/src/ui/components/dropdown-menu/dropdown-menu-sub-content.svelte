<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  import { dropdownMenuContentClass } from './dropdown-menu-item.theme';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: DropdownMenuPrimitive.SubContentProps = $props();
</script>

<DropdownMenuPrimitive.SubContent
  bind:ref
  data-slot="dropdown-menu-sub-content"
  class={cn(
    dropdownMenuContentClass,
    'max-w-[calc(100vw-1rem)] min-w-[8rem] origin-(--bits-dropdown-menu-content-transform-origin) overflow-hidden break-words p-1 text-overlay-foreground',
    className,
  )}
  {...restProps}
/>
