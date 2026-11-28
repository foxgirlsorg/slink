<script lang="ts">
  import { ApiClient } from '@slink/api';
  import { Loader } from '@slink/feature/Layout';
  import { SettingItem, SettingsSection } from '@slink/feature/Settings';
  import { Button } from '@slink/ui/components/button';

  import Icon from '@iconify/svelte';

  import { ReactiveState } from '@slink/api/ReactiveState';
  import type { ClearCacheResponse } from '@slink/api/Resources/StorageResource';

  import { printErrorsAsToastMessage } from '@slink/utils/ui/printErrorsAsToastMessage';
  import { toast } from '@slink/utils/ui/toast-sonner.svelte';

  const {
    run: clearCache,
    isLoading,
    error,
    data,
  } = ReactiveState<ClearCacheResponse>(
    () => {
      return ApiClient.storage.clearCache();
    },
    { minExecutionTime: 500 },
  );

  let showConfirmation = $state(false);

  const handleClearCache = async () => {
    await clearCache();

    if (!$error) {
      showConfirmation = false;
    }
  };

  $effect(() => {
    if ($data) {
      toast.success($data.message);
    }
  });

  $effect(() => {
    if ($error) {
      printErrorsAsToastMessage($error);
      showConfirmation = false;
    }
  });
</script>

{#snippet savingFooter()}
  <div class="flex items-center gap-2 text-sm text-foreground-muted">
    <Loader variant="minimal" size="xs" />
    <span>Clearing cache...</span>
  </div>
{/snippet}

<SettingsSection footer={$isLoading ? savingFooter : undefined}>
  {#snippet title()}
    Cache Management
  {/snippet}

  <SettingItem>
    {#snippet label()}
      Image Cache
    {/snippet}
    {#snippet hint()}
      Cached files store transformed versions of images (resized, cropped,
      format converted) to improve performance. Clearing the cache will
      regenerate files on next request.
    {/snippet}
    <div class="flex flex-wrap items-center justify-end gap-2">
      {#if showConfirmation}
        <Button
          variant="ghost"
          size="sm"
          rounded="full"
          onclick={() => (showConfirmation = false)}
          disabled={$isLoading}
        >
          Cancel
        </Button>
        <Button
          variant="danger"
          size="sm"
          rounded="full"
          onclick={handleClearCache}
          disabled={$isLoading}
        >
          {#if $isLoading}
            <Icon
              icon="ph:circle-notch-duotone"
              class="w-4 h-4 mr-2 animate-spin"
            />
            Clearing...
          {:else}
            <Icon icon="ph:check-duotone" class="w-4 h-4 mr-2" />
            Confirm
          {/if}
        </Button>
      {:else}
        <Button
          variant="danger"
          size="sm"
          rounded="full"
          onclick={() => (showConfirmation = true)}
          disabled={$isLoading}
        >
          <Icon icon="ph:trash-duotone" class="w-4 h-4 mr-2" />
          Clear Cache
        </Button>
      {/if}
    </div>
  </SettingItem>
</SettingsSection>
