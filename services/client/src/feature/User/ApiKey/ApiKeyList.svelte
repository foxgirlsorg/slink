<script lang="ts">
  import { emptyStateVariants } from '@heroui/styles/components/empty-state';
  import type { Snippet } from 'svelte';

  import Icon from '@iconify/svelte';

  import type { ApiKeyResponse } from '@slink/api/Resources/ApiKeyResource';

  import ApiKeyListSkeleton from './ApiKeyListSkeleton.svelte';

  interface Props {
    apiKeys: ApiKeyResponse[];
    isLoading: boolean;
    onShareXClick: (apiKey: ApiKeyResponse) => void;
    onDeleteConfirm: (apiKey: ApiKeyResponse) => void;
    isRevoking: boolean;
    apiKeyCard: Snippet<
      [
        {
          apiKey: ApiKeyResponse;
          onShareXClick: (apiKey: ApiKeyResponse) => void;
          onDeleteConfirm: (apiKey: ApiKeyResponse) => void;
          isRevoking: boolean;
        },
      ]
    >;
  }

  let {
    apiKeys,
    isLoading,
    onShareXClick,
    onDeleteConfirm,
    isRevoking,
    apiKeyCard,
  }: Props = $props();
</script>

<div class="space-y-3">
  {#if isLoading && apiKeys.length === 0}
    <ApiKeyListSkeleton />
  {:else if !isLoading && apiKeys.length === 0}
    <div
      class={[
        emptyStateVariants(),
        'flex flex-col items-center justify-center py-16 text-center',
      ]}
    >
      <div
        class="mb-4 flex size-16 items-center justify-center rounded-2xl bg-default"
      >
        <Icon icon="ph:key" class="size-8 text-foreground-subtle" />
      </div>
      <p class="font-medium text-foreground">No API keys yet</p>
      <p class="mt-1 max-w-xs text-sm text-foreground-muted">
        Create an API key to integrate with ShareX and other tools
      </p>
    </div>
  {:else}
    {#each apiKeys as apiKey (apiKey.id)}
      {@render apiKeyCard({
        apiKey,
        onShareXClick,
        onDeleteConfirm,
        isRevoking,
      })}
    {/each}
  {/if}
</div>
