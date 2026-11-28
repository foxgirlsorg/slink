<script lang="ts">
  import { chipVariants } from '@heroui/styles/components/chip';
  import { closeButtonVariants } from '@heroui/styles/components/close-button';
  import { TagDepthDots } from '@slink/feature/Tag';
  import type { BadgeProps } from '@slink/feature/Text/Badge/Badge.types';
  import { Link } from '@slink/ui/components/link';

  import Icon from '@iconify/svelte';

  import type { Tag } from '@slink/api/Resources/TagResource';

  import {
    getTagLastSegment,
    getTagParentPath,
    isTagNested,
  } from '@slink/lib/utils/tag';

  import { tagBadgeCollapsedVariants } from './TagBadge.theme';

  type DotsVariant = {
    showFullPath?: false;
    maxDotsToShow?: number;
  };

  type FullPathVariant = {
    showFullPath: true;
    maxDotsToShow?: never;
  };

  // variant, size and outline come from BadgeProps and are accepted for
  // compatibility; the tag is always rendered as a HeroUI chip.
  interface BaseProps extends BadgeProps {
    tag: Tag;
    class?: string;
    showCount?: boolean;
    disableHover?: boolean;
    onClose?: () => void;
  }

  type Props = BaseProps & (DotsVariant | FullPathVariant);

  let {
    tag,
    class: className = '',
    maxDotsToShow = 5,
    showCount = true,
    disableHover = false,
    showFullPath,
    onClose,
  }: Props = $props();

  const tagName = $derived(getTagLastSegment(tag));
  const isNested = $derived(isTagNested(tag));
  const parentPath = $derived(getTagParentPath(tag));
  const fullPathLabel = $derived(
    isNested ? `${parentPath} / ${tagName}` : tag.name,
  );
  const filterUrl = $derived(`/history?tagIds=${encodeURIComponent(tag.id)}`);

  const chip = chipVariants({ color: 'accent', variant: 'soft', size: 'sm' });
  const closeButton = closeButtonVariants({ variant: 'default' });
</script>

<Link href={filterUrl} data-slot="tag-badge" class="min-w-0 max-w-full">
  <span class="{chip.base()} max-w-full min-w-0 {className}">
    <span
      class="group flex min-w-0 max-w-full items-center gap-1.5"
      title={fullPathLabel}
    >
      <Icon icon="ph:tag" class="h-3 w-3 shrink-0" />

      {#if isNested && showFullPath}
        <span class="flex min-w-0 items-center gap-1">
          <span class="min-w-0 truncate opacity-60">{parentPath}</span>
          <Icon icon="ph:caret-right" class="h-2.5 w-2.5 shrink-0" />
          <span class="min-w-0 truncate font-medium">{tagName}</span>
        </span>
      {:else if isNested && !showFullPath}
        <span class="flex min-w-0 items-center gap-1">
          <span class={tagBadgeCollapsedVariants({ disableHover })}>
            <TagDepthDots {tag} {maxDotsToShow} {showCount} />
            <span class="min-w-0 truncate font-medium">{tagName}</span>
          </span>

          {#if !disableHover}
            <span class="hidden min-w-0 items-center gap-1 group-hover:flex">
              <span class="min-w-0 truncate opacity-60">{parentPath}</span>
              <Icon icon="ph:caret-right" class="h-2.5 w-2.5 shrink-0" />
              <span class="min-w-0 truncate font-medium">{tagName}</span>
            </span>
          {/if}
        </span>
      {:else}
        <span class="min-w-0 truncate font-medium">{tag.name}</span>
      {/if}

      {#if showCount && tag.imageCount > 0}
        <span
          class="shrink-0 min-w-5 px-1.5 py-0.5 rounded-md text-[10px] font-bold text-center bg-info-solid text-on-info-solid"
        >
          {tag.imageCount}
        </span>
      {/if}

      {#if onClose}
        <button
          type="button"
          onclick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onClose();
          }}
          class="{closeButton} ml-0.5"
          aria-label="Remove {tag.name} tag"
        >
          <Icon icon="ph:x" class="h-2.5 w-2.5" />
        </button>
      {/if}
    </span>
  </span>
</Link>
