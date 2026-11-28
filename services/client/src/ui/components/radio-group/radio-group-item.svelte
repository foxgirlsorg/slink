<script lang="ts">
  import { radioVariants } from '@heroui/styles/components/radio';
  import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<RadioGroupPrimitive.ItemProps> = $props();

  const styles = radioVariants();

  // bits-ui reports the selection as data-state="checked" on the item. HeroUI's
  // radio CSS keys on data-selected, so the checked and focus styles are
  // mirrored here with group-* variants on the item root (`group`).
  const isDisabled = $derived(restProps.disabled === true);
</script>

<RadioGroupPrimitive.Item
  bind:ref
  data-slot="radio-group-item"
  data-disabled={isDisabled ? 'true' : undefined}
  class={cn(styles.base(), 'group w-auto', className)}
  {...restProps}
>
  <span
    data-slot="radio-group-control"
    class={cn(
      styles.control(),
      'group-data-[state=checked]:border-transparent group-data-[state=checked]:bg-primary',
      'group-hover:border-field-border-hover',
      'group-focus-visible:outline-none group-focus-visible:ring-[3px] group-focus-visible:ring-focus/50',
      'group-aria-invalid:border-danger group-aria-invalid:ring-danger/20',
    )}
  >
    <span
      data-slot="radio-group-indicator"
      class={cn(
        styles.indicator(),
        'group-data-[state=checked]:before:bg-accent-foreground group-data-[state=checked]:before:scale-[0.4286]',
      )}
    ></span>
  </span>
</RadioGroupPrimitive.Item>
