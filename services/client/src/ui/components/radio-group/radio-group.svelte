<script lang="ts">
  import { radioGroupVariants } from '@heroui/styles/components/radio-group';
  import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable(''),
    ...restProps
  }: RadioGroupPrimitive.RootProps = $props();
</script>

<RadioGroupPrimitive.Root
  bind:ref
  bind:value
  data-slot="radio-group"
  class={cn(
    radioGroupVariants({ variant: 'primary' }),
    'grid gap-3',
    className,
  )}
  {...restProps}
/>
