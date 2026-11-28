<script lang="ts">
  import { toggleButtonVariants } from '@heroui/styles/components/toggle-button';
  import { toggleButtonGroupVariants } from '@heroui/styles/components/toggle-button-group';
  import { Tooltip } from '@slink/ui/components/tooltip';

  import Icon from '@iconify/svelte';

  interface Props {
    requireAllTags: boolean;
    onChange: (requireAllTags: boolean) => void;
    disabled?: boolean;
  }

  let { requireAllTags, onChange, disabled = false }: Props = $props();

  const group = toggleButtonGroupVariants();
  const option = toggleButtonVariants({ size: 'sm' });

  const select = (nextRequireAll: boolean) => {
    if (disabled || nextRequireAll === requireAllTags) return;
    onChange(nextRequireAll);
  };
</script>

<Tooltip
  side="bottom"
  sideOffset={6}
  align="start"
  size="md"
  rounded="lg"
  withArrow
>
  {#snippet triggerChild({ props })}
    <div
      {...props}
      role="group"
      aria-label="Toggle between matching all or any selected tags"
      class="{group.base()} max-w-full"
    >
      <button
        type="button"
        class="{option} min-w-0"
        data-selected={requireAllTags ? undefined : 'true'}
        aria-pressed={!requireAllTags}
        onclick={() => select(false)}
        {disabled}
      >
        <Icon
          icon="heroicons:minus-circle-solid"
          class="w-3.5 h-3.5 shrink-0"
        />
        <span class="whitespace-nowrap">Match any</span>
      </button>
      <button
        type="button"
        class="{option} min-w-0"
        data-selected={requireAllTags ? 'true' : undefined}
        aria-pressed={requireAllTags}
        onclick={() => select(true)}
        {disabled}
      >
        <Icon
          icon="heroicons:check-circle-solid"
          class="w-3.5 h-3.5 shrink-0"
        />
        <span class="whitespace-nowrap">Match all</span>
      </button>
    </div>
  {/snippet}

  <div class="flex items-start gap-2.5 min-w-48 max-w-64">
    <div
      class="shrink-0 mt-0.5 flex items-center justify-center w-7 h-7 rounded-lg bg-accent-soft text-accent-soft-foreground"
    >
      {#if requireAllTags}
        <Icon icon="heroicons:check-circle-solid" class="w-4 h-4" />
      {:else}
        <Icon icon="heroicons:minus-circle-solid" class="w-4 h-4" />
      {/if}
    </div>
    <div class="flex min-w-0 flex-col gap-1">
      <span class="text-xs font-semibold text-foreground">
        {#if requireAllTags}Match All{:else}Match Any{/if}
      </span>
      <span
        class="text-[11px] leading-relaxed text-foreground-muted [overflow-wrap:anywhere]"
      >
        {#if requireAllTags}
          Images must have every selected tag to appear in results.
        {:else}
          Images with at least one selected tag will appear in results.
        {/if}
      </span>
      <span class="text-[10px] text-foreground-subtle italic">
        {#if requireAllTags}
          Click to switch to match any
        {:else}
          Click to switch to match all
        {/if}
      </span>
    </div>
  </div>
</Tooltip>
