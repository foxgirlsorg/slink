<script lang="ts">
  import { CommentText, FormattedDate, HashtagText } from '@slink/feature/Text';
  import { UserAvatar } from '@slink/feature/User';
  import {
    ActionsMenu,
    DropdownSimpleGroup,
    DropdownSimpleItem,
  } from '@slink/ui/components';
  import { Button } from '@slink/ui/components/button';
  import * as HoverCard from '@slink/ui/components/hover-card';
  import { Tooltip } from '@slink/ui/components/tooltip';
  import { mergeProps } from 'bits-ui';

  import Icon from '@iconify/svelte';

  import type { CommentItem } from '@slink/api/Response';

  import CommentDeleteConfirmation from './CommentDeleteConfirmation.svelte';
  import { commentListItemTheme } from './CommentListItem.theme';

  interface Props {
    comment: CommentItem;
    editingCommentId: string | null;
    currentUserId: string | null;
    imageOwnerId: string;
    onReply: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onHashtagClick?: () => void;
  }

  let {
    comment,
    editingCommentId,
    currentUserId,
    imageOwnerId,
    onReply,
    onEdit,
    onDelete,
    onHashtagClick,
  }: Props = $props();

  let isEditing = $derived(editingCommentId === comment.id);
  let isAuthor = $derived(
    currentUserId !== null && comment.author?.id === currentUserId,
  );
  let canEdit = $derived(
    isAuthor &&
      !comment.isDeleted &&
      comment.editable.timestamp * 1000 > Date.now(),
  );
  let canDelete = $derived(
    currentUserId !== null &&
      !comment.isDeleted &&
      (comment.author?.id === currentUserId || imageOwnerId === currentUserId),
  );

  let deleteConfirmOpen = $state(false);

  function handleDeleteClick() {
    deleteConfirmOpen = true;
  }

  function confirmDelete() {
    deleteConfirmOpen = false;
    onDelete();
  }

  function cancelDelete() {
    deleteConfirmOpen = false;
  }

  const showDropdown = $derived(
    (isAuthor || canDelete) && !comment.isDeleted && !isEditing,
  );
</script>

{#snippet authorName()}
  {#if comment.author}
    {comment.author.displayName}
  {:else}
    [deleted]
  {/if}
{/snippet}

<div
  data-slot="comment"
  class={commentListItemTheme({
    deleted: comment.isDeleted,
    editing: isEditing,
  })}
>
  <HoverCard.Root openDelay={300} closeDelay={100}>
    <HoverCard.Trigger class="shrink-0 cursor-pointer pt-0.5">
      <UserAvatar
        size="sm"
        user={{
          displayName: comment.author?.displayName ?? '',
        }}
      />
    </HoverCard.Trigger>
    <HoverCard.Content
      side="top"
      align="start"
      class="w-64 max-w-[calc(100vw-2rem)] p-3"
    >
      <div class="flex items-center gap-3">
        <UserAvatar
          size="md"
          user={{
            displayName: comment.author?.displayName ?? '',
          }}
        />
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium text-foreground">
            {@render authorName()}
          </p>
        </div>
      </div>
    </HoverCard.Content>
  </HoverCard.Root>

  <div class="flex min-w-0 flex-1 flex-col gap-1">
    <div class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
      <span
        class="min-w-0 max-w-full truncate text-sm font-medium text-foreground"
      >
        {@render authorName()}
      </span>
      <span class="shrink-0 whitespace-nowrap text-xs text-foreground-muted">
        <FormattedDate date={comment.createdAt.timestamp} />
      </span>
      {#if comment.isEdited}
        <span class="shrink-0 whitespace-nowrap text-xs text-foreground-muted"
          >(edited)</span
        >
      {/if}

      <div class="ml-auto flex shrink-0 items-center gap-1">
        {#if !comment.isDeleted && !isEditing}
          <Tooltip side="top" size="xs">
            {#snippet triggerChild({ props })}
              <Button
                {...mergeProps(props, { onclick: onReply })}
                variant="ghost"
                size="icon"
                aria-label="Reply"
              >
                <Icon icon="ph:arrow-bend-up-left" class="size-4" />
              </Button>
            {/snippet}
            Reply
          </Tooltip>
        {/if}

        {#if showDropdown}
          <ActionsMenu label="Comment actions">
            {#if !deleteConfirmOpen}
              {#if isAuthor}
                <DropdownSimpleGroup>
                  <DropdownSimpleItem
                    on={{ click: onEdit }}
                    disabled={!canEdit}
                  >
                    {#snippet icon()}
                      <Icon icon="heroicons:pencil" class="size-4" />
                    {/snippet}
                    Edit
                  </DropdownSimpleItem>
                </DropdownSimpleGroup>
              {/if}

              {#if canDelete}
                <DropdownSimpleGroup>
                  <DropdownSimpleItem
                    danger
                    on={{ click: handleDeleteClick }}
                    closeOnSelect={false}
                  >
                    {#snippet icon()}
                      <Icon icon="heroicons:trash" class="size-4" />
                    {/snippet}
                    Delete
                  </DropdownSimpleItem>
                </DropdownSimpleGroup>
              {/if}
            {:else}
              <DropdownSimpleGroup>
                <CommentDeleteConfirmation
                  onConfirm={confirmDelete}
                  onCancel={cancelDelete}
                />
              </DropdownSimpleGroup>
            {/if}
          </ActionsMenu>
        {/if}
      </div>
    </div>

    {#if comment.referencedComment}
      <div
        class="mb-1 min-w-0 border-l-2 border-separator pl-3 text-xs text-foreground-muted"
      >
        <span class="font-medium [overflow-wrap:anywhere]">
          {#if comment.referencedComment.author}
            @{comment.referencedComment.author.displayName}
          {:else}
            [deleted]
          {/if}
        </span>
        {#if comment.referencedComment.isDeleted}
          <span class="ml-1 italic">[deleted]</span>
        {:else}
          <p class="mt-0.5 line-clamp-1 [overflow-wrap:anywhere]">
            <HashtagText
              text={comment.referencedComment.displayContent}
              variant="secondary"
              size="sm"
              onBeforeNavigate={onHashtagClick}
            />
          </p>
        {/if}
      </div>
    {/if}

    {#if comment.isDeleted}
      <p class="text-sm italic text-foreground-muted [overflow-wrap:anywhere]">
        <CommentText
          content={comment.displayContent}
          isDeleted={true}
          variant="secondary"
          size="sm"
          deletedClass="text-foreground-muted italic"
        />
      </p>
    {:else}
      <p
        class="whitespace-pre-wrap text-sm text-foreground [overflow-wrap:anywhere]"
      >
        <CommentText
          content={comment.displayContent}
          variant="secondary"
          size="sm"
          onBeforeNavigate={onHashtagClick}
        />
      </p>
    {/if}
  </div>
</div>
