<script lang="ts" generics="T extends { id: string }">
  import Badge from '@slink/feature/Text/Badge/Badge.svelte';
  import * as HoverCard from '@slink/ui/components/hover-card';
  import { type Snippet } from 'svelte';

  interface Props {
    items: T[];
    maxVisible?: number;
    overflowLabel: (count: number) => string;
    badge: Snippet<[T]>;
    overflowBadge?: Snippet<[T]>;
  }

  let { items, maxVisible, overflowLabel, badge, overflowBadge }: Props =
    $props();

  const visibleItems = $derived(
    maxVisible !== undefined ? items.slice(0, maxVisible) : items,
  );

  const overflowItems = $derived(
    maxVisible !== undefined ? items.slice(maxVisible) : [],
  );

  const overflowCount = $derived(overflowItems.length);
</script>

<div class="flex min-w-0 max-w-full flex-wrap items-center gap-2">
  {#each visibleItems as item (item.id)}
    {@render badge(item)}
  {/each}

  {#if overflowCount > 0}
    <HoverCard.Root openDelay={300} closeDelay={100}>
      <HoverCard.Trigger class="inline-flex shrink-0 cursor-pointer">
        <Badge variant="default" size="sm">+{overflowCount}</Badge>
      </HoverCard.Trigger>
      <HoverCard.Content side="bottom" align="start" variant="glass" size="sm">
        <p class="mb-2 text-xs text-foreground-muted">
          {overflowLabel(overflowCount)}
        </p>
        <div class="flex min-w-0 max-w-full flex-wrap items-center gap-2">
          {#each overflowItems as item (item.id)}
            {@render (overflowBadge ?? badge)(item)}
          {/each}
        </div>
      </HoverCard.Content>
    </HoverCard.Root>
  {/if}
</div>
