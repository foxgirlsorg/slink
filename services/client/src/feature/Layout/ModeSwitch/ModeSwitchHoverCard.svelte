<script lang="ts">
  import * as HoverCard from '@slink/ui/components/hover-card';
  import type { Snippet } from 'svelte';

  import { page } from '$app/state';
  import Icon from '@iconify/svelte';

  import { customization, themeLabel } from '@slink/lib/settings';

  interface Props {
    showPreferencesLink?: boolean;
    children: Snippet;
  }

  let { showPreferencesLink = false, children }: Props = $props();

  const { settings } = page.data;
  const themes = $derived(customization.themes);
  const label = $derived(
    themeLabel(themes, themes.resolve(settings.theme.current)),
  );
</script>

<HoverCard.Root openDelay={1000} closeDelay={200}>
  <HoverCard.Trigger>
    <div class="flex items-center">
      {@render children()}
    </div>
  </HoverCard.Trigger>
  <HoverCard.Content
    variant="glass"
    size="sm"
    rounded="xl"
    width="auto"
    side="bottom"
    sideOffset={8}
    align="end"
    class="min-w-52"
  >
    <div class="flex flex-col gap-2">
      <div class="flex items-center gap-2">
        <Icon icon="ph:palette" class="size-4 shrink-0 text-primary" />
        <span class="text-sm font-semibold">Appearance</span>
      </div>
      <p class="text-xs text-foreground-muted leading-relaxed">
        Toggle light and dark mode.
      </p>
      {#if showPreferencesLink && themes.selectorEnabled}
        <div
          class="mt-0.5 flex items-center justify-between gap-4 border-t border-border pt-2"
        >
          <span class="min-w-0 truncate text-xs text-foreground-muted">
            Theme: {label}
          </span>
          <a
            href="/preferences#appearance"
            class="inline-flex shrink-0 items-center gap-1 text-xs text-primary hover:underline"
          >
            <span>Customize</span>
            <Icon icon="ph:arrow-up-right" class="size-3.5 shrink-0" />
          </a>
        </div>
      {/if}
    </div>
  </HoverCard.Content>
</HoverCard.Root>
