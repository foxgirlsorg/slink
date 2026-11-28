<script lang="ts">
  import { Button } from '@slink/ui/components/button';

  import { plural } from '#lib/utils/i18n/index.js';
  import Icon from '@iconify/svelte';

  import type { Tag } from '@slink/api/Resources/TagResource';

  interface Props {
    tag: Tag;
    loading: boolean;
    onConfirm: () => void;
    onCancel: () => void;
  }

  let { tag, loading, onConfirm, onCancel }: Props = $props();

  const hasImages = $derived(tag.imageCount > 0);
  const hasChildren = $derived(tag.children && tag.children.length > 0);
  const hasCascade = $derived(hasImages || hasChildren);
  const childrenCount = $derived(tag.children?.length || 0);
  const childrenText = $derived(
    plural(childrenCount, ['Delete # child tag', 'Delete # child tags']),
  );
  const imagesText = $derived(
    plural(tag.imageCount, [
      'Remove tag from # image',
      'Remove tag from # images',
    ]),
  );
</script>

<div class="w-xs max-w-screen p-2 space-y-4">
  <div class="flex items-center gap-3">
    <div
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger-soft"
    >
      <Icon icon="ph:tag" class="h-5 w-5 text-danger" />
    </div>
    <div>
      <h3 class="text-sm font-semibold text-foreground">Delete Tag</h3>
      <p class="text-xs text-foreground-muted">
        Tag will be permanently removed
      </p>
    </div>
  </div>

  {#if hasCascade}
    <div class="rounded-lg border border-border bg-warning-soft p-3">
      <h4 class="text-xs font-medium text-warning-text-strong mb-1">
        This will cascade:
      </h4>
      <ul class="text-xs text-warning-text space-y-0.5">
        {#if hasChildren}
          <li>&bull; {childrenText}</li>
        {/if}
        {#if hasImages}
          <li>&bull; {imagesText}</li>
        {/if}
      </ul>
    </div>
  {/if}

  <div class="flex gap-3 pt-2">
    <Button
      variant="outline"
      rounded="full"
      size="sm"
      onclick={onCancel}
      class="flex-1"
      disabled={loading}
    >
      Cancel
    </Button>
    <Button
      variant="danger"
      rounded="full"
      size="sm"
      onclick={onConfirm}
      justify="center"
      class="flex-1 font-medium"
      {loading}
    >
      {#snippet leftIcon()}
        <Icon icon="heroicons:trash" class="h-4 w-4" />
      {/snippet}
      Delete
    </Button>
  </div>
</div>
