<script lang="ts">
  import { textAreaVariants } from '@heroui/styles/components/textarea';
  import { Button } from '@slink/ui/components/button';

  import Icon from '@iconify/svelte';

  import type { CommentItem } from '@slink/api/Response';

  import { Key } from '@slink/utils/ui';
  import { printErrorsAsToastMessage } from '@slink/utils/ui/printErrorsAsToastMessage';

  interface Props {
    replyingTo: CommentItem | null;
    editingComment: CommentItem | null;
    onSubmit: (content: string) => Promise<void>;
    onSaveEdit: (content: string) => Promise<void>;
    onCancelReply: () => void;
    onCancelEdit: () => void;
  }

  let {
    replyingTo,
    editingComment,
    onSubmit,
    onSaveEdit,
    onCancelReply,
    onCancelEdit,
  }: Props = $props();

  let content = $state('');
  let isSubmitting = $state(false);
  let textArea: HTMLTextAreaElement | undefined = $state();

  let isEditing = $derived(editingComment !== null);
  let activeRef = $derived(editingComment?.referencedComment ?? replyingTo);

  async function handleSubmit() {
    if (!content.trim() || isSubmitting) return;

    isSubmitting = true;
    try {
      if (isEditing) {
        await onSaveEdit(content.trim());
      } else {
        await onSubmit(content.trim());
      }
      content = '';
    } catch (error) {
      printErrorsAsToastMessage(error as Error);
    } finally {
      isSubmitting = false;
    }
  }

  function handleCancel() {
    if (isEditing) {
      onCancelEdit();
    } else {
      onCancelReply();
    }
    content = '';
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === Key.Enter && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      handleSubmit();
    }
    if (event.key === Key.Escape && (replyingTo || isEditing)) {
      handleCancel();
    }
  }

  $effect(() => {
    if (editingComment) {
      content = editingComment.content.decodeHtmlEntities();
      textArea?.focus();
    }
  });

  $effect(() => {
    if (replyingTo && textArea) {
      textArea.focus();
    }
  });
</script>

{#snippet refAuthorName()}
  {#if activeRef?.author}
    @{activeRef.author.displayName}
  {:else}
    [deleted]
  {/if}
{/snippet}

<div class="flex min-w-0 flex-col gap-2 border-t border-separator pt-3">
  {#if activeRef}
    <div
      class="flex min-w-0 flex-col gap-1 rounded-xl bg-surface-secondary px-3 py-2"
    >
      <div class="flex min-w-0 items-start justify-between gap-2">
        <span
          class="min-w-0 text-xs text-foreground-muted [overflow-wrap:anywhere]"
        >
          {#if isEditing}
            Editing reply to <span class="font-medium text-foreground">
              {@render refAuthorName()}
            </span>
          {:else}
            Replying to <span class="font-medium text-foreground">
              {@render refAuthorName()}
            </span>
          {/if}
        </span>
        <Button
          variant="ghost"
          size="icon"
          class="shrink-0"
          aria-label="Cancel"
          onclick={handleCancel}
        >
          <Icon icon="heroicons:x-mark" class="size-4" />
        </Button>
      </div>
      <p
        class="line-clamp-2 text-xs text-foreground-muted [overflow-wrap:anywhere]"
      >
        {@html activeRef.displayContent.toFormattedHtml()}
      </p>
    </div>
  {/if}

  <textarea
    bind:this={textArea}
    bind:value={content}
    onkeydown={handleKeyDown}
    class={textAreaVariants({ fullWidth: true, variant: 'primary' }) +
      ' min-h-20 w-full min-w-0 resize-y [overflow-wrap:anywhere]'}
    rows="2"
    placeholder={isEditing
      ? 'Edit your comment...'
      : activeRef
        ? activeRef.author
          ? `Reply to @${activeRef.author.displayName}...`
          : 'Reply...'
        : 'Write a comment...'}
    disabled={isSubmitting}></textarea>

  <div
    class="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2"
  >
    <p class="min-w-0 text-xs text-foreground-muted [overflow-wrap:anywhere]">
      Use **bold** and *italic* for formatting • ⌘+Enter to submit
    </p>
    <div class="ml-auto flex shrink-0 flex-wrap items-center justify-end gap-2">
      {#if isEditing}
        <Button
          variant="outline"
          size="icon"
          aria-label="Cancel edit"
          onclick={handleCancel}
          disabled={isSubmitting}
        >
          <Icon icon="heroicons:x-mark" class="size-4" />
        </Button>
      {/if}
      <Button
        variant="primary"
        size="icon"
        aria-label={isEditing ? 'Save comment' : 'Post comment'}
        onclick={handleSubmit}
        disabled={!content.trim() || isSubmitting}
      >
        {#if isSubmitting}
          <Icon icon="heroicons:arrow-path" class="size-4 animate-spin" />
        {:else if isEditing}
          <Icon icon="heroicons:check" class="size-4" />
        {:else}
          <Icon icon="heroicons:paper-airplane" class="size-4" />
        {/if}
      </Button>
    </div>
  </div>
</div>
