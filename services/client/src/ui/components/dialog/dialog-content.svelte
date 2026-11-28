<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x';
  import { Dialog as DialogPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  import * as Dialog from './index.js';
  import { setModalContext } from './modal-context.js';
  import {
    type ModalAnimation,
    type ModalBackdrop,
    type ModalBackground,
    type ModalSize,
    type ModalVariant,
    modalAccentVariants,
    modalCloseButtonClass,
    modalContentVariants,
  } from './modal.theme.js';

  let {
    ref = $bindable(null),
    class: className,
    portalProps,
    children,
    showCloseButton = true,
    variant = 'blue',
    backdrop = 'enabled',
    animation = 'fade',
    size = 'md',
    background = 'frosted',
    ...restProps
  }: WithoutChildrenOrChild<DialogPrimitive.ContentProps> & {
    portalProps?: DialogPrimitive.PortalProps;
    children: Snippet;
    showCloseButton?: boolean;
    variant?: ModalVariant;
    backdrop?: ModalBackdrop;
    animation?: ModalAnimation;
    size?: ModalSize;
    background?: ModalBackground;
  } = $props();

  $effect(() => {
    setModalContext({ variant, backdrop, animation });
  });
</script>

<Dialog.Portal {...portalProps}>
  <Dialog.Overlay {backdrop} {animation} />
  <DialogPrimitive.Content
    bind:ref
    data-slot="dialog-content"
    class={cn(
      modalContentVariants({ size, animation, background }),
      modalAccentVariants({ variant }),
      className,
    )}
    {...restProps}
  >
    {@render children?.()}
    {#if showCloseButton}
      <DialogPrimitive.Close class={modalCloseButtonClass}>
        <XIcon class="size-4 shrink-0" />
        <span class="sr-only">Close</span>
      </DialogPrimitive.Close>
    {/if}
  </DialogPrimitive.Content>
</Dialog.Portal>
