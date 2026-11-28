<script lang="ts">
  import { Button } from '@slink/ui/components/button';
  import { Switch } from '@slink/ui/components/switch';

  import Icon from '@iconify/svelte';

  type ConfirmAction = {
    preserveOnDiskAfterDeletion: boolean;
  };

  interface Props {
    loading?: boolean;
    close: () => void;
    confirm: ({ preserveOnDiskAfterDeletion }: ConfirmAction) => void;
  }

  let { loading = false, close, confirm }: Props = $props();

  let preserveOnDiskAfterDeletion: boolean = $state(false);

  const handleConfirm = () => {
    confirm({ preserveOnDiskAfterDeletion });
  };

  const handleCancel = () => {
    close();
  };
</script>

<div class="w-xs max-w-full space-y-4">
  <div class="flex items-start gap-3">
    <div
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger-soft-foreground"
    >
      <Icon icon="ph:image" class="h-5 w-5" />
    </div>
    <div class="min-w-0">
      <h3 class="text-sm font-semibold text-foreground">Delete Image</h3>
      <p class="text-xs text-foreground-muted [overflow-wrap:anywhere]">
        Image record will be permanently removed
      </p>
    </div>
  </div>

  <div class="rounded-xl border border-border bg-surface-secondary p-4">
    <label class="flex cursor-pointer items-center justify-between gap-3">
      <div class="min-w-0">
        <span class="text-sm font-medium text-foreground">
          Remove from storage
        </span>
        <p class="text-xs text-foreground-muted [overflow-wrap:anywhere]">
          Permanently delete the file from storage
        </p>
      </div>
      <Switch
        checked={!preserveOnDiskAfterDeletion}
        onCheckedChange={(checked) => (preserveOnDiskAfterDeletion = !checked)}
        disabled={loading}
      />
    </label>
  </div>

  <div class="flex flex-wrap gap-2 pt-2">
    <Button
      variant="secondary"
      rounded="full"
      size="sm"
      onclick={handleCancel}
      class="min-w-0 flex-1"
      disabled={loading}
    >
      Cancel
    </Button>
    <Button
      variant="danger"
      rounded="full"
      size="sm"
      onclick={handleConfirm}
      justify="center"
      class="min-w-0 flex-1 font-medium transition-all duration-200"
      {loading}
    >
      {#snippet leftIcon()}
        <Icon icon="heroicons:trash" class="h-4 w-4" />
      {/snippet}
      Delete Image
    </Button>
  </div>
</div>
