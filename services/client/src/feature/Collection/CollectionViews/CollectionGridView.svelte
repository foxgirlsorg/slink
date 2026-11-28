<script lang="ts">
  import { cardVariants } from '@heroui/styles/components/card';
  import { StopPropagation } from '@slink/feature/Action';
  import { CollectionActionsDropdown } from '@slink/feature/Collection';
  import { Masonry } from '@slink/feature/Layout';
  import { FormattedDate } from '@slink/feature/Text';
  import { LazyImage } from '@slink/ui/components/lazy-image';

  import Icon from '@iconify/svelte';
  import { fly } from 'svelte/transition';

  import type { CollectionResponse } from '@slink/api/Response';

  interface Props {
    items: CollectionResponse[];
  }

  let { items }: Props = $props();

  const card = cardVariants();
</script>

<Masonry
  {items}
  class="gap-4"
  columns={{
    xs: 1,
    sm: 2,
    md: 2,
    lg: 3,
    xl: 4,
  }}
>
  {#snippet itemTemplate(collection)}
    <div
      in:fly={{ y: 20, duration: 300, delay: Math.random() * 100 }}
      data-slot="collection-card"
      class="{card.base()} group min-w-0 gap-0 overflow-hidden p-0 transition-shadow duration-200 hover:shadow-overlay"
    >
      <a href="/collection/{collection.id}" class="block">
        <div
          class="relative flex aspect-4/3 items-center justify-center overflow-hidden bg-muted"
        >
          <LazyImage
            src={collection.coverImage}
            alt={collection.name}
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            containerClass="w-full h-full"
          >
            {#snippet placeholder()}
              <Icon
                icon="ph:folder-simple-duotone"
                class="w-12 h-12 text-foreground-subtle group-hover:text-foreground-muted transition-colors"
              />
            {/snippet}
          </LazyImage>
          <div class="absolute bottom-2 left-2 max-w-[calc(100%-6rem)]">
            <span
              class="flex max-w-full items-center gap-1 rounded-full bg-overlay px-2 py-1 text-xs text-foreground shadow-surface"
            >
              <Icon icon="ph:images" class="h-3.5 w-3.5 shrink-0" />
              {collection.itemCount ?? 0}
            </span>
          </div>
          <div class="absolute bottom-2 right-2 max-w-[calc(100%-6rem)]">
            <span
              class="flex max-w-full items-center gap-1 rounded-full bg-overlay px-2 py-1 text-xs text-foreground shadow-surface"
            >
              <FormattedDate date={collection.createdAt.timestamp} />
            </span>
          </div>
        </div>
      </a>
      <div class="flex items-start justify-between gap-2 p-3">
        <a href="/collection/{collection.id}" class="min-w-0 flex-1">
          <h3
            class="truncate text-sm font-medium text-foreground"
            title={collection.name}
          >
            {collection.name}
          </h3>
          {#if collection.description}
            <p
              class="mt-1 line-clamp-2 text-xs text-foreground-muted [overflow-wrap:anywhere]"
            >
              {collection.description}
            </p>
          {/if}
        </a>
        <StopPropagation>
          <CollectionActionsDropdown {collection} />
        </StopPropagation>
      </div>
    </div>
  {/snippet}
</Masonry>
