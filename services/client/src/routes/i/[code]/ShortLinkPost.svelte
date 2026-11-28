<script lang="ts">
  import { ImagePlaceholder } from '@slink/feature/Image';
  import PostViewerSidebar from '@slink/feature/Image/PostViewer/PostViewerSidebar.svelte';

  import type { AuthenticatedUser } from '@slink/api/Response';

  import type { MediaItem } from '@slink/lib/state/MediaFeedAdapter';

  interface Props {
    image: MediaItem;
    currentUser: AuthenticatedUser | null;
  }

  let { image: initialImage, currentUser }: Props = $props();

  // Local copy so bookmark updates show on this page (no feed is involved).
  // The parent keys this component by image id, so the copy never goes stale.
  // svelte-ignore state_referenced_locally
  let image = $state(initialImage);
</script>

<div
  class="mx-auto flex w-full max-w-7xl min-w-0 flex-1 flex-col gap-4 p-4 lg:flex-row lg:gap-8 lg:p-8"
  data-slot="short-link-post"
  data-post-id={image.id}
>
  <div
    class="flex h-[50dvh] min-w-0 flex-1 items-center justify-center overflow-hidden lg:h-[calc(100dvh-7.5rem)]"
  >
    <ImagePlaceholder
      src={image.url}
      metadata={image.metadata}
      showMetadata={false}
      showOpenInNewTab={true}
      rounded={true}
      keepAspectRatio={false}
      objectFit="contain"
      class="shadow-overlay max-h-full max-w-full"
    />
  </div>

  <div
    class="h-[70dvh] w-full min-w-0 shrink-0 overflow-hidden lg:h-[calc(100dvh-7.5rem)] lg:w-96"
  >
    <PostViewerSidebar bind:image {currentUser} isActive={true} />
  </div>
</div>
