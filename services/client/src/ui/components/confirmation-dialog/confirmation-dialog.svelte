<script lang="ts">
  import { Button } from '@slink/ui/components/button';
  import {
    type ModalVariant,
    buttonVariantMap,
    modalHeaderIconContainerVariants,
    modalHeaderIconVariants,
  } from '@slink/ui/components/dialog/modal.theme';
  import type { Snippet } from 'svelte';

  import Icon from '@iconify/svelte';

  export type ConfirmationVariant = 'danger' | 'amber' | 'blue' | 'green';

  interface Props {
    variant?: ConfirmationVariant;
    icon?: string;
    title: string;
    message?: string;
    content?: Snippet;
    confirmText?: string;
    cancelText?: string;
    loading?: boolean;
    close: () => void;
    confirm: () => void;
  }

  let {
    variant = 'danger',
    icon,
    title,
    message,
    content,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    loading = false,
    close,
    confirm,
  }: Props = $props();

  const iconMap: Record<ConfirmationVariant, string> = {
    danger: 'heroicons:exclamation-triangle',
    amber: 'heroicons:exclamation-triangle',
    blue: 'heroicons:information-circle',
    green: 'heroicons:check-circle',
  };

  const displayIcon = $derived(icon || iconMap[variant]);
  const submitVariant = $derived(
    buttonVariantMap[variant as ModalVariant] as any,
  );
</script>

<div
  class="flex min-w-0 max-w-full flex-col gap-5 rounded-3xl bg-overlay p-6 text-overlay-foreground shadow-overlay"
>
  <div class="flex min-w-0 items-start gap-4">
    <div
      class={modalHeaderIconContainerVariants({
        variant: variant as ModalVariant,
      })}
    >
      <Icon
        icon={displayIcon}
        class={modalHeaderIconVariants({ variant: variant as ModalVariant })}
      />
    </div>

    <div class="min-w-0 flex-1">
      <h3
        class="text-xl font-semibold leading-tight tracking-tight break-words text-foreground [overflow-wrap:anywhere]"
      >
        {title}
      </h3>

      {#if message}
        <p
          class="mt-2 text-base leading-relaxed break-words text-foreground-muted [overflow-wrap:anywhere]"
        >
          {message}
        </p>
      {/if}
    </div>
  </div>

  {#if content}
    {@render content()}
  {/if}

  <div class="flex flex-col-reverse gap-2 sm:flex-row">
    <Button
      variant="outline"
      size="sm"
      rounded="full"
      onclick={close}
      class="min-w-0 flex-1"
      disabled={loading}
    >
      {cancelText}
    </Button>

    <Button
      variant={submitVariant}
      size="sm"
      rounded="full"
      class="min-w-0 flex-1"
      onclick={confirm}
      disabled={loading}
      {loading}
    >
      {confirmText}
    </Button>
  </div>
</div>
