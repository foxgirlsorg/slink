<script lang="ts">
  import { Button } from '@slink/ui/components/button';
  import { Switch } from '@slink/ui/components/switch';

  import { plural } from '#lib/utils/i18n/index.js';
  import Icon from '@iconify/svelte';

  interface Props {
    count: number;
    loading?: boolean;
    onConfirm: (preserveOnDisk: boolean) => void;
    onCancel: () => void;
  }

  let { count, loading = false, onConfirm, onCancel }: Props = $props();

  let preserveOnDisk: boolean = $state(false);

  const handleConfirm = () => {
    onConfirm(preserveOnDisk);
  };
</script>

<div class="w-xs max-w-full space-y-4">
  <div class="flex items-start gap-3">
    <div
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger-soft-foreground"
    >
      <Icon icon="ph:images" class="h-5 w-5" />
    </div>
    <div class="min-w-0">
      <h3 class="text-sm font-semibold text-foreground">
        {plural(count, ['Delete # image', 'Delete # images'])}
      </h3>
      <p class="text-xs text-foreground-muted [overflow-wrap:anywhere]">
        Selected images will be permanently removed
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
          Permanently delete the files from storage
        </p>
      </div>
      <Switch
        checked={!preserveOnDisk}
        onCheckedChange={(checked) => (preserveOnDisk = !checked)}
        disabled={loading}
      />
    </label>
  </div>

  <div class="flex flex-wrap gap-2 pt-2">
    <Button
      variant="outline"
      rounded="full"
      size="sm"
      onclick={onCancel}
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
      {plural(count, ['Delete # image', 'Delete # images'])}
    </Button>
  </div>
</div>
