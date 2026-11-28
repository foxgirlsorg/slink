<script lang="ts">
  import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
  import LinkIcon from '@lucide/svelte/icons/link';
  import LogOutIcon from '@lucide/svelte/icons/log-out';
  import SettingsIcon from '@lucide/svelte/icons/settings';
  import UserIcon from '@lucide/svelte/icons/user';
  import { UserAvatar } from '@slink/feature/User';
  import * as DropdownMenu from '@slink/ui/components/dropdown-menu/index.js';
  import * as Sidebar from '@slink/ui/components/sidebar/index.js';
  import { useSidebar } from '@slink/ui/components/sidebar/index.js';

  import { enhance } from '$app/forms';

  let {
    user,
    onNavigate,
  }: {
    user: { displayName: string; email: string; avatar: string };
    onNavigate?: () => void;
  } = $props();
  const sidebar = useSidebar();

  let isDropdownOpen = $state(false);

  function handleNavigateAndClose() {
    isDropdownOpen = false;
    onNavigate?.();
  }
</script>

<Sidebar.Menu>
  <Sidebar.MenuItem>
    <DropdownMenu.Root bind:open={isDropdownOpen}>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Sidebar.MenuButton
            size="lg"
            class="data-[state=open]:bg-default data-[state=open]:text-foreground hover:bg-default transition-colors duration-200"
            tooltipContent={user.displayName}
            {...props}
          >
            <UserAvatar {user} size="md" />
            <div
              class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden"
            >
              <span class="truncate font-semibold">{user.displayName}</span>
              <span class="truncate text-xs text-foreground-muted"
                >{user.email}</span
              >
            </div>
            <ChevronsUpDownIcon
              class="ml-auto size-4 shrink-0 text-foreground-muted transition-colors duration-200 group-hover:text-foreground group-data-[collapsible=icon]:hidden"
            />
          </Sidebar.MenuButton>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        class="w-(--bits-dropdown-menu-anchor-width) min-w-64 rounded-2xl border-border p-1.5 shadow-overlay"
        side={sidebar.isMobile ? 'bottom' : 'right'}
        align="end"
        sideOffset={8}
      >
        <DropdownMenu.Label class="p-0 font-normal">
          <div class="flex items-center gap-3 px-3 py-3 text-left">
            <UserAvatar {user} size="lg" />
            <div class="grid flex-1 text-left leading-tight">
              <span class="truncate font-semibold text-sm"
                >{user.displayName}</span
              >
              <span class="truncate text-xs text-foreground-muted"
                >{user.email}</span
              >
            </div>
          </div>
        </DropdownMenu.Label>
        <DropdownMenu.Separator />
        <DropdownMenu.Group>
          <DropdownMenu.Item>
            {#snippet child({ props })}
              <a
                href="/profile"
                {...props}
                class="group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-default focus:bg-default focus:outline-none"
                onclick={handleNavigateAndClose}
              >
                <UserIcon
                  class="size-4 shrink-0 text-foreground-muted transition-colors duration-200 group-hover:text-foreground"
                />
                <span>Account Settings</span>
              </a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            {#snippet child({ props })}
              <a
                href="/integrations"
                {...props}
                class="group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-default focus:bg-default focus:outline-none"
                onclick={handleNavigateAndClose}
              >
                <LinkIcon
                  class="size-4 shrink-0 text-foreground-muted transition-colors duration-200 group-hover:text-foreground"
                />
                <span>External Integrations</span>
              </a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            {#snippet child({ props })}
              <a
                href="/preferences"
                {...props}
                class="group flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-default focus:bg-default focus:outline-none"
                onclick={handleNavigateAndClose}
              >
                <SettingsIcon
                  class="size-4 shrink-0 text-foreground-muted transition-colors duration-200 group-hover:text-foreground"
                />
                <span>Preferences</span>
              </a>
            {/snippet}
          </DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>
          {#snippet child({ props })}
            <form
              action="/profile/logout"
              method="POST"
              use:enhance
              class="w-full"
            >
              <button
                type="submit"
                {...props}
                class="flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm font-medium text-danger transition-colors duration-200 hover:bg-danger-soft focus:bg-danger-soft focus:outline-none"
                onclick={handleNavigateAndClose}
              >
                <LogOutIcon class="size-4" />
                <span>Sign Out</span>
              </button>
            </form>
          {/snippet}
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Sidebar.MenuItem>
</Sidebar.Menu>
