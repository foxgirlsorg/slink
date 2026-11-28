<script lang="ts">
  import { checkboxVariants } from '@heroui/styles/components/checkbox';
  import CheckIcon from '@lucide/svelte/icons/check';
  import MinusIcon from '@lucide/svelte/icons/minus';
  import { Checkbox as CheckboxPrimitive } from 'bits-ui';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<CheckboxPrimitive.RootProps> = $props();

  const styles = checkboxVariants();

  // HeroUI styles key on data-selected / data-indeterminate / data-invalid /
  // data-disabled (set to "true"), not on bits-ui's data-state.
  const isInvalid = $derived(
    restProps['aria-invalid'] === true || restProps['aria-invalid'] === 'true',
  );
  const isDisabled = $derived(restProps.disabled === true);
</script>

<CheckboxPrimitive.Root
  bind:ref
  data-slot="checkbox"
  data-selected={checked ? 'true' : undefined}
  data-indeterminate={indeterminate ? 'true' : undefined}
  data-invalid={isInvalid ? 'true' : undefined}
  data-disabled={isDisabled ? 'true' : undefined}
  class={cn(styles.base(), 'w-auto', className)}
  bind:checked
  bind:indeterminate
  {...restProps}
>
  <span data-slot="checkbox-control" class={styles.control()}>
    <span data-slot="checkbox-indicator" class={styles.indicator()}>
      {#if checked}
        <CheckIcon
          data-slot="checkbox-default-indicator--checkmark"
          class="size-2.5 stroke-[2.5px]"
        />
      {/if}
      <MinusIcon data-slot="checkbox-default-indicator--indeterminate" />
    </span>
  </span>
</CheckboxPrimitive.Root>
