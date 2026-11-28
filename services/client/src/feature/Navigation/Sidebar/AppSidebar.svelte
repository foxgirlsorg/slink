<script lang="ts">
  import { BrandLogo } from '@slink/feature/Layout';
  import type { SidebarConfig } from '@slink/feature/Navigation';
  import { NavGroup, NavUser } from '@slink/feature/Navigation';
  import type { AppSidebarGroup } from '@slink/feature/Navigation/Sidebar/types';
  import * as Sidebar from '@slink/ui/components/sidebar/index.js';
  import type { ComponentProps } from 'svelte';

  import type { User } from '@slink/lib/auth/Type/User';
  import { customization } from '@slink/lib/settings';

  import SidebarStorageUsage from './SidebarStorageUsage.svelte';

  interface ExtendedSidebarConfig extends SidebarConfig {
    user?: Partial<User>;
    groups?: AppSidebarGroup[];
  }

  interface Props extends ComponentProps<typeof Sidebar.Root> {
    config?: ExtendedSidebarConfig;
  }

  let {
    ref = $bindable(null),
    collapsible = 'icon',
    config = {},
    ...restProps
  }: Props = $props();

  const createUser = (userConfig?: any) => ({
    displayName: userConfig?.displayName || userConfig?.name || 'User',
    email: userConfig?.email || '',
    avatar: userConfig?.avatar,
  });

  const user = $derived(createUser(config.user));
  const groups = $derived(config.groups || []);

  const sidebar = Sidebar.useSidebar();

  function handleNavigate() {
    if (sidebar.isMobile) {
      sidebar.setOpenMobile(false);
    }
  }
</script>

<Sidebar.Root bind:ref {collapsible} {...restProps}>
  <Sidebar.Header>
    <div
      class="flex min-w-0 items-center gap-2 px-2 py-3 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:py-1"
    >
      <a
        href="/"
        class="group flex size-8 shrink-0 items-center justify-center transition-transform duration-200 hover:scale-105"
      >
        <BrandLogo class="size-6 object-contain" />
      </a>
      <a
        href="/"
        class="min-w-0 truncate font-semibold tracking-tight text-foreground transition-colors hover:text-foreground-soft group-data-[collapsible=icon]:hidden"
        title={customization.siteName}>{customization.siteName}</a
      >
    </div>
  </Sidebar.Header>
  <Sidebar.Content>
    {#each groups as group (group.id)}
      <NavGroup {group} onNavigate={handleNavigate} />
    {/each}
  </Sidebar.Content>

  {#if config.showAdmin}
    <div
      class="px-2 pb-2 group-data-[collapsible=icon]:px-1 group-data-[collapsible=icon]:pb-1"
    >
      <SidebarStorageUsage />
    </div>
  {/if}

  {#if config.user}
    <Sidebar.Footer>
      <NavUser {user} onNavigate={handleNavigate} />
    </Sidebar.Footer>
  {/if}
  <Sidebar.Rail />
</Sidebar.Root>
