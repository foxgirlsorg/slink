<script lang="ts">
  import { Loader } from '@slink/feature/Layout';
  import { SettingItem, SettingsSection } from '@slink/feature/Settings';
  import { Notice, Subtitle, Title } from '@slink/feature/Text';
  import { UserAvatar } from '@slink/feature/User';
  import { Button } from '@slink/ui/components/button';
  import { Input } from '@slink/ui/components/input';

  import { enhance } from '$app/forms';
  import { page } from '$app/state';
  import { fade } from 'svelte/transition';

  import { messages } from '@slink/lib/utils/i18n/messages/toast.language';

  import { withLoadingState } from '@slink/utils/form/withLoadingState';
  import { useWritable } from '@slink/utils/store/contextAwareStore';
  import { toast } from '@slink/utils/ui/toast-sonner.svelte';

  import type { PageServerData } from './$types';

  interface Props {
    data: PageServerData;
    form: any;
  }

  let { data, form }: Props = $props();

  const globalSettings = $derived(page.data.globalSettings);
  const siteName = $derived(globalSettings?.customization?.siteName || 'Slink');

  let user = $derived(data.user);
  let localAuthEnabled = $derived(
    data.globalSettings?.user?.localAuthEnabled !== false,
  );

  let isPasswordFormLoading = useWritable(
    'changePasswordFormLoadingState',
    false,
  );
  let isProfileFormLoading = useWritable(
    'updateProfileFormLoadingState',
    false,
  );

  let profileError = $state<string | null>(null);
  let passwordError = $state<string | null>(null);

  const readErrorMessage = (data: Record<string, unknown>): string | null => {
    const errors = data?.errors as Record<string, string> | undefined;
    return errors?.message ?? null;
  };

  $effect(() => {
    if (form?.passwordWasChanged) {
      toast.success(messages.profile.passwordChanged);
    }
  });

  $effect(() => {
    if (form?.profileWasUpdated) {
      toast.success(messages.profile.updated);
    }
  });
</script>

<svelte:head>
  <title>{user.displayName} | {siteName}</title>
</svelte:head>

<div
  class="mx-auto flex w-full min-w-0 max-w-3xl flex-col px-4 py-8 sm:px-6"
  in:fade={{ duration: 150 }}
>
  <header class="mb-6">
    <Title size="sm">Profile Settings</Title>
    <Subtitle>Manage your account information and security settings</Subtitle>
  </header>

  <div class="space-y-6">
    {#if profileError}
      <Notice variant="error">
        {profileError}
      </Notice>
    {/if}

    <SettingsSection>
      {#snippet title()}
        Profile Information
      {/snippet}

      {#snippet body(content)}
        <form
          id="profile-form"
          action="?/updateProfile"
          method="POST"
          use:enhance={withLoadingState(isProfileFormLoading, {
            onSubmit: () => {
              profileError = null;
            },
            onError: (data) => {
              profileError = readErrorMessage(data);
            },
          })}
        >
          {@render content()}
        </form>
      {/snippet}

      {#snippet footer()}
        {#if $isProfileFormLoading}
          <div class="flex items-center gap-2 text-sm text-foreground-muted">
            <Loader variant="minimal" size="xs" />
            <span>Saving...</span>
          </div>
        {/if}

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={$isProfileFormLoading}
        >
          Save Changes
        </Button>
      {/snippet}

      <div class="flex min-w-0 items-center gap-4 px-5 py-4">
        <UserAvatar size="lg" {user} />
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium text-foreground">
            {user.username ?? user.displayName}
          </p>
          <p class="truncate text-xs text-foreground-muted">
            {user.email}
          </p>
        </div>
      </div>

      <SettingItem>
        {#snippet label()}
          Display Name
        {/snippet}
        {#snippet hint()}
          This is how your name will appear across the platform
        {/snippet}
        <Input
          name="display_name"
          error={form?.errors?.display_name}
          value={form?.displayName ?? user.displayName}
          class="w-full max-w-md"
        />
      </SettingItem>
    </SettingsSection>

    {#if localAuthEnabled}
      {#if passwordError}
        <Notice variant="error">
          {passwordError}
        </Notice>
      {/if}

      <SettingsSection>
        {#snippet title()}
          Security
        {/snippet}

        {#snippet body(content)}
          <form
            id="password-form"
            action="?/changePassword"
            method="POST"
            use:enhance={withLoadingState(isPasswordFormLoading, {
              onSubmit: () => {
                passwordError = null;
              },
              onError: (data) => {
                passwordError = readErrorMessage(data);
              },
            })}
          >
            {@render content()}
          </form>
        {/snippet}

        {#snippet footer()}
          {#if $isPasswordFormLoading}
            <div class="flex items-center gap-2 text-sm text-foreground-muted">
              <Loader variant="minimal" size="xs" />
              <span>Updating...</span>
            </div>
          {/if}

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={$isPasswordFormLoading}
          >
            Update Password
          </Button>
        {/snippet}

        <SettingItem>
          {#snippet label()}
            Current Password
          {/snippet}
          {#snippet hint()}
            Enter your current password to verify your identity
          {/snippet}
          <Input
            name="old_password"
            type="password"
            placeholder="Current password"
            error={form?.errors?.old_password}
            class="w-full max-w-md"
          />
        </SettingItem>

        <SettingItem>
          {#snippet label()}
            New Password
          {/snippet}
          {#snippet hint()}
            Choose a new password
          {/snippet}
          <Input
            name="password"
            type="password"
            placeholder="New password"
            error={form?.errors?.password}
            class="w-full max-w-md"
          />
        </SettingItem>

        <SettingItem>
          {#snippet label()}
            Confirm Password
          {/snippet}
          {#snippet hint()}
            Re-enter your new password
          {/snippet}
          <Input
            name="confirm"
            type="password"
            placeholder="Confirm password"
            error={form?.errors?.confirm}
            class="w-full max-w-md"
          />
        </SettingItem>
      </SettingsSection>
    {/if}
  </div>
</div>
