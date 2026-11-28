<script lang="ts">
  import { alertVariants } from '@heroui/styles/components/alert';
  import { Button } from '@slink/ui/components/button';

  import Icon from '@iconify/svelte';
  import { fade } from 'svelte/transition';

  const guestAlert = alertVariants({ status: 'accent' });

  interface Props {
    isGuestUser?: boolean;
    canSignUp?: boolean;
    onUploadAnother?: () => void;
  }

  let {
    isGuestUser = false,
    canSignUp = false,
    onUploadAnother,
  }: Props = $props();
</script>

<div
  class="flex flex-col items-center justify-center p-8 text-center"
  in:fade={{ duration: 500 }}
>
  <div class="mb-6 w-full">
    <div
      class="inline-flex items-center justify-center w-16 h-16 bg-success-soft rounded-full mb-4"
    >
      <Icon
        icon="ph:check-circle"
        class="h-8 w-8 text-success-soft-foreground"
      />
    </div>

    <h2
      class="text-2xl font-semibold tracking-tight text-foreground mb-2 [overflow-wrap:anywhere]"
    >
      Upload Successful!
    </h2>

    <p
      class="text-base sm:text-lg text-foreground-muted mb-4 [overflow-wrap:anywhere]"
    >
      Your image has been successfully uploaded to Slink.
    </p>

    {#if isGuestUser && canSignUp}
      <div class="mx-auto mb-6 max-w-md text-left">
        <div class="{guestAlert.base()} block shadow-none rounded-xl">
          <div class="flex items-start gap-3">
            <Icon icon="ph:info" class="h-5 w-5 shrink-0 mt-0.5" />
            <div class="min-w-0 text-sm">
              <h3 class="{guestAlert.title()} mb-1">Guest Upload Notice</h3>
              <p class="{guestAlert.description()} [overflow-wrap:anywhere]">
                To manage your images and access additional features, consider
                creating an account.
              </p>
            </div>
          </div>
        </div>
      </div>
    {/if}
  </div>

  <div
    class="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center"
  >
    <Button
      onclick={onUploadAnother}
      variant="primary"
      size="md"
      class="inline-flex items-center justify-center whitespace-nowrap"
    >
      <Icon icon="ph:upload-simple" class="h-4 w-4 mr-2" />
      Upload Another Image
    </Button>

    {#if isGuestUser}
      {#if canSignUp}
        <Button
          href="/profile/signup"
          variant="outline"
          size="md"
          class="inline-flex items-center justify-center"
        >
          <Icon icon="ph:user-plus" class="h-4 w-4 mr-2" />
          Create Account
        </Button>
      {/if}
    {:else}
      <Button
        href="/history"
        variant="outline"
        size="md"
        class="inline-flex items-center justify-center"
      >
        <Icon icon="ph:clock-clockwise" class="h-4 w-4 mr-2" />
        View History
      </Button>
    {/if}
  </div>
</div>
