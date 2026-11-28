<script lang="ts">
  import { switchVariants } from '@heroui/styles/components/switch';
  import { Switch as SwitchPrimitive } from 'bits-ui';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    checked = $bindable(false),
    name,
    ...restProps
  }: WithoutChildrenOrChild<SwitchPrimitive.RootProps> & {
    name?: string;
  } = $props();

  const styles = switchVariants({ size: 'md' });

  // HeroUI styles key on data-selected / data-invalid / data-disabled ("true").
  const isInvalid = $derived(
    restProps['aria-invalid'] === true || restProps['aria-invalid'] === 'true',
  );
  const isDisabled = $derived(restProps.disabled === true);
</script>

<SwitchPrimitive.Root
  bind:ref
  bind:checked
  data-slot="switch"
  data-selected={checked ? 'true' : undefined}
  data-invalid={isInvalid ? 'true' : undefined}
  data-disabled={isDisabled ? 'true' : undefined}
  class={cn(styles.base(), 'w-auto', className)}
  {...restProps}
>
  <span data-slot="switch-control" class={styles.control()}>
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      class={cn(styles.thumb(), 'pointer-events-none')}
    />
  </span>
</SwitchPrimitive.Root>
{#if name}
  <input type="hidden" {name} value={checked ? 'true' : 'false'} />
{/if}
