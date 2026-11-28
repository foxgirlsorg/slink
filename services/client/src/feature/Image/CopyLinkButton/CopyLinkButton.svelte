<script lang="ts">
  import { buttonVariants } from '@heroui/styles/components/button';
  import { Tooltip, type TooltipVariant } from '@slink/ui/components/tooltip';
  import { mergeProps } from 'bits-ui';

  import Icon from '@iconify/svelte';

  import { ShareFormatCopyState } from '../ShareFormat/ShareFormatCopyState.svelte';
  import SplitCopyControl from '../ShareFormat/SplitCopyControl.svelte';
  import { copyImageWithFormat } from '../ShareFormat/copyImageWithFormat';
  import {
    type CopyLinkButtonVariant,
    copyLinkIconVariants,
  } from './CopyLinkButton.theme';

  interface Props {
    image: { id: string; fileName: string };
    variant?: CopyLinkButtonVariant;
    tooltipVariant?: TooltipVariant;
  }

  let {
    image,
    variant = 'toolbar',
    tooltipVariant = 'subtle',
  }: Props = $props();

  const formatCopy = new ShareFormatCopyState(
    (format) => copyImageWithFormat(image, format),
    1500,
  );

  const isDisabled = $derived(formatCopy.copying || formatCopy.copied);

  const classes = $derived(copyLinkIconVariants({ variant }));

  // HeroUI secondary, small, icon-only buttons. Both the copy and the format caret use it.
  const buttonClass = buttonVariants({
    variant: 'secondary',
    size: 'sm',
    isIconOnly: true,
  });
</script>

<div class="inline-flex shrink-0 items-center gap-1 whitespace-nowrap">
  <SplitCopyControl caretDisabled={formatCopy.copying} onCopy={formatCopy.copy}>
    {#snippet main({ selectedFormat, select })}
      <Tooltip
        side="top"
        sideOffset={6}
        collisionPadding={8}
        variant={tooltipVariant}
      >
        {#snippet triggerChild({ props })}
          <button
            {...mergeProps(props, {
              onclick: () => select(selectedFormat),
            })}
            type="button"
            class={[buttonClass, 'group', formatCopy.copied && 'text-success']}
            data-active={formatCopy.copied ? '' : undefined}
            disabled={isDisabled}
            aria-label={formatCopy.copied ? 'Copied' : 'Copy link'}
            aria-live="polite"
          >
            {#if formatCopy.copied}
              <Icon icon="lucide:check" class={classes.icon()} />
            {:else}
              <Icon icon="ph:link" class={classes.icon()} />
            {/if}
          </button>
        {/snippet}
        {#if formatCopy.copied}Copied{:else}Copy link{/if}
      </Tooltip>
    {/snippet}
    {#snippet caret({ props })}
      <button
        {...props}
        type="button"
        class={buttonClass}
        disabled={formatCopy.copying}
        aria-label="Copy link format"
      >
        <Icon icon="ph:caret-down" class={classes.caretIcon()} />
      </button>
    {/snippet}
  </SplitCopyControl>
</div>
