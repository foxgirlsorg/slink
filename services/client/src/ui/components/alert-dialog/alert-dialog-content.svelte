<script lang="ts">
  import { alertDialogVariants } from '@heroui/styles/components/alert-dialog';
  import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';

  import {
    type WithoutChild,
    type WithoutChildrenOrChild,
    cn,
  } from '@slink/utils/ui/index.js';

  import AlertDialogOverlay from './alert-dialog-overlay.svelte';

  const parts = alertDialogVariants({ size: 'md' });

  let {
    ref = $bindable(null),
    class: className,
    portalProps,
    ...restProps
  }: WithoutChild<AlertDialogPrimitive.ContentProps> & {
    portalProps?: WithoutChildrenOrChild<AlertDialogPrimitive.PortalProps>;
  } = $props();
</script>

<AlertDialogPrimitive.Portal {...portalProps}>
  <AlertDialogOverlay />
  <AlertDialogPrimitive.Content
    bind:ref
    data-slot="alert-dialog-content"
    class={cn(
      parts.dialog(),
      'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed left-[50%] top-[50%] z-50 flex w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] translate-x-[-50%] translate-y-[-50%] flex-col gap-4 overflow-x-hidden overflow-y-auto break-words p-6 duration-200 sm:max-w-lg',
      className,
    )}
    {...restProps}
  />
</AlertDialogPrimitive.Portal>
