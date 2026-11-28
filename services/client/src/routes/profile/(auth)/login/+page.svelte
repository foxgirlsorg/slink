<script lang="ts">
  import { PasswordToggle, SsoProviderButton } from '@slink/feature/Auth';
  import {
    Banner,
    BannerAction,
    BannerContainer,
    BannerContent,
    BannerFooter,
    BannerIcon,
    BrandLogo,
  } from '@slink/feature/Layout';
  import { Notice } from '@slink/feature/Text';
  import { Button } from '@slink/ui/components/button';
  import * as Card from '@slink/ui/components/card';
  import { Input } from '@slink/ui/components/input';

  import { enhance } from '$app/forms';
  import Icon from '@iconify/svelte';
  import { fade, fly } from 'svelte/transition';

  import { OAuthProviderConfig } from '@slink/lib/auth/oauth';
  import { customization } from '@slink/lib/settings';

  import { withLoadingState } from '@slink/utils/form/withLoadingState';
  import { useWritable } from '@slink/utils/store/contextAwareStore';
  import { toast } from '@slink/utils/ui/toast-sonner.svelte';

  import type { ActionData, PageData } from './$types';

  interface Props {
    form: ActionData;
    data: PageData;
  }

  let { form, data }: Props = $props();

  let isLoading = useWritable('loginFormLoadingState', false);
  let usernameValue = $state('');
  let passwordValue = $state('');

  $effect(() => {
    if (form?.username) {
      usernameValue = form.username;
    }
  });
  let showPassword = $state(false);
  let formElement = $state<HTMLFormElement>();

  let localAuthEnabled = $derived(
    data.globalSettings?.user?.localAuthEnabled !== false,
  );

  let providers = $derived(
    (data.sso?.providers ?? []).map((p) => ({
      ...OAuthProviderConfig.resolve(p.slug),
      name: p.name,
    })),
  );

  let showDemoBanner = $derived(
    localAuthEnabled && data.globalSettings?.demo?.enabled === true,
  );

  let noSignInMethod = $derived(!localAuthEnabled && providers.length === 0);

  function fillDemoCredentials() {
    if (
      data.globalSettings?.demo?.demoUsername &&
      data.globalSettings?.demo?.demoPassword
    ) {
      usernameValue = data.globalSettings.demo.demoUsername;
      passwordValue = data.globalSettings.demo.demoPassword;

      setTimeout(() => {
        formElement?.requestSubmit();
      }, 100);
    }
  }

  $effect(() => {
    if (!form?.errors) return;

    const errors = form.errors as Record<string, any>;
    if (errors.credentials && typeof errors.credentials === 'string') {
      toast.error(errors.credentials);
    }
  });
</script>

<svelte:head>
  <title>Sign In | {customization.siteName}</title>
</svelte:head>

<div
  class="mx-auto my-auto w-full max-w-md min-w-0 px-4 py-8 sm:px-6"
  in:fly={{ y: 20, duration: 500, delay: 100 }}
>
  <div class="mb-8 flex min-w-0 items-center justify-start gap-4">
    <div class="flex size-12 shrink-0 items-center justify-center">
      <BrandLogo class="size-6" />
    </div>
    <div class="min-w-0 text-left">
      <h1 class="text-2xl font-semibold tracking-tight text-foreground">
        Welcome back
      </h1>
      <p class="mt-0.5 text-sm text-foreground-muted [overflow-wrap:anywhere]">
        Sign in to continue to {customization.siteName}
      </p>
    </div>
  </div>

  <Card.Root class="min-w-0 rounded-2xl p-5 sm:p-6" elevation="raised">
    {#if data.sso?.error}
      <Notice variant="error" class="mb-5">
        {data.sso.error}
      </Notice>
    {/if}

    {#if noSignInMethod}
      <Notice variant="warning">No sign-in method is configured.</Notice>
    {/if}

    {#if localAuthEnabled}
      <form
        bind:this={formElement}
        class="flex min-w-0 flex-col gap-5"
        method="POST"
        use:enhance={withLoadingState(isLoading)}
        in:fade={{ duration: 400, delay: 200 }}
      >
        <Input
          label="Email or Username"
          name="username"
          type="text"
          autocomplete="username"
          placeholder="Enter your email or username"
          bind:value={usernameValue}
          error={typeof form?.errors === 'object' && 'username' in form.errors
            ? form.errors.username
            : undefined}
          size="lg"
          rounded="lg"
        >
          {#snippet leftIcon()}
            <Icon icon="ph:user" class="text-foreground-muted" />
          {/snippet}
        </Input>

        <div class="flex min-w-0 flex-col gap-2">
          <Input
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autocomplete="current-password"
            placeholder="Enter your password"
            bind:value={passwordValue}
            error={typeof form?.errors === 'object' && 'password' in form.errors
              ? form.errors.password
              : undefined}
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
        </div>

        <Button
          variant="primary"
          size="lg"
          justify="center"
          class="group mt-2 w-full"
          type="submit"
          loading={$isLoading}
        >
          Sign In
          {#snippet rightIcon()}
            <Icon
              icon="ph:arrow-right"
              class="size-5 transition-transform duration-200 group-hover:translate-x-1"
            />
          {/snippet}
        </Button>
      </form>
    {/if}

    {#if providers.length > 0}
      <div class={localAuthEnabled ? 'mt-5' : ''}>
        {#if localAuthEnabled}
          <div class="flex min-w-0 items-center gap-3">
            <div class="h-px flex-1 bg-separator"></div>
            <span
              class="shrink-0 text-xs tracking-wide text-foreground-muted uppercase"
              >or continue with</span
            >
            <div class="h-px flex-1 bg-separator"></div>
          </div>
        {/if}

        <div
          class="flex min-w-0 flex-col gap-3 {localAuthEnabled ? 'mt-4' : ''}"
        >
          {#each providers as provider (provider.slug)}
            <SsoProviderButton {provider} />
          {/each}
        </div>
      </div>
    {/if}
  </Card.Root>

  <BannerContainer class="mt-6">
    {#if showDemoBanner}
      <Banner variant="violet">
        {#snippet icon()}
          <BannerIcon variant="violet" icon="ph:flask" />
        {/snippet}
        {#snippet content()}
          <BannerContent
            title="Demo Mode"
            description="Try the application with the test credentials"
          />
        {/snippet}
        {#snippet action()}
          <BannerAction
            variant="violet"
            text="Get In"
            icon="ph:sign-in"
            onclick={fillDemoCredentials}
          />
        {/snippet}
        {#snippet footer()}
          <BannerFooter
            variant="violet"
            icon="ph:cursor-click"
            text="Automatically fills credentials and signs you in"
          />
        {/snippet}
      </Banner>
    {/if}
  </BannerContainer>

  {#if localAuthEnabled && data.globalSettings?.user?.allowRegistration}
    <Card.Root class="mt-6 min-w-0 rounded-2xl p-5 sm:p-6" elevation="flat">
      <div
        class="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="min-w-0">
          <p class="text-sm font-semibold text-foreground">Need an account?</p>
          <p
            class="mt-0.5 text-sm text-foreground-muted [overflow-wrap:anywhere]"
          >
            Create one to start sharing images
          </p>
        </div>
        <Button
          variant="outline"
          size="md"
          href="/profile/signup"
          class="w-full shrink-0 sm:w-auto"
        >
          Sign Up
        </Button>
      </div>
    </Card.Root>
  {/if}
</div>
