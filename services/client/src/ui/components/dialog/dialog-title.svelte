<script lang="ts">
  import { Dialog as DialogPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  import { modalHeadingClass } from './modal.theme.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: DialogPrimitive.TitleProps = $props();
</script>

<DialogPrimitive.Title
  bind:ref
  data-slot="dialog-title"
  class={cn(
    modalHeadingClass,
    'min-w-0 text-lg font-semibold leading-tight break-words [overflow-wrap:anywhere]',
    className,
  )}
  {...restProps}
/>
