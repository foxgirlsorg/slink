<script lang="ts">
  import { buttonVariants } from '@heroui/styles/components/button';
  import { cardVariants } from '@heroui/styles/components/card';
  import { ApiKeyDeletePopover } from '@slink/feature/User';
  import { Overlay } from '@slink/ui/components/popover';

  import { formatDate } from '#lib/utils/date.svelte.js';
  import Icon from '@iconify/svelte';
  import { fade } from 'svelte/transition';

  import type { ApiKeyResponse } from '@slink/api/Resources/ApiKeyResource';

  import {
    type ApiKeyStatus,
    apiKeyIconContainerVariants,
    apiKeyIconVariants,
  } from './ApiKeyCard.theme';
  import { getApiKeyStatusLabel } from './apiKey.language';

  interface Props {
    apiKey: ApiKeyResponse;
    isRevoking: boolean;
    onDeleteConfirm: (apiKey: ApiKeyResponse) => void;
  }

  let { apiKey, isRevoking, onDeleteConfirm }: Props = $props();

  let popoverOpen = $state(false);

  const status: ApiKeyStatus = $derived(
    apiKey.isExpired ? 'expired' : apiKey.expiresAt ? 'active' : 'permanent',
  );
</script>

<div
  data-slot="api-key-card"
  class={[
    cardVariants(),
    'group relative min-w-0 flex-row items-center gap-4 border border-border p-4 transition-colors duration-200 hover:border-border-strong',
  ]}
  transition:fade={{ duration: 200 }}
>
  <div class={apiKeyIconContainerVariants({ status })}>
    <Icon icon="ph:key" class={apiKeyIconVariants({ status })} />
  </div>

  <div class="min-w-0 flex-1">
    <div class="flex min-w-0 items-center gap-2">
      <h5
        class="min-w-0 truncate text-sm font-medium text-foreground"
        title={apiKey.name}
      >
        {apiKey.name}
      </h5>
      <span class="shrink-0 whitespace-nowrap text-xs text-foreground-subtle">
        · {getApiKeyStatusLabel(status)}
      </span>
    </div>
    <div
      class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-foreground-muted"
    >
      <span class="flex items-center gap-1 whitespace-nowrap">
        <Icon icon="lucide:calendar" class="size-3 shrink-0" />
        {formatDate(apiKey.createdAt)}
      </span>
      {#if apiKey.expiresAt}
        <span class="text-border-strong">·</span>
        <span class="flex items-center gap-1 whitespace-nowrap">
          <Icon icon="lucide:clock" class="size-3 shrink-0" />
          {formatDate(apiKey.expiresAt)}
        </span>
      {/if}
      {#if apiKey.lastUsedAt}
        <span class="text-border-strong">·</span>
        <span class="flex items-center gap-1 whitespace-nowrap">
          <Icon icon="lucide:activity" class="size-3 shrink-0" />
          {formatDate(apiKey.lastUsedAt)}
        </span>
      {/if}
    </div>
  </div>

  <Overlay
    bind:open={popoverOpen}
    variant="floating"
    contentProps={{ align: 'end' }}
  >
    {#snippet trigger()}
      <button
        type="button"
        title="Revoke API Key"
        class={[
          buttonVariants({ variant: 'ghost', size: 'sm', isIconOnly: true }),
          'shrink-0 text-foreground-subtle opacity-100 hover:bg-danger-soft hover:text-danger-soft-foreground focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100',
        ]}
        disabled={isRevoking}
      >
        <Icon icon="lucide:x" class="size-4" />
      </button>
    {/snippet}

    <ApiKeyDeletePopover
      {apiKey}
      loading={isRevoking}
      confirm={onDeleteConfirm}
      onCancel={() => (popoverOpen = false)}
    />
  </Overlay>
</div>
