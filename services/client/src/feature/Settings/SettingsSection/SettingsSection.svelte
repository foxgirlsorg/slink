<script lang="ts">
  import type { Snippet } from 'svelte';

  import { cn } from '@slink/utils/ui/index.js';

  import {
    settingsCardTheme,
    settingsFooterTheme,
    settingsRowsTheme,
  } from './settings-list.theme';

  interface Props {
    id?: string;
    class?: string;
    title?: Snippet;
    description?: Snippet;
    footer?: Snippet;
    children?: Snippet;
    body?: Snippet<[Snippet]>;
  }

  let {
    id,
    class: className,
    title,
    description,
    footer,
    children,
    body,
  }: Props = $props();
</script>

{#snippet rows()}
  <div class={settingsRowsTheme()}>
    {@render children?.()}
  </div>
{/snippet}

{#snippet content()}
  {@render rows()}

  {#if footer}
    <div class={settingsFooterTheme()}>
      {@render footer?.()}
    </div>
  {/if}
{/snippet}

<section {id} data-slot="settings-section" class={cn('min-w-0', className)}>
  <div class={settingsCardTheme()}>
    {#if title || description}
      <div class="min-w-0 px-5 pt-5 pb-3">
        {#if title}
          <h2
            class="text-base font-semibold text-foreground [overflow-wrap:anywhere]"
          >
            {@render title?.()}
          </h2>
        {/if}
        {#if description}
          <p
            class="mt-1 text-sm text-foreground-muted [overflow-wrap:anywhere]"
          >
            {@render description?.()}
          </p>
        {/if}
      </div>
    {/if}

    {#if body}
      {@render body(content)}
    {:else}
      {@render content()}
    {/if}
  </div>
</section>
