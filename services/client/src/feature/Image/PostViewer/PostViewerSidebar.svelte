<script lang="ts">
  import { CommentList } from '@slink/feature/Comment';
  import BookmarkButton from '@slink/feature/Image/BookmarkButton/BookmarkButton.svelte';
  import CopyLinkButton from '@slink/feature/Image/CopyLinkButton/CopyLinkButton.svelte';
  import DownloadButton from '@slink/feature/Image/DownloadButton/DownloadButton.svelte';
  import LicenseInfo from '@slink/feature/Image/License/LicenseInfo.svelte';
  import { Badge, FormattedDate } from '@slink/feature/Text';
  import { UserAvatar } from '@slink/feature/User';
  import * as Collapsible from '@slink/ui/components/collapsible';

  import { page } from '$app/state';
  import Icon from '@iconify/svelte';

  import type { AuthenticatedUser } from '@slink/api/Response';

  import type { MediaItem } from '@slink/lib/state/MediaFeedAdapter';
  import { usePostViewerState } from '@slink/lib/state/PostViewerState.svelte';

  import PostViewerDescription from './PostViewerDescription.svelte';

  interface Props {
    image: MediaItem;
    currentUser: AuthenticatedUser | null;
    isActive?: boolean;
    onClose?: () => void;
  }

  let {
    image = $bindable(),
    currentUser,
    isActive = false,
    onClose,
  }: Props = $props();

  const viewerState = usePostViewerState();
  const licensingEnabled = $derived(
    page.data.globalSettings?.image?.enableLicensing ?? false,
  );

  let descriptionOpen = $state(true);
  let hasDescription = $derived(!!image.attributes.description?.trim());

  function handleBookmarkChange(isBookmarked: boolean, bookmarkCount: number) {
    viewerState.updateCurrentItem({ isBookmarked, bookmarkCount });
    image = { ...image, isBookmarked, bookmarkCount };
  }
</script>

<div class="flex h-full w-full flex-col gap-4">
  <div
    class="shrink-0 rounded-3xl bg-surface p-4 text-foreground shadow-surface"
  >
    <div class="flex items-center gap-3">
      <UserAvatar size="md" class="lg:hidden" user={image.owner} />
      <UserAvatar size="lg" class="hidden lg:block" user={image.owner} />
      <div class="min-w-0 flex-1">
        <span class="block truncate text-sm font-medium text-foreground">
          {image.owner.displayName}
        </span>
        <div class="text-xs text-foreground-muted">
          <FormattedDate date={image.attributes.createdAt.timestamp} />
        </div>
      </div>
      <div class="flex items-center gap-2 lg:hidden">
        <Badge variant="neutral" size="xs">
          <Icon icon="heroicons:eye" class="mr-1 h-3 w-3" />
          {image.attributes.views}
        </Badge>
        <Badge variant="neutral" size="xs">
          <Icon icon="heroicons:photo" class="mr-1 h-3 w-3" />
          {image.metadata.width}×{image.metadata.height}
        </Badge>
      </div>
    </div>

    <div
      class="mt-4 hidden flex-wrap items-center justify-between gap-2 lg:flex"
    >
      <div class="flex flex-wrap items-center gap-2">
        <Badge variant="neutral" size="sm" class="whitespace-nowrap">
          <Icon icon="heroicons:eye" class="mr-1.5 h-3.5 w-3.5" />
          {image.attributes.views} views
        </Badge>
        <Badge variant="neutral" size="sm" class="whitespace-nowrap">
          <Icon icon="heroicons:photo" class="mr-1.5 h-3.5 w-3.5" />
          {image.metadata.width}×{image.metadata.height}
        </Badge>
      </div>
      <div class="flex shrink-0 items-center gap-1">
        <DownloadButton
          imageUrl={image.url}
          fileName={image.attributes.fileName}
          size="md"
          variant="default"
        />
        {#if currentUser?.id === image.owner.id}
          <CopyLinkButton
            image={{ id: image.id, fileName: image.attributes.fileName }}
            variant="toolbar"
            tooltipVariant="dark"
          />
        {:else if image.attributes.isPublic}
          <BookmarkButton
            imageId={image.id}
            imageOwnerId={image.owner.id}
            isBookmarked={image.isBookmarked}
            bookmarkCount={image.bookmarkCount}
            size="md"
            variant="default"
            onBookmarkChange={handleBookmarkChange}
          />
        {/if}
      </div>
    </div>

    {#if licensingEnabled && image.license}
      <div class="mt-4 text-right">
        <LicenseInfo license={image.license} size="sm" variant="text" />
      </div>
    {/if}

    {#if hasDescription}
      <Collapsible.Root bind:open={descriptionOpen} class="mt-2 lg:mt-4">
        <Collapsible.Trigger
          class="group flex w-full items-center justify-between py-2 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground"
        >
          <span>Description</span>
          <Icon
            icon="heroicons:chevron-down"
            class="h-4 w-4 transition-transform duration-200 {descriptionOpen
              ? 'rotate-180'
              : ''}"
          />
        </Collapsible.Trigger>
        <Collapsible.Content
          class="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down"
        >
          <div class="pt-2 pb-1">
            <PostViewerDescription
              text={image.attributes.description}
              {onClose}
            />
          </div>
        </Collapsible.Content>
      </Collapsible.Root>
    {/if}
  </div>

  <div class="min-h-0 flex-1">
    <CommentList
      imageId={image.id}
      imageOwnerId={image.owner.id}
      {currentUser}
      {isActive}
      {onClose}
    />
  </div>
</div>
