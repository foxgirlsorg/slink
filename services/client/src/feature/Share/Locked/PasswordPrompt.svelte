<script lang="ts">
  import { PasswordToggle } from '@slink/feature/Auth';
  import { Button } from '@slink/ui/components/button';
  import { Input } from '@slink/ui/components/input';
  import { tick } from 'svelte';

  import Icon from '@iconify/svelte';
  import { fade, fly } from 'svelte/transition';

  import { createShareUnlockState } from './State.svelte';

  interface Props {
    shareId: string;
  }

  let { shareId }: Props = $props();

  let inputRef: HTMLInputElement | null = $state(null);

  const focusInput = async (): Promise<void> => {
    await tick();
    inputRef?.focus();
  };

  const unlock = createShareUnlockState({
    shareId,
    onFailure: focusInput,
  });

  $effect(() => {
    void focusInput();
  });

  const handleFormSubmit = (event: Event): void => {
    event.preventDefault();
    void unlock.submit();
  };
</script>

<div
  data-slot="share-locked"
  class="flex flex-1 items-center justify-center px-4"
>
  <div
    class="flex flex-col items-center text-center w-full max-w-sm min-w-0"
    in:fade={{ duration: 600, delay: 100 }}
  >
    <div
      class="flex items-center justify-center shrink-0 w-16 h-16 mb-6 rounded-2xl bg-accent-soft text-accent-soft-foreground"
      in:fly={{ y: -20, duration: 500, delay: 200 }}
    >
      <Icon icon="ph:lock-key-duotone" class="w-8 h-8 shrink-0" />
    </div>

    <div
      class="space-y-2 mb-6 min-w-0"
      in:fly={{ y: 20, duration: 500, delay: 300 }}
    >
      <h2
        class="text-2xl font-semibold tracking-tight text-foreground [overflow-wrap:anywhere]"
      >
        This share is protected
      </h2>
      <p
        class="text-sm text-foreground-muted max-w-md mx-auto leading-relaxed [overflow-wrap:anywhere]"
      >
        Enter the password below to unlock the shared content.
      </p>
    </div>

    <form
      onsubmit={handleFormSubmit}
      class="w-full flex flex-col gap-4"
      in:fly={{ y: 20, duration: 500, delay: 400 }}
    >
      <Input
        bind:ref={inputRef}
        bind:value={unlock.password}
        type={unlock.revealed ? 'text' : 'password'}
        placeholder="Password"
        autocomplete="current-password"
        aria-label="Password"
        variant="modern"
        size="lg"
        rounded="lg"
      >
        {#snippet leftIcon()}
          <Icon icon="ph:lock-simple" class="text-foreground-subtle" />
        {/snippet}
        <PasswordToggle
          visible={unlock.revealed}
          onclick={unlock.toggleReveal}
        />
      </Input>

      <Button
        variant="primary"
        size="lg"
        class="w-full mt-2 group whitespace-nowrap"
        type="submit"
        disabled={unlock.isDisabled}
        loading={unlock.isSubmitting}
      >
        Continue
        {#snippet rightIcon()}
          <Icon
            icon="ph:arrow-right"
            class="w-5 h-5 ml-1 transition-transform duration-200 group-hover:translate-x-1"
          />
        {/snippet}
      </Button>
    </form>
  </div>
</div>
