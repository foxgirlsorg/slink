<script lang="ts">
  import { Button } from '@slink/ui/components/button';

  import Icon from '@iconify/svelte';

  interface Props {
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
  }

  let { loading = false, onConfirm, onCancel }: Props = $props();
</script>

<div class="flex w-full min-w-0 max-w-full flex-col gap-4 p-2">
  <div class="flex min-w-0 items-center gap-3">
    <div
      class="flex size-10 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger-soft-foreground"
    >
      <Icon icon="ph:chat-circle-text" class="size-5" />
    </div>
    <div class="min-w-0">
      <h3 class="text-sm font-semibold text-foreground">Delete Comment</h3>
      <p class="text-xs text-foreground-muted [overflow-wrap:anywhere]">
        Comment will be permanently removed
      </p>
    </div>
  </div>

  <div class="flex flex-wrap justify-end gap-2">
    <Button variant="outline" size="sm" onclick={onCancel} disabled={loading}>
      Cancel
    </Button>
    <Button
      variant="danger"
      size="sm"
      onclick={onConfirm}
      justify="center"
      {loading}
    >
      {#snippet leftIcon()}
        <Icon icon="heroicons:trash" class="size-4" />
      {/snippet}
      Delete
    </Button>
  </div>
</div>
