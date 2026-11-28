<script lang="ts">
  import { Button } from '@slink/ui/components/button';

  import Icon from '@iconify/svelte';

  import type { ApiKeyResponse } from '@slink/api/Resources/ApiKeyResource';

  interface Props {
    apiKey: ApiKeyResponse;
    loading?: boolean;
    confirm: (apiKey: ApiKeyResponse) => void;
    onCancel?: () => void;
  }

  let { apiKey, loading = false, confirm, onCancel }: Props = $props();

  const handleConfirm = () => {
    confirm(apiKey);
  };
</script>

<div class="w-xs max-w-full space-y-4">
  <div class="flex items-center gap-3">
    <div
      class="flex size-10 shrink-0 items-center justify-center rounded-full bg-danger-soft"
    >
      <Icon icon="ph:key" class="size-5 text-danger-soft-foreground" />
    </div>
    <div>
      <h3 class="text-sm font-semibold text-foreground">Revoke API Key</h3>
      <p class="text-xs text-foreground-muted">
        Key will be permanently revoked
      </p>
    </div>
  </div>

  <div class="rounded-xl border border-border bg-surface-secondary p-4">
    <div class="flex items-center gap-3">
      <div>
        <span
          class="break-words text-sm font-medium text-foreground [overflow-wrap:anywhere]"
        >
          {apiKey.name}
        </span>
        <p class="text-xs text-foreground-muted">
          This API key will be permanently revoked and cannot be recovered
        </p>
      </div>
    </div>
  </div>

  <div class="flex flex-wrap gap-3 pt-2 [&>*]:min-w-0 [&>*]:flex-1">
    <Button
      variant="outline"
      rounded="full"
      size="sm"
      class="flex-1"
      disabled={loading}
      onclick={onCancel}
    >
      Cancel
    </Button>
    <Button
      variant="danger"
      rounded="full"
      size="sm"
      onclick={handleConfirm}
      justify="center"
      class="font-medium"
      {loading}
    >
      {#snippet leftIcon()}
        <Icon icon="ph:prohibit" class="h-4 w-4" />
      {/snippet}
      Revoke Key
    </Button>
  </div>
</div>
