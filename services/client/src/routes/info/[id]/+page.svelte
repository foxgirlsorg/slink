<script lang="ts">
  import { ImageCollectionList } from '@slink/feature/Collection';
  import {
    BookmarkersPanel,
    DownloadZoneAction,
    ImageActions,
    ImageCollectionAction,
    ImageDeleteAction,
    ImageDescription,
    ImagePlaceholder,
    ImageSharesPanel,
    ImageSizePicker,
    ImageTagAction,
    ImageVisibilityAction,
    ShareCapsule,
    ViewCountBadge,
    VisibilityBadge,
  } from '@slink/feature/Image';
  import { getCssFilter } from '@slink/feature/Image';
  import { LicenseCard } from '@slink/feature/Image';
  import { Card as ShareCard } from '@slink/feature/Image';
  import {
    ShareStateRegistry,
    provideShareStateRegistry,
  } from '@slink/feature/Share';
  import { ImageTagList } from '@slink/feature/Tag';
  import { onMount } from 'svelte';

  import { page } from '$app/state';
  import { fly } from 'svelte/transition';

  import { SharesFeed } from '@slink/lib/state/SharesFeed.svelte';

  import { cn } from '@slink/utils/ui';

  import type { PageData } from './$types';
  import { createImageInfoPageState } from './ImageInfoPageState.svelte';

  interface Props {
    data: PageData;
  }

  let { data }: Props = $props();

  const globalSettings = $derived(page.data.globalSettings);
  const siteName = $derived(globalSettings?.customization?.siteName || 'Slink');

  const state = createImageInfoPageState({
    getData: () => data,
  });

  const sharesFeed = new SharesFeed();

  provideShareStateRegistry(new ShareStateRegistry());

  sharesFeed.setScope({
    shareableId: state.image.id,
    shareableType: 'image',
  });

  onMount(() => {
    void sharesFeed.load({ limit: 100 });
  });

  const handleSharePublished = async (): Promise<void> => {
    await sharesFeed.reload({ limit: 100 });
  };
</script>

<svelte:head>
  <title>Image Details | {siteName}</title>
</svelte:head>

<main
  in:fly={{ y: 20, duration: 400, delay: 100 }}
  class="container mx-auto flex min-w-0 flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
>
  <div
    class="my-auto flex flex-col justify-center gap-6 lg:flex-row lg:items-stretch lg:gap-8"
  >
    <div
      class={cn(
        'group relative flex w-full min-w-0 max-w-full flex-col rounded-3xl border border-border bg-surface shadow-surface',
        state.maxWidthClass,
      )}
    >
      <div
        class="relative flex flex-1 items-center justify-center p-4 transition-[filter] duration-300 sm:p-5 [&_img]:mx-auto [&_img]:h-auto [&_img]:max-h-[70vh] [&_img]:max-w-full [&_img]:object-contain"
        style:filter={getCssFilter(state.selectedFilter)}
      >
        <ImagePlaceholder
          src={state.displayPreview}
          alt={state.image.description || 'Image preview'}
          fetchpriority="high"
          metadata={state.image}
          showOpenInNewTab={false}
        />
        <div
          class="absolute top-4 left-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <VisibilityBadge isPublic={state.image.isPublic} variant="overlay" />
          <ViewCountBadge count={state.image.views} variant="overlay" />
        </div>
      </div>
      <div
        class="flex min-w-0 flex-col gap-4 border-t border-border p-4 sm:p-5"
      >
        <ImageActions
          bind:image={state.actionBarImage}
          layout="hero"
          on={{
            tagChange: state.handleTagChange,
            collectionChange: state.handleCollectionChange,
          }}
        >
          <div
            class="flex items-center gap-3"
            role="toolbar"
            aria-label="Image actions"
          >
            <ShareCapsule>
              <DownloadZoneAction />
            </ShareCapsule>
            <div class="flex items-center gap-1">
              <ImageCollectionAction />
              <ImageTagAction />
              <ImageVisibilityAction />
              <div class="w-px h-[18px] bg-border mx-0.5"></div>
              <ImageDeleteAction />
            </div>
          </div>
        </ImageActions>
        {#if state.imageTags.length > 0 || state.imageCollections.length > 0}
          <div class="flex flex-col gap-2">
            {#if state.imageTags.length > 0}
              <ImageTagList
                imageId={state.image.id}
                variant="default"
                showImageCount={false}
                removable={false}
                initialTags={state.imageTags}
                maxVisible={4}
                disableHover={true}
              />
            {/if}
            {#if state.imageCollections.length > 0}
              <ImageCollectionList
                collections={state.imageCollections}
                maxVisible={4}
              />
            {/if}
          </div>
        {/if}
      </div>
    </div>

    <div
      class="flex w-full min-w-0 flex-col divide-y divide-border rounded-3xl border border-border bg-surface shadow-surface lg:w-md lg:shrink-0"
    >
      {#if state.image.bookmarkCount > 0}
        <div class="p-4 sm:p-5 lg:last:flex-1">
          <BookmarkersPanel
            imageId={state.image.id}
            count={state.image.bookmarkCount}
          />
        </div>
      {/if}

      <div class="p-4 sm:p-5 lg:last:flex-1">
        <ImageDescription
          description={state.image.description ?? ''}
          isLoading={state.descriptionIsLoading}
          on={{ change: state.handleSaveDescription }}
        />
      </div>

      {#if (data.licensingEnabled ?? false) && (data.licenses ?? []).length > 0}
        <div class="p-4 sm:p-5 lg:last:flex-1">
          <LicenseCard
            imageId={state.image.id}
            license={state.image.license}
            licenses={data.licenses ?? []}
            licensingEnabled={data.licensingEnabled ?? false}
            on={{ licenseSaved: state.handleLicenseSaved }}
          />
        </div>
      {/if}

      {#if state.image.supportsResize}
        <div class="p-4 sm:p-5 lg:last:flex-1">
          <div class="flex items-center gap-2 mb-4">
            <h2 class="text-lg font-semibold text-foreground">Resize</h2>
          </div>
          <p class="text-xs text-foreground-muted mb-4">
            Adjust dimensions for the shared link
          </p>
          <ImageSizePicker
            width={state.image.width}
            height={state.image.height}
            on={{ change: state.handleImageSizeChange }}
          />
        </div>
      {/if}

      <div class="p-4 sm:p-5 lg:last:flex-1">
        <ShareCard
          variant="plain"
          image={state.image}
          filter={state.selectedFilter}
          previewUrl={state.thumbnailPreview}
          onFilterChange={state.image.supportsResize
            ? state.handleFilterChange
            : undefined}
          resizeParams={state.unsignedParams}
          onPublished={handleSharePublished}
        />
      </div>

      {#if sharesFeed.isDirty && sharesFeed.items.length > 0}
        <div class="p-4 sm:p-5 lg:last:flex-1">
          <ImageSharesPanel feed={sharesFeed} />
        </div>
      {/if}
    </div>
  </div>
</main>
