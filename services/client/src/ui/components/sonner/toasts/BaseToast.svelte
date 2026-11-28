<script lang="ts">
  import { buttonVariants } from '@heroui/styles/components/button';
  import { toastVariants } from '@heroui/styles/components/toast';
  import type { Snippet } from 'svelte';

  import Icon from '@iconify/svelte';

  import { cn } from '@slink/utils/ui/index.js';

  /**
   * `accent`, `success`, `warning` and `danger` are HeroUI toast variants.
   * HeroUI has no info variant, so `info` uses the default toast surface with
   * the app's info color on the indicator and text.
   */
  export type ToastVariant =
    'accent' | 'success' | 'warning' | 'danger' | 'info';

  interface Props {
    variant?: ToastVariant;
    icon?: string;
    oncloseToast?: () => void;
    children: Snippet;
  }

  let {
    variant = 'accent',
    icon = 'clarity:block-line',
    oncloseToast,
    children,
  }: Props = $props();

  const isInfo = $derived(variant === 'info');

  const slots = $derived(
    toastVariants({ variant: variant === 'info' ? 'default' : variant }),
  );

  const closeButton = buttonVariants({
    variant: 'ghost',
    size: 'sm',
    isIconOnly: true,
  });

  const handleClose = () => {
    oncloseToast?.();
  };
</script>

<div
  class={cn(
    slots.toast(),
    'static flex w-full min-w-0 items-start gap-3 [overflow-wrap:anywhere]',
  )}
>
  <span
    class={cn(slots.indicator(), 'mt-0.5', isInfo ? 'text-info' : '')}
    aria-hidden="true"
  >
    <Icon {icon} class="size-4" />
  </span>
  <div
    class={cn(
      slots.title(),
      'min-w-0 flex-1 self-center text-start',
      isInfo ? 'text-info-text' : '',
    )}
  >
    {@render children()}
  </div>
  <button
    type="button"
    class={cn(closeButton, 'shrink-0')}
    aria-label="Close notification"
    onclick={handleClose}
  >
    <span class="sr-only">Close</span>
    <Icon icon="heroicons:x-mark" class="size-4" />
  </button>
</div>
