<script lang="ts">
  import { BrandLogo } from '@slink/feature/Layout';
  import { Shortcut } from '@slink/ui/components';
  import { Button } from '@slink/ui/components/button';
  import * as HoverCard from '@slink/ui/components/hover-card';
  import type { Snippet } from 'svelte';

  import type { User } from '#lib/auth/Type/User.js';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import Icon from '@iconify/svelte';

  import { customization } from '@slink/lib/settings';

  interface Props {
    user?: Partial<User>;
    showLogo?: boolean;
    showLoginButton?: boolean;
    showUploadButton?: boolean;
    sidebarWidth?: number;
    modeSwitch?: Snippet;
    children?: Snippet;
  }

  let {
    showLogo = true,
    showLoginButton = false,
    showUploadButton = true,
    modeSwitch,
    children,
  }: Props = $props();

  let innerWidth = $state(0);

  function handleUploadShortcut() {
    goto('/upload');
  }
</script>

<svelte:window bind:innerWidth />

<nav
  data-slot="navbar"
  class="flex h-14 min-w-0 flex-1 items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8"
>
  <div class="flex min-w-0 items-center">
    {#if showLogo}
      <a
        href="/"
        class="group flex min-w-0 items-center gap-2 transition-opacity duration-200 hover:opacity-80 sm:gap-3"
      >
        <div
          class="flex size-8 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105"
        >
          <BrandLogo class="size-6" />
        </div>
        <span
          class="min-w-0 truncate text-base font-semibold tracking-tight text-foreground sm:text-lg"
          title={customization.siteName}
        >
          {customization.siteName}</span
        >
      </a>
    {/if}
  </div>

  <div class="flex shrink-0 items-center gap-2 sm:gap-3">
    {@render children?.()}

    {#if showUploadButton}
      <HoverCard.Root openDelay={1000} closeDelay={200}>
        <HoverCard.Trigger>
          {#snippet child({ props })}
            <Button
              {...props}
              href="/upload"
              variant="primary"
              size="sm"
              rounded="full"
              spacing="relaxed"
              id="uploadImageLink"
              class="shrink-0 whitespace-nowrap"
            >
              <Icon icon="ph:upload-simple" class="size-4 shrink-0" />
              <span class="sr-only sm:not-sr-only">Upload</span>
            </Button>
          {/snippet}
        </HoverCard.Trigger>
        <HoverCard.Content
          variant="default"
          size="sm"
          rounded="xl"
          width="auto"
          side="bottom"
          sideOffset={8}
          align="end"
          class="min-w-52 max-w-xs"
        >
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2">
              <Icon
                icon="ph:cloud-arrow-up"
                class="size-4 shrink-0 text-accent"
              />
              <span class="text-sm font-semibold">Upload Image</span>
            </div>
            <p class="text-xs leading-relaxed text-foreground-muted">
              Share your media with others by uploading them and organizing them
              into collections.
            </p>
            <div
              class="flex items-center justify-between gap-2 border-t border-border pt-2"
            >
              <span
                class="text-[10px] font-medium tracking-wider text-foreground-muted uppercase"
              >
                Shortcut
              </span>
              <Shortcut control={true} shift={true} key="u" size="sm" />
            </div>
          </div>
        </HoverCard.Content>
      </HoverCard.Root>
      <Shortcut
        control={true}
        shift={true}
        key="u"
        onHit={handleUploadShortcut}
        hidden={true}
      />
    {/if}

    {#if showLoginButton}
      <Button
        href={page.data.gatewayUrl}
        variant="primary"
        size="sm"
        rounded="full"
        class="flex shrink-0 items-center gap-2 whitespace-nowrap"
      >
        <Icon icon="ph:sign-in" class="size-4 shrink-0" />
        <span>Sign In</span>
      </Button>
    {/if}

    {#if modeSwitch}
      {@render modeSwitch()}
    {/if}
  </div>
</nav>
