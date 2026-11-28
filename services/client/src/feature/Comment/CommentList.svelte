<script lang="ts">
  import { CommentsSkeleton } from '@slink/feature/Image';
  import { Button } from '@slink/ui/components/button';
  import { ScrollArea } from '@slink/ui/components/scroll-area/index.js';
  import { Skeleton } from '@slink/ui/components/skeleton';
  import { Tooltip } from '@slink/ui/components/tooltip';
  import { mergeProps } from 'bits-ui';
  import { onDestroy } from 'svelte';

  import { plural } from '#lib/utils/i18n/index.js';
  import { page } from '$app/state';
  import Icon from '@iconify/svelte';

  import type { AuthenticatedUser } from '@slink/api/Response';

  import { SortOrder, toggleSortOrder } from '@slink/lib/enum/SortOrder';
  import { CommentListState } from '@slink/lib/state/CommentListState.svelte';

  import CommentInput from './CommentInput.svelte';
  import CommentListItem from './CommentListItem.svelte';

  interface Props {
    imageId: string;
    imageOwnerId: string;
    currentUser: AuthenticatedUser | null;
    isActive?: boolean;
    onClose?: () => void;
  }

  let {
    imageId,
    imageOwnerId,
    currentUser,
    isActive = false,
    onClose,
  }: Props = $props();

  const { settings } = page.data;

  let state = $state<CommentListState | null>(null);

  let {
    hasLoaded,
    count,
    isEmpty,
    comments,
    hasCurrentUser,
    replyingTo,
    editingComment,
    hasMore,
    remaining,
    isLoadingMore,
  } = $derived({
    hasLoaded: state?.hasLoaded ?? false,
    count: state?.count ?? 0,
    isEmpty: state?.isEmpty ?? true,
    comments: state?.comments ?? [],
    hasCurrentUser: state?.hasCurrentUser ?? false,
    replyingTo: state?.replyingTo ?? null,
    editingComment: state?.editingComment ?? null,
    hasMore: state?.hasMore ?? false,
    remaining: state?.remaining ?? 0,
    isLoadingMore: state?.isLoadingMore ?? false,
  });

  $effect(() => {
    if (isActive && !state) {
      state = CommentListState.create({
        imageId,
        imageOwnerId,
        currentUser,
        getSortOrder: () => settings.comment.sortOrder,
      });
      state?.load();
    }
  });

  $effect(() => {
    if (!isActive && state) {
      state.destroy();
      state = null;
    }
  });

  onDestroy(() => {
    state?.destroy();
  });

  function handleToggleSortOrder() {
    settings.comment = {
      sortOrder: toggleSortOrder(settings.comment.sortOrder),
    };
  }
</script>

{#snippet loadMoreDivider()}
  {#if isLoadingMore}
    {#each Array(2) as _}
      <div class="flex gap-3 p-3">
        <Skeleton class="size-8 shrink-0 rounded-full" />
        <div class="min-w-0 flex-1 space-y-2">
          <Skeleton class="h-3 w-24 rounded" />
          <Skeleton class="h-3 w-3/4 rounded" />
        </div>
      </div>
    {/each}
  {:else}
    <Button
      variant="ghost"
      size="sm"
      class="w-full min-w-0 justify-center gap-3 text-foreground-muted"
      onclick={() => state?.loadMore()}
    >
      <span class="h-px min-w-4 flex-1 bg-separator"></span>
      <span class="min-w-0 truncate"
        >{plural(remaining, ['# more comment', '# more comments'])}</span
      >
      <span class="h-px min-w-4 flex-1 bg-separator"></span>
    </Button>
  {/if}
{/snippet}

{#if !hasLoaded}
  <CommentsSkeleton />
{:else}
  <section
    class="flex h-full w-full min-w-0 flex-col gap-3"
    aria-label="Comments"
  >
    <div class="flex min-w-0 flex-wrap items-center justify-between gap-2">
      <h3 class="min-w-0 text-base font-semibold text-foreground">Comments</h3>
      <div class="flex shrink-0 items-center gap-2">
        {#if count > 0}
          <Tooltip side="bottom" size="xs">
            {#snippet triggerChild({ props })}
              <Button
                {...mergeProps(props, { onclick: handleToggleSortOrder })}
                variant="ghost"
                size="icon"
                aria-label="Toggle sort order"
              >
                <Icon
                  icon={settings.comment.sortOrder === SortOrder.Asc
                    ? 'heroicons:bars-arrow-up'
                    : 'heroicons:bars-arrow-down'}
                  class="size-4"
                />
              </Button>
            {/snippet}
            {settings.comment.sortOrder === SortOrder.Asc
              ? 'Oldest first'
              : 'Newest first'}
          </Tooltip>
          <span class="whitespace-nowrap text-sm text-foreground-muted"
            >{count}</span
          >
        {/if}
      </div>
    </div>

    <ScrollArea
      class="min-h-0 min-w-0 flex-1"
      orientation="vertical"
      type="scroll"
      onwheel={(e) => e.stopPropagation()}
    >
      {#if isEmpty}
        <div
          class="flex flex-col items-center justify-center gap-1 px-4 py-8 text-center text-foreground-muted"
        >
          <Icon
            icon="heroicons:chat-bubble-left-right"
            class="mb-2 size-10 shrink-0 opacity-60"
          />
          <p class="text-sm font-medium text-foreground">No comments yet</p>
          <p class="text-xs [overflow-wrap:anywhere]">
            Be the first to comment
          </p>
        </div>
      {:else}
        <div class="flex min-w-0 flex-col gap-1 pr-2">
          {#if hasMore && settings.comment.sortOrder === SortOrder.Asc}
            {@render loadMoreDivider()}
          {/if}
          {#each comments as comment (comment.id)}
            <CommentListItem
              {comment}
              editingCommentId={editingComment?.id ?? null}
              currentUserId={currentUser?.id ?? null}
              {imageOwnerId}
              onReply={() => state?.startReply(comment)}
              onEdit={() => state?.startEdit(comment)}
              onDelete={() => state?.deleteComment(comment.id)}
              onHashtagClick={onClose}
            />
          {/each}
          {#if hasMore && settings.comment.sortOrder === SortOrder.Desc}
            {@render loadMoreDivider()}
          {/if}
        </div>
      {/if}
    </ScrollArea>

    {#if hasCurrentUser && state}
      <CommentInput
        {replyingTo}
        {editingComment}
        onSubmit={(content) => state!.createComment(content)}
        onSaveEdit={(content) =>
          state!.updateComment(editingComment!.id, content)}
        onCancelReply={() => state!.cancelReply()}
        onCancelEdit={() => state!.cancelEdit()}
      />
    {:else}
      <div class="border-t border-separator pt-4 text-center">
        <p class="text-sm text-foreground-muted">Sign in to comment</p>
      </div>
    {/if}
  </section>
{/if}
