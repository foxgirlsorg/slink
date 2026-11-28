<script lang="ts">
  import {
    DemoNotice,
    ModeSwitch,
    ModeSwitchHoverCard,
  } from '@slink/feature/Layout';
  import { AppFooter } from '@slink/feature/Layout/Footer';
  import { Navbar } from '@slink/feature/Navigation';
  import AppSidebar from '@slink/feature/Navigation/Sidebar/AppSidebar.svelte';
  import { ScrollArea } from '@slink/ui/components/scroll-area/index.js';
  import { Separator } from '@slink/ui/components/separator/index.js';
  import * as Sidebar from '@slink/ui/components/sidebar/index.js';
  import { Toaster } from '@slink/ui/components/sonner/index.js';

  import '@slink/app.css';

  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';

  import { mode } from '@slink/lib/actions/mode';
  import { theme } from '@slink/lib/actions/theme';
  import { isAdmin } from '@slink/lib/auth/utils';
  import { customization } from '@slink/lib/settings';
  import { initResponsiveStore } from '@slink/lib/stores/responsive.svelte';
  import { styleTag } from '@slink/lib/utils/ui/styleTag';

  const { settings } = page.data;

  let scrollAreaRef = $state<HTMLElement | null>(null);

  afterNavigate(() => {
    const viewport = scrollAreaRef?.querySelector(
      '[data-slot="scroll-area-viewport"]',
    );
    if (viewport) {
      viewport.scrollTop = 0;
    }
  });

  let { data, children } = $props();
  let user = $derived(data.user);
  let sidebarGroups = $derived(data.sidebarGroups || []);
  let isDemoMode = $derived(!!data.globalSettings?.demo?.enabled);
  let userIsAdmin = $derived(isAdmin(user));

  let showSidebar = $derived(!!user);

  let activeTheme = $derived(
    customization.themes.selector(customization.activeThemeId),
  );

  let activeThemeCss = $derived(
    customization.customCssEnabled
      ? customization.themes.customCssFor(customization.activeThemeId)
      : '',
  );

  let sidebarOpen = $state(settings.sidebar.expanded);

  $effect(() => {
    settings.sidebar = { expanded: sidebarOpen };
  });

  initResponsiveStore();
</script>

<svelte:head>
  <title>{customization.siteName}: Image Sharing Service</title>
  <meta name="description" content={customization.siteDescription} />
  <meta name="apple-mobile-web-app-title" content={customization.siteName} />
  {#if customization.logoUrl === '/favicon.svg'}
    <link rel="icon" href="/favicon.png" type="image/png" sizes="768x768" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
  {:else}
    <link rel="icon" href={customization.logoUrl} />
  {/if}
  <link rel="apple-touch-icon" href={customization.appleTouchIconUrl} />
  {@html styleTag('slink-themes', customization.themes.css)}
  {@html styleTag('slink-theme-css', activeThemeCss)}
</svelte:head>

<div
  class="relative flex h-screen"
  data-slot="app"
  use:mode={customization.mode}
  use:theme={activeTheme}
>
  <Sidebar.Provider bind:open={sidebarOpen}>
    {#if showSidebar}
      <AppSidebar
        config={{
          user: user || undefined,
          groups: sidebarGroups,
          showAdmin: userIsAdmin,
          showSystemItems: false,
          showUploadItem:
            !!user || !!data.globalSettings?.access?.allowGuestUploads,
        }}
      />
    {/if}
    <Sidebar.Inset class="bg-transparent">
      <header
        data-slot="app-header"
        class="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/80 backdrop-blur-md transition-[width,height] ease-linear supports-[backdrop-filter]:bg-background/70"
      >
        {#if showSidebar}
          <div class="flex shrink-0 items-center pl-3 sm:pl-4">
            <Sidebar.Trigger />
            <Separator
              orientation="vertical"
              class="mx-2 data-[orientation=vertical]:h-4"
            />
          </div>
        {/if}
        {#snippet modeSwitch()}
          <ModeSwitchHoverCard showPreferencesLink={!!user}>
            <ModeSwitch
              checked={customization.isDark}
              variant="default"
              animation="none"
              on={{ change: (mode) => (settings.mode.current = mode) }}
            />
          </ModeSwitchHoverCard>
        {/snippet}
        <Navbar
          user={user || undefined}
          showLogo={!showSidebar}
          showLoginButton={!user}
          showUploadButton={!!user ||
            !!data.globalSettings?.access?.allowGuestUploads}
          modeSwitch={customization.forcedMode === null
            ? modeSwitch
            : undefined}
        />
      </header>
      {#if isDemoMode}
        <DemoNotice visible={true} />
      {/if}
      <div
        data-slot="app-content"
        class="flex flex-1 flex-col min-h-0 relative"
      >
        <ScrollArea
          bind:ref={scrollAreaRef}
          class="flex-1 min-h-0 [&>[data-slot=scroll-area-viewport]>div]:flex [&>[data-slot=scroll-area-viewport]>div]:flex-col"
          type="scroll"
          orientation="vertical"
        >
          <div data-slot="app-page" class="flex flex-1 flex-col">
            {@render children?.()}
          </div>
        </ScrollArea>

        <AppFooter />
      </div>
    </Sidebar.Inset>
  </Sidebar.Provider>

  <Toaster />
</div>
