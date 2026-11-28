<script lang="ts">
  import { PasswordStrength, PasswordToggle } from '@slink/feature/Auth';
  import { BrandLogo } from '@slink/feature/Layout';
  import { Button } from '@slink/ui/components/button';
  import * as Card from '@slink/ui/components/card';
  import { Input } from '@slink/ui/components/input';

  import { enhance } from '$app/forms';
  import Icon from '@iconify/svelte';
  import { fade, fly } from 'svelte/transition';

  import { customization } from '@slink/lib/settings';

  import { withLoadingState } from '@slink/utils/form/withLoadingState';
  import { useWritable } from '@slink/utils/store/contextAwareStore';
  import { toast } from '@slink/utils/ui/toast-sonner.svelte';

  import type { PageData } from './$types';

  interface Props {
    form: any;
    data: PageData;
  }

  let { form, data }: Props = $props();

  let isLoading = useWritable('signUpFormLoadingState', false);
  let passwordValue = $state('');
  let showPassword = $state(false);
  let showConfirmPassword = $state(false);

  $effect(() => {
    if (form?.errors?.message) {
      toast.error(form.errors.message);
    }
  });
</script>

<svelte:head>
  <title>Create Account | {customization.siteName}</title>
</svelte:head>

<div
  class="mx-auto my-auto w-full max-w-lg min-w-0 px-4 py-8 sm:px-6"
  in:fly={{ y: 20, duration: 500, delay: 100 }}
>
  <div class="mb-8 flex min-w-0 items-center justify-start gap-4">
    <div class="flex size-12 shrink-0 items-center justify-center">
      <BrandLogo class="size-6" />
    </div>
    <div class="min-w-0 text-left">
      <h1 class="text-2xl font-semibold tracking-tight text-foreground">
        Create Account
      </h1>
      <p class="mt-0.5 text-sm text-foreground-muted [overflow-wrap:anywhere]">
        Join {customization.siteName} to start sharing your images
      </p>
    </div>
  </div>

  <Card.Root class="min-w-0 rounded-2xl p-5 sm:p-6" elevation="raised">
    <form
      class="flex min-w-0 flex-col gap-5"
      method="POST"
      use:enhance={withLoadingState(isLoading)}
      in:fade={{ duration: 400, delay: 200 }}
    >
      <div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Username"
          name="username"
          type="text"
          autocomplete="username"
          placeholder="Choose a username"
          value={form?.username || ''}
          error={form?.errors?.username}
          size="lg"
          rounded="lg"
        >
          {#snippet leftIcon()}
            <Icon icon="ph:at" class="text-foreground-muted" />
          {/snippet}
        </Input>

        <Input
          label="Email Address"
          name="email"
          type="email"
          autocomplete="email"
          placeholder="Enter your email"
          value={form?.email || ''}
          error={form?.errors?.email}
          size="lg"
          rounded="lg"
        >
          {#snippet leftIcon()}
            <Icon icon="ph:envelope-simple" class="text-foreground-muted" />
          {/snippet}
        </Input>
      </div>

      <div class="flex min-w-0 flex-col gap-2">
        <Input
          label="Password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          autocomplete="new-password"
          placeholder="Create a strong password"
          bind:value={passwordValue}
          error={form?.errors?.password}
          size="lg"
          rounded="lg"
        >
          {#snippet leftIcon()}
            <Icon icon="ph:lock-simple" class="text-foreground-muted" />
          {/snippet}
          <PasswordToggle
            visible={showPassword}
            onclick={() => (showPassword = !showPassword)}
          />
        </Input>

        <PasswordStrength password={passwordValue} />
      </div>

      <Input
        label="Confirm Password"
        name="confirm"
        type={showConfirmPassword ? 'text' : 'password'}
        autocomplete="new-password"
        placeholder="Confirm your password"
        error={form?.errors?.confirm}
        size="lg"
        rounded="lg"
      >
        {#snippet leftIcon()}
          <Icon icon="ph:lock-simple" class="text-foreground-muted" />
        {/snippet}
        <PasswordToggle
          visible={showConfirmPassword}
          onclick={() => (showConfirmPassword = !showConfirmPassword)}
        />
      </Input>

      <Button
        variant="primary"
        size="lg"
        justify="center"
        class="group mt-2 w-full"
        type="submit"
        loading={$isLoading}
      >
        Create Account
        {#snippet rightIcon()}
          <Icon
            icon="ph:arrow-right"
            class="size-5 transition-transform duration-200 group-hover:translate-x-1"
          />
        {/snippet}
      </Button>
    </form>
  </Card.Root>

  <Card.Root class="mt-6 min-w-0 rounded-2xl p-5 sm:p-6" elevation="flat">
    <div
      class="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="min-w-0">
        <p class="text-sm font-semibold text-foreground">
          Already have an account?
        </p>
        <p
          class="mt-0.5 text-sm text-foreground-muted [overflow-wrap:anywhere]"
        >
          Sign in to access your images
        </p>
      </div>
      <Button
        variant="outline"
        size="md"
        href={data.gatewayUrl}
        class="w-full shrink-0 sm:w-auto"
      >
        Sign In
      </Button>
    </div>
  </Card.Root>
</div>
