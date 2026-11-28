<script lang="ts">
  import { alertDialogVariants } from '@heroui/styles/components/alert-dialog';
  import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  const parts = alertDialogVariants();

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: AlertDialogPrimitive.TitleProps = $props();
</script>

<AlertDialogPrimitive.Title
  bind:ref
  data-slot="alert-dialog-title"
  class={cn(
    parts.heading(),
    'min-w-0 text-lg font-semibold leading-tight break-words [overflow-wrap:anywhere]',
    className,
  )}
  {...restProps}
/>
