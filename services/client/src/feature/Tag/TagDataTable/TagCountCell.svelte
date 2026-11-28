<script lang="ts">
  import { chipVariants } from '@heroui/styles/components/chip';

  import { goto } from '$app/navigation';
  import Icon from '@iconify/svelte';

  import type { Tag } from '@slink/api/Resources/TagResource';

  import { tagFilterUtils } from '@slink/lib/utils/tag/tagFilterUrl';

  import { Key } from '@slink/utils/ui';

  interface Props {
    count: number;
    type: 'images' | 'children';
    tag?: Tag;
  }

  let { count, type, tag }: Props = $props();

  const isClickable = $derived(type === 'images' && count > 0 && tag);
  const chip = chipVariants({ color: 'accent', variant: 'soft', size: 'sm' });

  const handleClick = () => {
    if (!isClickable || !tag) {
      return;
    }

    const historyUrl = tagFilterUtils.buildHistoryUrl(tag);
    goto(historyUrl);
  };

  const handleKeydown = (event: KeyboardEvent) => {
    if (!isClickable) {
      return;
    }

    if (event.key === Key.Enter || event.key === Key.Space) {
      event.preventDefault();
      handleClick();
    }
  };
</script>

{#if count > 0}
  {#if isClickable}
    <button
      onclick={handleClick}
      onkeydown={handleKeydown}
      class="{chip.base()} group cursor-pointer whitespace-nowrap transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none"
    >
      {count}
      <Icon
        icon="lucide:arrow-right"
        class="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200"
      />
    </button>
  {:else}
    <span class="text-sm font-medium text-foreground-muted">
      {count}
    </span>
  {/if}
{:else}
  <span class="text-sm text-foreground-subtle">—</span>
{/if}
