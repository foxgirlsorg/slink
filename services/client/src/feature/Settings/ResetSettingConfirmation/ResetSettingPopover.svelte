<script lang="ts">
  import { Button } from '@slink/ui/components/button';

  import Icon from '@iconify/svelte';

  interface Props {
    close: () => void;
    confirm: () => void;
    name: string;
    displayValue: string;
    currentValue?: string;
  }

  let { close, confirm, name, displayValue, currentValue }: Props = $props();

  const handleConfirm = () => {
    confirm();
  };

  const handleCancel = () => {
    close();
  };
</script>

<div class="w-72 max-w-[calc(100vw-2rem)] space-y-4 p-1">
  <div class="flex items-center gap-3">
    <div
      class="flex h-8 w-8 items-center justify-center rounded-lg bg-info-wash dark:bg-info-wash/20 border border-info-border/50 dark:border-info-border/15"
    >
      <Icon icon="lucide:rotate-cw" class="h-4 w-4 text-info" />
    </div>
    <div>
      <h3 class="text-sm font-semibold text-foreground">Reset Setting</h3>
      <p class="text-xs text-foreground-muted">Restore default value</p>
    </div>
  </div>

  <div class="space-y-3">
    <p class="text-sm text-foreground-muted leading-relaxed">
      {#if currentValue && currentValue !== displayValue}
        Reset <span class="font-medium text-foreground">"{name}"</span> from current
        value to default?
      {:else}
        Reset <span class="font-medium text-foreground">"{name}"</span> to its default
        value?
      {/if}
    </p>

    <div class="flex items-center justify-center">
      <div
        class="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-muted-soft border border-border"
      >
        {#if currentValue && currentValue !== displayValue}
          <span class="font-mono text-sm text-foreground-muted">
            {currentValue}
          </span>
          <Icon
            icon="lucide:arrow-right"
            class="h-3 w-3 text-foreground-subtle"
          />
        {/if}
        <span class="font-mono text-sm font-medium text-foreground">
          {displayValue}
        </span>
      </div>
    </div>
  </div>

  <div class="flex flex-wrap gap-2 pt-2">
    <Button
      type="button"
      variant="outline"
      size="sm"
      rounded="lg"
      class="min-w-0 flex-1"
      onclick={handleCancel}
    >
      Cancel
    </Button>
    <Button
      type="button"
      variant="primary"
      size="sm"
      rounded="lg"
      class="min-w-0 flex-1"
      onclick={handleConfirm}
    >
      <Icon icon="lucide:rotate-cw" class="h-3.5 w-3.5 shrink-0" />
      Reset
    </Button>
  </div>
</div>
