<script lang="ts">
  import { selectVariants } from '@heroui/styles/components/select';
  import { Select as SelectPrimitive } from 'bits-ui';

  import { type WithoutChild, cn } from '@slink/utils/ui/index.js';

  import SelectScrollDownButton from './select-scroll-down-button.svelte';
  import SelectScrollUpButton from './select-scroll-up-button.svelte';

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 4,
    portalProps,
    children,
    ...restProps
  }: WithoutChild<SelectPrimitive.ContentProps> & {
    portalProps?: SelectPrimitive.PortalProps;
  } = $props();

  const styles = selectVariants({ variant: 'primary' });
</script>

<SelectPrimitive.Portal {...portalProps}>
  <SelectPrimitive.Content
    bind:ref
    {sideOffset}
    data-slot="select-content"
    class={cn(
      styles.popover(),
      // Same width as the trigger, never narrower than 8rem, and never wider than the viewport.
      'w-(--bits-select-anchor-width) min-w-[8rem] max-w-[min(28rem,calc(100vw-1rem))]',
      'max-h-(--bits-select-content-available-height) origin-(--bits-select-content-transform-origin) z-50',
      className,
    )}
    {...restProps}
  >
    <SelectScrollUpButton />
    <SelectPrimitive.Viewport
      data-slot="list-box"
      class={cn(
        'h-(--bits-select-anchor-height) min-w-(--bits-select-anchor-width) w-full scroll-my-1 p-1.5',
      )}
    >
      {@render children?.()}
    </SelectPrimitive.Viewport>
    <SelectScrollDownButton />
  </SelectPrimitive.Content>
</SelectPrimitive.Portal>
