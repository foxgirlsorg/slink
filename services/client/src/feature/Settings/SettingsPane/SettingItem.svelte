<script lang="ts">
  import { Button } from '@slink/ui/components/button';
  import { Tooltip } from '@slink/ui/components/tooltip';
  import { mergeProps } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import { type VariantProps, tv } from 'tailwind-variants';

  import {
    formatFileSize,
    sizeMatchingRegex,
  } from '#lib/utils/string/parseFileSize.js';
  import Icon from '@iconify/svelte';

  const settingItem = tv({
    slots: {
      container: 'min-w-0 px-5 py-4',
      labelArea: 'min-w-0 flex-1',
      control: 'min-w-0',
    },
    variants: {
      layout: {
        row: {
          container:
            'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6',
          labelArea: 'min-w-0 flex-1',
          control: 'w-full sm:w-auto sm:max-w-xs sm:shrink-0',
        },
        stacked: {
          container: 'flex flex-col gap-3',
          labelArea: 'w-full min-w-0',
          control: 'w-full',
        },
      },
    },
    defaultVariants: {
      layout: 'row',
    },
  });

  interface Props extends VariantProps<typeof settingItem> {
    defaultValue?: any;
    defaultLabel?: string;
    currentValue?: any;
    reset?: (value: any) => void;
    label?: Snippet;
    hint?: Snippet;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  }

  let {
    defaultValue = null,
    defaultLabel,
    currentValue = null,
    reset = () => {},
    layout,
    label,
    hint,
    header,
    footer,
    children,
  }: Props = $props();

  const { container, labelArea, control } = $derived(settingItem({ layout }));

  let triggerRef: HTMLButtonElement | undefined = $state();
  let showConfirm = $state(false);

  const formatValue = (value: any) => {
    if (typeof value === 'boolean') {
      return value ? 'Enabled' : 'Disabled';
    }

    if (typeof value === 'string' && value.match(sizeMatchingRegex)) {
      return formatFileSize(value) ?? value;
    }

    return value;
  };

  const confirmReset = () => {
    showConfirm = false;
    reset(defaultValue);
    triggerRef?.click();
  };

  const cancelReset = () => {
    showConfirm = false;
  };

  let displayValue = $derived(defaultLabel ?? formatValue(defaultValue));
  let shouldShowResetButton = $derived(
    displayValue && currentValue !== null && currentValue !== defaultValue,
  );
</script>

<div data-slot="setting-item" class="relative flex flex-col overflow-hidden">
  <button
    bind:this={triggerRef}
    class="hidden"
    type="submit"
    aria-hidden="true"
    aria-label="Reset Setting"
  ></button>

  {#if header}
    {@render header?.()}
  {/if}

  <div class={container()}>
    <div class={labelArea()}>
      {#if label}
        <div class="flex items-center gap-2">
          <h3
            class="min-w-0 break-words text-sm font-medium text-foreground [overflow-wrap:anywhere]"
          >
            {@render label?.()}
          </h3>

          <div
            class="flex items-center size-6 transition-opacity duration-150"
            class:opacity-0={!shouldShowResetButton || showConfirm}
            class:pointer-events-none={!shouldShowResetButton || showConfirm}
          >
            <Tooltip side="top" size="xs">
              {#snippet triggerChild({ props })}
                <button
                  {...mergeProps(props, {
                    onclick: () => (showConfirm = true),
                  })}
                  type="button"
                  class="inline-flex items-center justify-center size-6 rounded-lg text-foreground-muted transition-colors duration-150 hover:bg-default hover:text-foreground"
                  aria-label="Reset to default value"
                >
                  <Icon icon="lucide:rotate-ccw" class="size-3.5" />
                </button>
              {/snippet}
              Reset to {displayValue}
            </Tooltip>
          </div>
        </div>

        {#if hint}
          <p
            class="mt-0.5 min-w-0 text-xs/5 text-foreground-muted [overflow-wrap:anywhere]"
          >
            {@render hint?.()}
          </p>
        {/if}
      {/if}
    </div>

    <div class={control()}>
      {#if children}
        {@render children()}
      {/if}
    </div>
  </div>

  {#if footer}
    <!-- Plain helper text under the row: no tinted band. -->
    <div class="px-5 pb-4 text-xs/5 text-foreground-muted">
      {@render footer?.()}
    </div>
  {/if}

  {#if showConfirm}
    <div
      class="absolute inset-0 z-10 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 overflow-hidden bg-surface px-5 py-2 animate-in fade-in duration-100"
    >
      <div
        class="flex min-w-0 items-center gap-2 text-sm text-foreground-muted"
      >
        <Icon icon="lucide:rotate-ccw" class="w-4 h-4 text-foreground-subtle" />
        <span>
          Reset to <span class="font-medium text-foreground"
            >{displayValue}</span
          >
        </span>
      </div>
      <div class="flex items-center gap-2">
        <Button variant="ghost" size="xs" rounded="lg" onclick={cancelReset}>
          Cancel
        </Button>
        <Button variant="primary" size="xs" rounded="lg" onclick={confirmReset}>
          <Icon icon="lucide:check" class="w-3.5 h-3.5 mr-1" />
          Confirm
        </Button>
      </div>
    </div>
  {/if}
</div>
