<script lang="ts">
  import { SettingItem } from '@slink/feature/Settings';
  import { Select } from '@slink/ui/components';
  import { untrack } from 'svelte';

  import type { OAuthProviderDetails } from '@slink/api/Resources/OAuthResource';

  import type { UserSettings as UserSettingsType } from '@slink/lib/settings/Type/UserSettings';

  interface Props {
    settings: UserSettingsType;
    providers: OAuthProviderDetails[];
    saving: boolean;
    failed: boolean;
    onSave: () => void;
  }

  let {
    settings = $bindable(),
    providers,
    saving,
    failed,
    onSave,
  }: Props = $props();

  const NONE = 'none';

  let saved = untrack(() => settings.autoRedirectProviderId);

  let enabledProviders = $derived(
    providers.filter((provider) => provider.enabled),
  );

  $effect(() => {
    if (saving) return;

    if (failed) {
      settings.autoRedirectProviderId = saved;
      return;
    }

    saved = untrack(() => settings.autoRedirectProviderId);
  });

  const pick = (value: string) => {
    const next = value === NONE ? null : value;
    if (next === settings.autoRedirectProviderId) return;

    settings.autoRedirectProviderId = next;
    onSave();
  };
</script>

{#if enabledProviders.length > 0}
  <SettingItem>
    {#snippet label()}
      Auto-redirect
    {/snippet}
    {#snippet hint()}
      Skip the login page and send visitors to this provider
    {/snippet}
    <div class="min-w-0 max-w-full">
      <Select
        items={[
          { value: NONE, label: 'None' },
          ...enabledProviders.map((provider) => ({
            value: provider.id,
            label: provider.name,
          })),
        ]}
        value={settings.autoRedirectProviderId ?? NONE}
        onValueChange={pick}
        placeholder="Select provider"
        busy={saving}
      />
    </div>
  </SettingItem>
{/if}
