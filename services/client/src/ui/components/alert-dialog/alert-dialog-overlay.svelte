<script lang="ts">
  import { alertDialogVariants } from '@heroui/styles/components/alert-dialog';
  import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  const parts = alertDialogVariants({ variant: 'opaque' });

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: AlertDialogPrimitive.OverlayProps = $props();
</script>

<AlertDialogPrimitive.Overlay
  bind:ref
  data-slot="alert-dialog-overlay"
  class={cn(
    parts.backdrop(),
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50 duration-200',
    className,
  )}
  {...restProps}
/>
