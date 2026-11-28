<script lang="ts">
  import { Button, type ButtonAttributes } from '@slink/ui/components/button';
  import type { Snippet } from 'svelte';

  import Icon from '@iconify/svelte';

  import { cn } from '@slink/utils/ui/index.js';

  interface Props extends ButtonAttributes {
    visible?: boolean;
    text?: Snippet<[]>;
    icon?: Snippet<[]>;
    loadingIcon?: Snippet<[]>;
  }

  let { visible = true, text, icon, ...props }: Props = $props();
</script>

{#if visible}
  <div class="flex w-full justify-center">
    <Button
      size="sm"
      variant="secondary"
      {...props}
      class={cn('max-w-full whitespace-nowrap', props.class)}
    >
      {#if text}
        {@render text?.()}
      {:else}
        Load More
      {/if}

      {#snippet leftIcon()}
        {#if icon}
          {@render icon?.()}
        {:else}
          <Icon icon="teenyicons:refresh-solid" class="size-3.5 shrink-0" />
        {/if}
      {/snippet}

      {#snippet loadingIcon()}
        {#if props.loadingIcon}
          {@render props.loadingIcon?.()}
        {:else}
          <Icon
            icon="teenyicons:refresh-solid"
            class="size-3.5 shrink-0 animate-spin"
          />
        {/if}
      {/snippet}
    </Button>
  </div>
{/if}
